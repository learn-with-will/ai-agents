/**
 * The course mark: a central agent node linked to three satellite nodes — the
 * "an agent orchestrating tools and steps" motif at the heart of the course. A
 * coral hub (#D97757) wired to gold tool nodes (#E6A63A), matching the course
 * palette. Callers control size via `className`; the brand colours are fixed so
 * the mark looks consistent in both light and dark themes.
 */
export function AgentLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      {/* links from the agent hub out to each tool node */}
      <path
        d="M12 12V5M12 12l-6 4.5M12 12l6 4.5"
        stroke="#D97757"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* satellite tool / step nodes */}
      <circle cx="12" cy="4" r="2.1" fill="#E6A63A" />
      <circle cx="5" cy="17.5" r="2.1" fill="#E6A63A" />
      <circle cx="19" cy="17.5" r="2.1" fill="#E6A63A" />
      {/* the agent hub */}
      <circle cx="12" cy="12" r="3.1" fill="#D97757" />
    </svg>
  );
}
