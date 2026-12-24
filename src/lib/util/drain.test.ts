import { test, afterEach } from "node:test"
import assert from "node:assert/strict"
import { drainSeconds, installDrain, isDraining } from "./drain"

afterEach(() => {
  delete (globalThis as any).__rcDraining
})

const nep = () => {
  const on: Record<string, () => void> = {}
  const exits: number[] = []
  const waits: { fn: () => void; ms: number }[] = []
  return {
    on, exits, waits,
    proc: { once: (s: string, fn: () => void) => (on[s] = fn), exit: (c: number) => exits.push(c) },
    wait: (fn: () => void, ms: number) => waits.push({ fn, ms }),
  }
}

test("zonder NEXT_MANUAL_SIG_HANDLE verandert er niets", () => {
  const n = nep()
  assert.equal(installDrain({}, n.proc, n.wait), false)
  assert.deepEqual(Object.keys(n.on), [])
})

test("SIGTERM: eerst leeglopen, pas daarna stoppen, en maar één keer", () => {
  const n = nep()
  assert.equal(installDrain({ NEXT_MANUAL_SIG_HANDLE: "true", DRAIN_SECONDS: "5" }, n.proc, n.wait), true)
  assert.equal(isDraining(), false)
  n.on.SIGTERM()
  n.on.SIGINT()
  assert.equal(isDraining(), true)
  assert.deepEqual(n.exits, [])
  assert.equal(n.waits.length, 1)
  assert.equal(n.waits[0].ms, 5000)
  n.waits[0].fn()
  assert.deepEqual(n.exits, [0])
})

test("wachttijd blijft onder de harde stop van 30 s", () => {
  assert.equal(drainSeconds({}), 8)
  for (const v of ["0", "26", "-1", "abc", "2.5"]) assert.equal(drainSeconds({ DRAIN_SECONDS: v }), 8, v)
  assert.equal(drainSeconds({ DRAIN_SECONDS: "25" }), 25)
})
