export function ProjectsGridSkeleton() {
  return (
    <ul
      className="mt-10 grid list-none gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
      aria-busy="true"
      aria-label="Loading projects"
    >
      {Array.from({ length: 6 }).map((_, i) => (
        <li
          key={i}
          className="projects-skeleton-shimmer rounded-3xl border border-[var(--card-border)] bg-white/[0.03] p-6 sm:p-7"
        >
          <div className="h-4 w-[68%] rounded-md bg-white/[0.08]" />
          <div className="mt-4 h-3 w-full rounded-md bg-white/[0.06]" />
          <div className="mt-2 h-3 w-[83%] rounded-md bg-white/[0.05]" />
          <div className="mt-6 flex gap-3">
            <div className="h-6 w-20 rounded-full bg-white/[0.06]" />
            <div className="h-6 w-14 rounded-full bg-white/[0.05]" />
          </div>
          <div className="mt-8 h-9 w-full rounded-2xl bg-white/[0.06] sm:w-28" />
        </li>
      ))}
    </ul>
  );
}
