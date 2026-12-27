"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(id: string) {
  // 페이지를 벗어나도 전송되며, 실패해도 링크 이동을 막지 않는다.
  navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick(link.id);
      }}
      className="flex min-h-16 w-full items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-4 text-center font-medium transition-colors hover:border-green-700 hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 dark:border-stone-700 dark:bg-stone-800 dark:hover:border-green-400 dark:hover:bg-stone-700 dark:focus-visible:outline-green-400"
    >
      {link.title}
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
