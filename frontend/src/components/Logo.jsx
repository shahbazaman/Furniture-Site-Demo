// TEMPORARY placeholder logo. Replace /public/logo.svg and this component with the official RUVARI asset.
export default function Logo({ className = "", light = true }) {
  const c = light ? "#F7F3ED" : "#603637"
  return (
    <span className={"inline-flex items-center gap-3 " + className} aria-label="RUVARI">
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" stroke={c} strokeWidth="2"><circle cx="32" cy="32" r="6"/><path d="M32 8c6 8 6 14 0 18-6-4-6-10 0-18zM32 56c6-8 6-14 0-18-6 4-6 10 0 18zM8 32c8-6 14-6 18 0-4 6-10 6-18 0zM56 32c-8 6-14 6-18 0 4-6 10-6 18 0z"/></svg>
      <span style={{ color: c, letterSpacing: "0.38em" }} className="serif text-xl">RUVARI</span>
    </span>
  )
}
