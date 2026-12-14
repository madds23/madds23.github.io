import type { ReactNode } from "react";
import { Link } from "react-router";

/**
 * The maroon pill call-to-action used across the site.
 *
 * `href` starting with "/" is an in-app route and renders as a `Link`, so it
 * navigates without a page load. Any other `href` is external and renders as an
 * anchor opening in a new tab.
 */
export function PillLink({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "p-4 rounded-full bg-madds-maroon text-white shadow-md hover:opacity-90 transition";

  return (
    <div className="m-4 flex justify-center items-center">
      {href.startsWith("/") ? (
        <Link to={href} className={className}>
          {children}
        </Link>
      ) : (
        <a href={href} className={className} target="_blank" rel="noreferrer">
          {children}
        </a>
      )}
    </div>
  );
}
