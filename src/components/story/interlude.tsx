import type { LandingActTone } from "@/content/landing-page";

type InterludeProps = {
  id: string;
  label: string;
  text: string;
  /** Tones the interlude fades from and into, so act boundaries are not hard cuts. */
  tones?: { from: LandingActTone; to: LandingActTone };
};

/**
 * A single sentence between acts, in the dark tone. Its words light up as the
 * sentence rises through the window (a `reveal` scene). The sentence is read
 * once from a visually hidden copy; the word spans are decorative. Without
 * JavaScript, with reduced motion or on a small window every word is lit.
 */
export function Interlude({ id, label, text, tones }: InterludeProps) {
  const sentence = text.trim();
  if (!sentence) return null;
  const words = sentence.split(/\s+/);

  return (
    <aside
      aria-label={label}
      className="story-interlude"
      data-from={tones?.from}
      data-to={tones?.to}
      data-stop={`interlude-${id}`}
      data-stop-at="reveal"
      data-tone="dark"
      id={`interlude-${id}`}
    >
      <p className="story-interlude-label" aria-hidden="true">{label}</p>
      <blockquote className="story-interlude-text">
        <span className="sr-only">{sentence}</span>
        <span aria-hidden="true" className="story-interlude-words" data-scene="reveal">
          {words.map((word, index) => (
            // Words can repeat; their position is their identity.
            <span data-scene-step={index} key={index}>
              {word}{index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </blockquote>
    </aside>
  );
}
