import Image from "next/image";
import Link from "next/link";

const IMAGE_PATH = "/images/profile.jpeg";
const NAME = "Rishabh Kumar";
const CONTACT_EMAIL = "1512rishabhkumar@gmail.com";
const DESCRIPTION =
  "A full stack developer who loves building things that matter. From enterprise Liferay portals to modern React and Next.js apps, I work across the stack to turn ideas into production-ready software. I care about clean architecture, reliable systems, and writing code that's easy to maintain. I've shipped projects end-to-end using Next.js, Node.js, Postgres, and Docker, and I enjoy owning the full lifecycle from design to deployment. Off the keyboard, I'm chasing PRs at the gym and rabbit holes everywhere else — a polymath wired to stay curious.";

export function InfoSection() {
  return (
    <section className="py-4">
      {/* Profile Image */}
      <div className="h-10 w-10 bg-orange-300 rounded-full outline-1 outline-offset-1 outline-orange-300 mb-4 overflow-hidden">
        <Image
          loading="eager"
          src={IMAGE_PATH}
          alt="profile image"
          className="w-full h-full object-cover"
          width={56}
          height={56}
        />
      </div>
      <h6 className="text-lg font-medium tracking-wide">Hey, I am {NAME}</h6>
      <p className="text-gray-500 tracking-normal text-justify">
        {DESCRIPTION}
      </p>
      <div className="flex gap-4 mt-4">
        {/* <button className="bg-black text-white px-4 py-1.5 rounded-full text-sm">
            Download CV
          </button> */}
        <Link
          href={`mailto:${CONTACT_EMAIL}`}
          className="bg-gray-500 text-white px-4 py-1.5 rounded-full text-sm hover:shadow-sm text-shadow-sm transition-all duration-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
}
