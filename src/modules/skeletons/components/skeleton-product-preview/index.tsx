// Zelfde maten als ProductPreview (vierkante foto, 2 regels titel, prijs),
// zodat er bij het laden niets verspringt.
const SkeletonProductPreview = () => {
  return (
    <div className="motion-safe:animate-pulse" aria-hidden="true">
      <div className="aspect-square w-full rounded-large bg-bone" />
      <div className="mt-3 px-0.5 small:mt-4">
        <div className="h-4 w-11/12 rounded bg-bone" />
        <div className="mt-1.5 h-4 w-2/3 rounded bg-bone" />
        <div className="mt-2.5 h-5 w-1/3 rounded bg-bone" />
      </div>
    </div>
  )
}

export default SkeletonProductPreview
