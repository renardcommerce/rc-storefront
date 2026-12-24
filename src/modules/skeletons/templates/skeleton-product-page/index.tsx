import T from "@modules/i18n/t"
// Laadstaat productpagina: zelfde raster als ProductTemplate.
const SkeletonProductPage = () => (
  <div
    className="content-container pb-10 pt-3 small:pb-16 small:pt-10"
    aria-busy="true"
  >
    <span className="sr-only" role="status">
      <T k="product.loading" />
    </span>
    <div
      className="grid grid-cols-1 gap-y-5 motion-safe:animate-pulse small:grid-cols-[minmax(0,1fr)_minmax(360px,440px)] small:gap-x-12 medium:gap-x-16"
      aria-hidden="true"
    >
      <div className="aspect-square w-full rounded-large bg-bone" />
      <div className="flex flex-col gap-y-4">
        <div className="h-3 w-24 rounded bg-bone" />
        <div className="h-8 w-full rounded bg-bone" />
        <div className="h-8 w-3/4 rounded bg-bone" />
        <div className="mt-2 h-9 w-32 rounded bg-bone" />
        <div className="mt-2 h-[3.25rem] w-full rounded-full bg-bone" />
        <div className="h-24 w-full rounded-card bg-bone" />
      </div>
    </div>
  </div>
)

export default SkeletonProductPage
