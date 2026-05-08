type ExperienceItemProps = {
  companyName: string;
  jobTitle: string;
  period: string;
  location: string;
};

const EXPERIENCE_ITEMS: ExperienceItemProps[] = [
  {
    companyName: "Mannai Infotech",
    jobTitle: "Lead Consultant",
    period: "March 2023 - Present",
    location: "Doha, Qatar",
  },
  {
    companyName: "Liferay",
    jobTitle: "Senior Consultant",
    period: "Dec 2021 - Mar 2023",
    location: "Banglore, India",
  },
];
export function ExperienceSection() {
  return (
    <section className="py-4">
      <h2 className="text-sm text-gray-500">Experience</h2>
      <p className="py-1 tracking-wide">
        The experience I have in the industry
      </p>
      <div className="flex flex-col gap-3 py-2">
        {EXPERIENCE_ITEMS.map((item) => (
          <ExperienceItem key={item.companyName} {...item} />
        ))}
      </div>
    </section>
  );
}

function ExperienceItem(props: ExperienceItemProps) {
  const { companyName, jobTitle, period, location } = props;
  return (
    <div className="flex justify-between">
      <div className="flex-1">
        <h6 className="text-md font-medium">{companyName}</h6>
        <p className="text-sm text-gray-500">{jobTitle}</p>
      </div>
      <div className="flex flex-col justify-between">
        <p className="text-sm text-gray-500">{period}</p>
        <p className="text-sm text-gray-500">{location}</p>
      </div>
    </div>
  );
}
