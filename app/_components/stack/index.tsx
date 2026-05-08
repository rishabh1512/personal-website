import Image from "next/image";
type TechStackItemProps = {
  name: string;
};

const TECH_STACK_ITEMS: TechStackItemProps[] = [
  { name: "React" },
  { name: "Next js" },
  { name: "TypeScript" },
  { name: "Node js" },
  { name: "PostgreSQL" },
  { name: "Redis" },
  { name: "Docker" },
  { name: "AWS" },
];
export function TechStackSection() {
  return (
    <section className="py-4">
      <h2 className="text-sm text-gray-500">Tech Stack</h2>
      <p className="py-1 tracking-wide">The tech stack I use for my projects</p>
      <div className="flex gap-2 flex-wrap py-2">
        {TECH_STACK_ITEMS.map((item) => (
          <TechStackItem key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

function TechStackItem({ name }: TechStackItemProps) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2.5 py-1.5">
      <Image
        src={`/icons/tech-stack/${name.replace(" ", "-").toLowerCase()}.svg`}
        alt={name}
        width={20}
        height={20}
      />
      <span className="text-sm text-gray-500 tracking-tight">{name}</span>
    </div>
  );
}
