import { SpotifyPill } from "@/components/spotify/SpotifyPill";
import { ReelProvider } from "@/components/reels/ReelProvider";
import { ReelPlayer } from "@/components/reels/ReelPlayer";
import { MotionToggle } from "@/components/reels/MotionToggle";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { AboutSection } from "@/components/about/AboutSection";
import { FriendsSection } from "@/components/friends/FriendsSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Toaster } from "@/components/ui/Toaster";
import { dream, projects } from "@/lib/content/projects";
import { about } from "@/lib/content/about";
import { approvedTestimonials } from "@/lib/content/friends";
import { contactEmail } from "@/lib/content/site";

const shell = "mx-auto w-full max-w-[1180px] px-(--gutter)";

export default function Home() {
  return (
    <ReelProvider>
      <main className="text-center pb-(--section-gap)">
        <div className={`${shell} flex justify-center pt-6`}>
          <SpotifyPill />
        </div>

        <section aria-labelledby="now" className={`${shell} pt-10 sm:pt-14`}>
          <SectionHeading id="now" className="mb-3 sm:mb-4">
            What I&rsquo;m working on rn
          </SectionHeading>
          <ProjectFeature project={dream} />
        </section>

        <section aria-labelledby="projects" className={`${shell} pt-(--section-gap)`}>
          <SectionHeading id="projects" className="mb-10 sm:mb-14">
            Other projects
          </SectionHeading>
          <ProjectGrid projects={projects} />
        </section>

        <section aria-labelledby="about" className={`${shell} pt-(--section-gap)`}>
          <SectionHeading id="about" className="mb-10 sm:mb-16">
            About
          </SectionHeading>
          <AboutSection stories={about} email={contactEmail} />
        </section>

        <section aria-labelledby="friends" className={`${shell} pt-(--section-gap)`}>
          <SectionHeading id="friends" rule className="mb-10 sm:mb-14">
            Friends
          </SectionHeading>
          <FriendsSection testimonials={approvedTestimonials} />
        </section>
      </main>
      <ReelPlayer />
      <MotionToggle />
      <Toaster />
    </ReelProvider>
  );
}
