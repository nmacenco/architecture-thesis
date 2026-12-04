type InterludeProps = {
  id: string;
  label: string;
  text: string;
};

/** A single sentence between acts, in the dark tone. Static and complete. */
export function Interlude({ id, label, text }: InterludeProps) {
  if (!text.trim()) return null;
  return (
    <aside aria-label={label} className="story-interlude" data-tone="dark" id={`interlude-${id}`}>
      <p className="story-interlude-label" aria-hidden="true">{label}</p>
      <blockquote className="story-interlude-text">{text}</blockquote>
    </aside>
  );
}
