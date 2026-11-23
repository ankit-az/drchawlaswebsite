// Decorative line-art sprig, drawn in currentColor.
export default function BotanicalArt({ className = "" }) {
  return (
    <svg viewBox="0 0 320 420" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M164 412C160 320 150 230 170 140 182 88 204 46 232 12" />
        <path d="M168 330c-34-6-64-26-82-58 36-2 66 16 82 58Z" />
        <path d="M168 330c-30-20-52-38-82-58" />
        <path d="M163 262c34-10 60-34 72-68-36 4-62 28-72 68Z" />
        <path d="M163 262c26-20 50-42 72-68" />
        <path d="M164 196c-30-8-56-30-68-62 32 0 58 22 68 62Z" />
        <path d="M164 196c-22-20-44-40-68-62" />
        <path d="M178 120c28-14 46-40 50-72-30 8-48 34-50 72Z" />
        <path d="M178 120c18-22 36-46 50-72" />
        <path d="M206 64c-20-2-38-14-46-34 22-2 38 12 46 34Z" />
        <circle cx="240" cy="18" r="5" />
        <circle cx="96" cy="128" r="3" />
        <circle cx="244" cy="188" r="3" />
      </g>
    </svg>
  );
}
