import Spinner from "@modules/common/icons/spinner"

export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] w-full items-center justify-center text-muted"
      role="status"
    >
      <Spinner size={32} />
      <span className="sr-only">Laden…</span>
    </div>
  )
}
