export function Atmosphere() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <div className="grain absolute inset-[-50%]" />
      <div className="vignette absolute inset-0" />
    </div>
  )
}
