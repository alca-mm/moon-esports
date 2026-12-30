interface SectionHeadingProps {
  title: string;
  sub?: string;
}

export default function SectionHeading({ title, sub }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 className="sweep">{title}</h2>
      {sub && <p className="section-heading__sub">{sub}</p>}
    </div>
  );
}
