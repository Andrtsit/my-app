import Link from "next/link";
import "./[locale]/globals.css";

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col items-center justify-center bg-canvas-soft px-6 text-center text-ink">
        <div className="w-full max-w-md">
          <p className="font-mono text-[72px] leading-none font-medium tracking-[-0.06em] text-hairline">
            404
          </p>
          <h1 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
            This page does not exist.
          </h1>
          <p className="mt-3 text-sm text-body">
            The link may be old or the page may have moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-11 items-center rounded-pill bg-primary px-5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Back home
          </Link>
        </div>
      </body>
    </html>
  );
}
