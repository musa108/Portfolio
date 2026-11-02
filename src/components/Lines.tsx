import { Children, type CSSProperties, type ReactNode } from "react";

/** Wraps each child (one per visual line) so headlines can rise into view in sequence; CSS does the animation. */
export default function Lines({ children }: { children: ReactNode }) {
  return <>{Children.toArray(children).map((line, i) => <span key={i} className="ln" style={{ "--i": i } as CSSProperties}><span>{line}</span></span>)}</>;
}
