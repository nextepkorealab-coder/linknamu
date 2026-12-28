"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 값과 이 화면에서 누른 횟수를 따로 둬야,
  // 조회가 끝나기 전에 누른 클릭이 응답에 덮여 사라지지 않는다.
  const [saved, setSaved] = useState<Counts>({});
  const [added, setAdded] = useState<Counts>({});

  useEffect(() => {
    fetch("/api/clicks", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : {}))
      .then((counts: Counts) => setSaved(counts))
      // 조회에 실패해도 링크는 그대로 쓸 수 있어야 하므로 0회로 둔다.
      .catch(() => {});
  }, []);

  function recordClick(id: string) {
    // 페이지를 벗어나도 전송되며, 실패해도 링크 이동을 막지 않는다.
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
    setAdded((previous) => ({ ...previous, [id]: (previous[id] ?? 0) + 1 }));
  }

  return (
    <ul className="space-y-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={(saved[link.id] ?? 0) + (added[link.id] ?? 0)}
            onVisit={() => recordClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
