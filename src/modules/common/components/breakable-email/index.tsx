import { Fragment } from "react"

// E-mailadres dat op smalle schermen netjes na de "@" afbreekt
// (account+naam@ / domein.nl) in plaats van midden in het domein.
// break-words op de ouder blijft het vangnet voor extreem lange delen.
export default function BreakableEmail({ email }: { email?: string | null }) {
  if (!email) return null
  const at = email.lastIndexOf("@")
  if (at <= 0) return <>{email}</>
  return (
    <Fragment>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </Fragment>
  )
}
