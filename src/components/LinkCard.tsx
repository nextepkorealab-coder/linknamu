import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count: number;
  onVisit: () => void;
};

export default function LinkCard({ link, count, onVisit }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onVisit}
      onAuxClick={(event) => {
        if (event.button === 1) onVisit();
      }}
      className="relative flex min-h-[4.25rem] w-full items-center justify-center rounded-3xl border border-white/70 bg-white/45 px-16 py-4 text-center font-semibold shadow-[0_8px_24px_-12px_rgba(154,82,44,0.28)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_12px_28px_-12px_rgba(154,82,44,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/10 dark:bg-white/[0.07] dark:hover:bg-white/[0.12] dark:focus-visible:outline-orange-300"
    >
      <span aria-hidden="true" className="mr-2">
        {link.emoji}
      </span>
      {link.title}
      <span className="absolute right-5 text-xs font-normal tabular-nums text-stone-500 dark:text-stone-400">
        <span className="sr-only">, 클릭 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
      <span className="sr-only"> (새 창에서 열림)</span>
    </a>
  );
}
