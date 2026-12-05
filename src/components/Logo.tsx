export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.92} viewBox="0 0 100 92" aria-hidden>
      <defs><linearGradient id="pwt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1fd0b8" /><stop offset="1" stopColor="#14a89f" /></linearGradient></defs>
      <path d="M8 4h84a4 4 0 0 1 3.4 6L90 18H10L4.6 10A4 4 0 0 1 8 4z" fill="#0f1f5c" />
      <path d="M16 28h68a4 4 0 0 1 3.3 6.2L80 46H20l-7.3-11.8A4 4 0 0 1 16 28z" fill="#1d5eff" />
      <path d="M44 58h12a4 4 0 0 1 3.4 1.9L74 80.5A4 4 0 0 1 70.6 86H29.4A4 4 0 0 1 26 80.5l14.600-20.600A4 4 0 0 1 44 58z" transform="translate(0 -2)" fill="url(#pwt)" />
    </svg>
  );
}
export function Logo({ size = 32, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark size={size} />
      <span className="font-display text-[22px] font-bold tracking-tight" style={{ color: light ? "#fff" : "#0f1f5c" }}>
        Prospect<span style={{ color: light ? "#7fa6ff" : "#1d5eff" }}>Well</span>
      </span>
    </span>
  );
}
