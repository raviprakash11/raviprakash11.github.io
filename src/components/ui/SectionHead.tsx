interface Props { eyebrow: string; title: string; text?: string; light?: boolean }

/** Shared "eyebrow + title + intro" header, same look as About and Contact. */
export default function SectionHead({ eyebrow, title, text }: Props) {
  return (
    <div className="section-head">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}
