import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import { THEME_INIT_SCRIPT } from "@lib/util/theme"
import ThemeSync from "@modules/layout/components/theme-sync"
import { consentDefaultScript, gaMeasurementId } from "@lib/analytics/consent"
import GoogleTag from "@modules/analytics/components/google-tag"
import ConsentBanner from "@modules/analytics/components/consent-banner"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  // Iconen staan onder /assets: de middleware slaat dat pad over (geen landcode-redirect).
  // Bestandsnamen bevatten een contenthash, zodat browsers een nieuw icoon echt ophalen.
  applicationName: "RC CHOICE Shop",
  appleWebApp: { capable: true, title: "RC CHOICE Shop" },
  manifest: "/assets/rc-choice.webmanifest",
  icons: {
    icon: [
      { url: "/assets/icons/rc-choice-favicon.6c62c755.ico", sizes: "32x32" },
      { url: "/assets/icons/rc-choice-favicon.22fbd5f3.svg", type: "image/svg+xml" },
    ],
    apple: [
      {
        url: "/assets/icons/rc-choice-shop-apple-touch-icon.f3b9d8ae.png",
        sizes: "180x180",
      },
    ],
  },
}

export default function RootLayout(props: { children: React.ReactNode }) {
  // Google-tag + cookiebanner alleen als NEXT_PUBLIC_GA_ID gezet is (build-time).
  const gaId = gaMeasurementId()
  return (
    // data-mode wordt vóór de eerste paint gezet door THEME_INIT_SCRIPT;
    // daarom mag het attribuut afwijken van de server-HTML.
    <html lang="nl" data-mode="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {gaId && (
          <script dangerouslySetInnerHTML={{ __html: consentDefaultScript(gaId) }} />
        )}
      </head>
      <body className="bg-paper text-ink">
        <main className="relative">{props.children}</main>
        <ThemeSync />
        {gaId && <GoogleTag id={gaId} />}
        {gaId && <ConsentBanner id={gaId} />}
      </body>
    </html>
  )
}
