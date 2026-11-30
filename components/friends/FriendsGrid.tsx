"use client";

import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";

/**
 * Lays out server-rendered cards. Every card is in the DOM from the start; the
 * ones past `initial` carry `hidden` until Show more reveals them. Focus then
 * moves to the first newly shown card and the button goes away.
 */
export function FriendsGrid({ initial, children }: { initial: number; children: ReactNode }) {
  const items = Children.toArray(children);
  const [expanded, setExpanded] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const hasMore = items.length > initial;

  useEffect(() => {
    if (!expanded) return;
    const first = listRef.current?.children[initial]?.querySelector<HTMLElement>("article");
    first?.focus();
  }, [expanded, initial]);

  return (
    <>
      <ul ref={listRef} id="friends-list" className="mx-auto grid max-w-[850px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {items.map((item, i) => (
          <li key={isValidElement(item) && item.key != null ? item.key : i} hidden={!expanded && i >= initial}>
            {item}
          </li>
        ))}
      </ul>
      {hasMore && !expanded ? (
        <div className="mt-10 flex justify-center sm:mt-12">
          <Button variant="solid" aria-controls="friends-list" onClick={() => setExpanded(true)}>
            Show more
          </Button>
        </div>
      ) : null}
    </>
  );
}
