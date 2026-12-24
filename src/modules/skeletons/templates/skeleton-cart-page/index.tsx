import T from "@modules/i18n/t"
import repeat from "@lib/util/repeat"

// Laadstaat winkelwagen: zelfde opbouw als CartTemplate.
const SkeletonCartPage = () => {
  
  return (
    <div className="py-6 small:py-12" aria-busy="true">
      <span className="sr-only" role="status">
        <T k="cart.loading" />
      </span>
      <div
        className="content-container motion-safe:animate-pulse"
        aria-hidden="true"
      >
        <div className="mb-5 small:mb-8">
          <div className="mb-3 h-3 w-20 rounded bg-bone" />
          <div className="h-9 w-48 rounded bg-bone small:h-11" />
        </div>
        <div className="grid grid-cols-1 items-start gap-6 small:grid-cols-[minmax(0,1fr)_380px] small:gap-10">
          <div className="flex flex-col gap-y-6 rounded-card p-4 ring-1 ring-inset ring-line small:p-8">
            {repeat(2).map((i) => (
              <div key={i} className="flex gap-x-4">
                <div className="h-20 w-20 shrink-0 rounded-large bg-bone small:h-24 small:w-24" />
                <div className="flex flex-1 flex-col gap-y-2">
                  <div className="h-4 w-full rounded bg-bone" />
                  <div className="h-4 w-1/2 rounded bg-bone" />
                  <div className="mt-2 h-11 w-24 rounded-full bg-bone" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-y-4 rounded-card p-5 ring-1 ring-inset ring-line small:p-8">
            <div className="h-6 w-32 rounded bg-bone" />
            <div className="h-14 w-full rounded-field bg-bone" />
            <div className="h-4 w-full rounded bg-bone" />
            <div className="h-4 w-full rounded bg-bone" />
            <div className="mt-2 h-[3.25rem] w-full rounded-full bg-bone" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkeletonCartPage
