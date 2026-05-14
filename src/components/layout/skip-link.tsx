export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-black focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
    >
      Skip to content
    </a>
  );
}
