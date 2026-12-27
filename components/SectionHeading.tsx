type SectionHeadingProps = {
  label: string;
  title: string;
  /** The end of the title, shown in lime */
  accent?: string;
};

export default function SectionHeading({ label, title, accent }: SectionHeadingProps) {
  return (
    <div>
      <p className="font-mono text-label uppercase text-primary">{label}</p>
      <h2 className="mt-4 max-w-3xl text-balance text-heading">
        {title}
        {accent && <span className="text-primary"> {accent}</span>}
      </h2>
    </div>
  );
}
