import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-md px-6 pb-16 pt-5 sm:pt-8">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-6">
        <ProfileHeader profile={profile} />
      </div>
      <nav aria-label="링크 목록" className="mt-12">
        <LinkList links={links} />
      </nav>
    </main>
  );
}
