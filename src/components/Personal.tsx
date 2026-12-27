import { profile } from "@/content/profile";
import { Icon } from "./Icons";

export function Socials() {
  return (
    <div className="socials flex items-center">
      {(
        [
          ["github", "GitHub"],
          ["linkedin", "LinkedIn"],
          ["leetcode", "LeetCode"],
        ] as const
      ).map(([id, name]) => (
        <a key={id} href={profile[id]} title={name} aria-label={name}>
          <Icon name={id} size={22} />
        </a>
      ))}
    </div>
  );
}
