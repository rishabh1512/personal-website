import Image from "next/image";
import Link from "next/link";
type SocialItemProps = {
  name: string;
  url: string;
};

const SOCIAL_ITEMS: SocialItemProps[] = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/r5hk3r/" },
  { name: "Twitter", url: "https://x.com/Rishabh02714644/" },
  { name: "Instagram", url: "https://www.instagram.com/i_m_rishabhkumar/" },
];
export function SocialSection() {
  return (
    <section className="py-4">
      <h2 className="text-sm text-gray-500">Find Me</h2>
      <p className="py-1 tracking-wide">
        You can find me on the following social media platforms
      </p>
      <div className="flex gap-2 py-2">
        {SOCIAL_ITEMS.map((item) => (
          <FindMeItem key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

function FindMeItem({ name, url }: { name: string; url: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5 hover:bg-gray-200 hover:shadow-sm transition-all duration-300">
      <Image
        src={`/icons/social-media/${name.replace(" ", "-").toLowerCase()}.svg`}
        alt={name}
        width={15}
        height={15}
      />
      <Link
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-gray-500 tracking-tight"
      >
        {name}
      </Link>
    </div>
  );
}
