import { SocialIcon } from "@/components/brand/Logo";
import { SmartLink } from "@/components/ui/SmartLink";
import { socialLinks } from "@cepl/core/social";

export function SocialLinks({ onNavy = false }: { onNavy?: boolean }) {
  return (
    <ul className="-ml-3 flex flex-wrap">
      {socialLinks.map(({ network, label, url }) => (
        <li key={network}>
          <SmartLink
            href={url}
            className={`flex min-h-12 items-center gap-2 px-3 font-medium underline-offset-4 hover:underline ${
              onNavy ? "text-white" : "text-blue-600"
            }`}
          >
            <SocialIcon network={network} className="size-5" />
            {label}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
