import T from "@modules/i18n/t"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"

// Laadstaat voor winkel- en categoriepagina's: kop, filterbalk en raster.
const SkeletonListing = () => (
  <div className="content-container py-6 small:py-12" aria-busy="true">
    <span className="sr-only" role="status">
      <T k="products.loading" />
    </span>
    <div
      className="mb-5 motion-safe:animate-pulse small:mb-8"
      aria-hidden="true"
    >
      <div className="mb-3 h-3 w-24 rounded bg-bone" />
      <div className="h-9 w-56 rounded bg-bone small:h-11 small:w-72" />
    </div>
    <div
      className="mb-6 flex gap-2 motion-safe:animate-pulse"
      aria-hidden="true"
    >
      <div className="h-11 w-40 rounded-full bg-bone" />
      <div className="h-11 w-28 rounded-full bg-bone" />
    </div>
    <SkeletonProductGrid numberOfProducts={8} />
  </div>
)

export default SkeletonListing
