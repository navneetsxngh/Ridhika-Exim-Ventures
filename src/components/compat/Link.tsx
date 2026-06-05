import { Link as RouterLink } from "react-router-dom";
import type { LinkProps as RouterLinkProps } from "react-router-dom";

/**
 * Drop-in replacement for `next/link`.
 *
 * Next.js `Link` uses a `href` prop; React Router's uses `to`. This shim keeps
 * every existing call site (`<Link href="/about/">`) working unchanged while
 * routing through React Router.
 */
export type LinkProps = Omit<RouterLinkProps, "to"> & { href: string };

export default function Link({ href, children, ...rest }: LinkProps) {
  return (
    <RouterLink to={href} {...rest}>
      {children}
    </RouterLink>
  );
}
