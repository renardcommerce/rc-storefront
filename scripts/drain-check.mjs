#!/usr/bin/env node
// Test de leegloop op een echte build (Linux/CI, na `next build`): node scripts/drain-check.mjs
// Met --start "<opdracht>" zoals Coolify hem start: bash -l -c "<opdracht>" (poort 8000).
// SIGTERM → health 503, een andere route blijft antwoorden, daarna stopt het proces met code 0.
import { spawn } from "node:child_process"

const START = process.argv.includes("--start") ? process.argv[process.argv.indexOf("--start") + 1] : null
const PORT = START ? 8000 : 8123
const url = (p) => `http://127.0.0.1:${PORT}${p}`
const slaap = (ms) => new Promise((r) => setTimeout(r, ms))
const status = (p) => fetch(url(p), { redirect: "manual" }).then((r) => r.status, () => 0)
const eis = (ok, tekst) => {
  console.log(`${ok ? "✅" : "❌"} ${tekst}`)
  if (!ok) process.exitCode = 1
}

const [cmd, args] = START
  ? ["bash", ["-l", "-c", START]]
  : [process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)]]
const kind = spawn(cmd, args, {
  stdio: "inherit",
  env: { ...process.env, NODE_ENV: "production", NEXT_MANUAL_SIG_HANDLE: "true", DRAIN_SECONDS: "3",
    NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY: "pk_dummy_ci", MEDUSA_BACKEND_URL: "http://localhost:9000" },
})
const einde = new Promise((r) => kind.on("exit", (code, signal) => r({ code, signal, op: Date.now() })))
const nood = setTimeout(() => kind.kill("SIGKILL"), 45000)

for (let i = 0; i < 60 && (await status("/api/health")) !== 200; i++) await slaap(250)
eis((await status("/api/health")) === 200, "health 200 vóór het stopsignaal")
const voor = await status("/assets/rc-choice.webmanifest")
const t0 = Date.now()
kind.kill("SIGTERM")
await slaap(700)
eis((await status("/api/health")) === 503, "health 503 na het stopsignaal")
eis(voor === 200 && (await status("/assets/rc-choice.webmanifest")) === 200, "vast bestand blijft 200 tijdens de leegloop")
const { code, signal, op } = await einde
clearTimeout(nood)
eis(code === 0 && !signal, `gestopt met code ${code}`)
eis(op - t0 >= 2800 && op - t0 < 8000, `gestopt na ${((op - t0) / 1000).toFixed(1)} s (ingesteld: 3 s)`)
