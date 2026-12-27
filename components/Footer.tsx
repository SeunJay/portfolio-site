import { profile } from "@/lib/profile";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}. {profile.city}.
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
