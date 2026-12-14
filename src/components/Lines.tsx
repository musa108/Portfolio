import { Children, Fragment, type CSSProperties, type ReactNode } from "react";

/**
 * Wraps each child (one per visual line) so headlines can rise into view in sequence; CSS does the animation.
 * A plain space follows every line but the last, so the heading still reads as separate words to assistive tech.
 */
export default function Lines({ children }: { children: ReactNode }) {
  const lines = Children.toArray(children);
  return <>{lines.map((line, i) => (
    <Fragment key={i}>
      <span className="ln" style={{ "--i": i } as CSSProperties}><span>{line}</span></span>
      {i < lines.length - 1 ? " " : null}
    </Fragment>
  ))}</>;
}
