// Netjes leeglopen bij een deploy. Coolify stopt de oude container met SIGTERM; Next sluit dan
// direct zijn poort, terwijl de proxy nog even verkeer stuurt. Met leegloop aan:
//   SIGTERM → /api/health geeft 503 (de proxy haalt deze container uit de verdeling)
//           → de shop blijft DRAIN_SECONDS lang gewoon antwoorden → daarna stopt het proces.
//
// Alleen actief als NEXT_MANUAL_SIG_HANDLE=true (runtime-env): dan laat Next het stoppen aan ons over.
// Zonder die variabele verandert er niets. Stappen: docs/deploy/zero-downtime.md.

const KEY = "__rcDraining"
type Env = Record<string, string | undefined>

export const isDraining = (): boolean => (globalThis as any)[KEY] === true

/** Wachttijd in seconden: 1 t/m 25 (Coolify stopt hard na 30 s), standaard 8. */
export function drainSeconds(env: Env = process.env): number {
  const n = Number(env.DRAIN_SECONDS)
  return Number.isInteger(n) && n >= 1 && n <= 25 ? n : 8
}

type Proc = { once(signal: string, fn: () => void): unknown; exit(code: number): unknown }

/** Geeft true als de leegloop aan staat. */
export function installDrain(
  env: Env = process.env,
  proc: Proc = process as unknown as Proc,
  wait: (fn: () => void, ms: number) => unknown = setTimeout
): boolean {
  if (env.NEXT_MANUAL_SIG_HANDLE !== "true") return false
  const seconds = drainSeconds(env)
  const stop = () => {
    if (isDraining()) return
    ;(globalThis as any)[KEY] = true
    console.log(`[leegloop] stopsignaal, nog ${seconds} s verkeer afhandelen`)
    wait(() => proc.exit(0), seconds * 1000)
  }
  proc.once("SIGTERM", stop)
  proc.once("SIGINT", stop)
  return true
}
