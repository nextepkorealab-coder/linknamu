import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-md px-5 pb-12 pt-4">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-4">
        <ProfileHeader profile={profile} />
      </div>
      <nav aria-label="링크 목록" className="mt-10">
        <ul className="space-y-6">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
