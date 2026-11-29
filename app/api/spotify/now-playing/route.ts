import type { NowPlaying, Track } from "@/lib/content/types";

/**
 * What Mike is listening to, normalised to `NowPlaying`.
 *
 * Uses the Spotify Web API with the refresh-token flow. Credentials stay on the
 * server: SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
 * (scopes: user-read-currently-playing, user-read-recently-played).
 *
 * Without those env vars it answers with mock data (source "mock"). In
 * development, `?mock=playing|recent|empty|error|long` forces a state.
 *
 * Failures never surface as an HTTP error: the body is `{ status: "error" }`
 * (or the last good answer, when one is recent enough), so the page stays calm.
 */

const TOKEN_URL = "https://accounts.spotify.com/api/token";
const API = "https://api.spotify.com/v1/me/player";
const TTL_MS = 30_000;
/** Serve the last good answer for this long when Spotify fails. */
const STALE_OK_MS = 10 * 60_000;
const TIMEOUT_MS = 5_000;

const isDev = process.env.NODE_ENV === "development";

// ---------------------------------------------------------------- mock data

const mockTrack: Track = {
  title: "Placeholder track",
  artists: "Placeholder artist",
  albumArt: "/placeholder/cover.jpg",
  url: "https://open.spotify.com/",
};

const mockLongTrack: Track = {
  title: "A deliberately long placeholder track title to test the ticker",
  artists: "Placeholder artist, Another placeholder artist",
  albumArt: "/placeholder/cover-2.jpg",
  url: "https://open.spotify.com/",
};

function mock(state: string | null): NowPlaying {
  switch (state) {
    case "recent":
      return { status: "recent", track: mockTrack, playedAt: new Date(Date.now() - 14 * 60_000).toISOString(), source: "mock" };
    case "empty":
      return { status: "empty", source: "mock" };
    case "error":
      return { status: "error", source: "mock" };
    case "long":
      return { status: "playing", track: mockLongTrack, source: "mock" };
    default:
      return { status: "playing", track: mockTrack, source: "mock" };
  }
}

// ---------------------------------------------------------------- Spotify

type SpotifyImage = { url: string; width: number | null; height: number | null };
type SpotifyItem = {
  type?: "track" | "episode";
  name: string;
  external_urls?: { spotify?: string };
  artists?: { name: string }[];
  album?: { images?: SpotifyImage[] };
  show?: { name?: string; images?: SpotifyImage[] };
  images?: SpotifyImage[];
};
type CurrentlyPlaying = { is_playing: boolean; item: SpotifyItem | null };
type RecentlyPlayed = { items: { track: SpotifyItem; played_at: string }[] };

class SpotifyError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

let token: { value: string; expiresAt: number } | null = null;
let cache: { at: number; body: NowPlaying } | null = null;
let inflight: Promise<NowPlaying> | null = null;

async function accessToken(id: string, secret: string, refresh: string): Promise<string> {
  if (token && token.expiresAt > Date.now() + 30_000) return token.value;
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new SpotifyError("token refresh failed", res.status);
  const data = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return token.value;
}

async function api(path: string, bearer: string): Promise<Response> {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${bearer}` },
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status === 401) token = null;
  if (!res.ok && res.status !== 204) throw new SpotifyError(`GET ${path} failed`, res.status);
  return res;
}

/** Largest cover Spotify offers (usually 640px): the expanded pill shows it at up to ~356px. */
function pickImage(images: SpotifyImage[] | undefined): string {
  if (!images?.length) return "";
  const sorted = [...images].sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
  return sorted[0].url;
}

function toTrack(item: SpotifyItem): Track {
  const episode = item.type === "episode";
  return {
    title: item.name,
    artists: episode ? (item.show?.name ?? "") : (item.artists ?? []).map((a) => a.name).join(", "),
    albumArt: pickImage(episode ? (item.images ?? item.show?.images) : item.album?.images),
    url: item.external_urls?.spotify ?? "https://open.spotify.com/",
  };
}

async function fromSpotify(id: string, secret: string, refresh: string): Promise<NowPlaying> {
  const bearer = await accessToken(id, secret, refresh);

  const current = await api("/currently-playing?additional_types=track,episode", bearer);
  if (current.status === 200) {
    const data = (await current.json()) as CurrentlyPlaying;
    if (data.is_playing && data.item) return { status: "playing", track: toTrack(data.item), source: "spotify" };
  }

  const recent = await api("/recently-played?limit=1", bearer);
  if (recent.status === 200) {
    const data = (await recent.json()) as RecentlyPlayed;
    const last = data.items?.[0];
    if (last?.track) return { status: "recent", track: toTrack(last.track), playedAt: last.played_at, source: "spotify" };
  }
  return { status: "empty", source: "spotify" };
}

async function nowPlaying(id: string, secret: string, refresh: string): Promise<NowPlaying> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.body;
  // One upstream call at a time, however many visitors poll at once.
  inflight ??= fromSpotify(id, secret, refresh)
    .then((body) => {
      cache = { at: Date.now(), body };
      return body;
    })
    .catch((err: unknown) => {
      console.warn("[spotify]", err instanceof Error ? err.message : err, err instanceof SpotifyError ? err.status : "");
      if (cache && Date.now() - cache.at < STALE_OK_MS) return cache.body;
      return { status: "error", source: "spotify" } satisfies NowPlaying;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

// ---------------------------------------------------------------- handler

function json(body: NowPlaying, cacheable: boolean) {
  return Response.json(body, {
    headers: {
      "Cache-Control": cacheable ? "public, max-age=0, s-maxage=30, stale-while-revalidate=30" : "no-store",
    },
  });
}

export async function GET(request: Request) {
  const forced = isDev ? new URL(request.url).searchParams.get("mock") : null;
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env;

  if (forced || !id || !secret || !refresh) return json(mock(forced), false);

  try {
    const body = await nowPlaying(id, secret, refresh);
    return json(body, body.status !== "error");
  } catch {
    return json({ status: "error", source: "spotify" }, false);
  }
}
