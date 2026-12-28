import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.image}
        alt={`${profile.name} 프로필 사진`}
        width={160}
        height={160}
        priority
        unoptimized={profile.image.endsWith(".svg")}
        className="h-36 w-36 rounded-full object-cover shadow-[0_18px_40px_-12px_rgba(154,82,44,0.45)] ring-4 ring-white/80 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)] dark:ring-white/15 sm:h-40 sm:w-40"
      />
      <h1 className="mt-7 text-[1.7rem] font-bold leading-tight tracking-tight">{profile.name}</h1>
      <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-stone-600 dark:text-stone-300">{profile.bio}</p>
    </header>
  );
}
