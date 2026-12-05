import { ViewTransition } from "react";

/**
 * Directional page transition — slides content left when navigating
 * forward (e.g. home → docs) and right when navigating back.
 * The nav is anchored separately so it never moves.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
