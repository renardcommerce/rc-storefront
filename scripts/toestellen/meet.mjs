// Draait in de pagina zelf: zoekt opmaakfouten (scrollen opzij, afgekapte tekst, kleine knoppen, wazige foto's).
export const meetFn = (touch) => {
  const uit = [], lt = {}, W = document.documentElement.clientWidth, vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== "hidden" && s.opacity !== "0" && s.display !== "none" && !e.closest("[inert],[aria-hidden=true]") && e.checkVisibility() }
  const naam = e => (e.getAttribute("data-testid") || e.tagName.toLowerCase() + "." + String(e.className?.baseVal ?? e.className).split(/\s+/).slice(0, 4).join(".")) + " “" + (e.getAttribute("aria-label") || e.innerText || e.alt || e.name || "").trim().replace(/\s+/g, " ").slice(0, 45) + "”"
  const sr = e => e.closest(".sr-only") || (e.getBoundingClientRect().width <= 1)
  if (document.documentElement.scrollWidth > W + 1) uit.push(["SCROLL", document.documentElement.scrollWidth + ">" + W])
  const klemt = (e) => { for (let p = e.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p); if (o.overflowX !== "visible") return p } return null }
  for (const e of document.body.querySelectorAll("*")) {
    if (["SCRIPT", "STYLE", "NOSCRIPT", "BR", "OPTION", "PATH"].includes(e.tagName.toUpperCase()) || e.closest("svg") && e.tagName !== "svg") continue
    if (!vis(e) || sr(e)) continue
    const r = e.getBoundingClientRect(), s = getComputedStyle(e)
    if ((r.right > W + 1 || r.left < -1) && !klemt(e)) uit.push(["BUITEN", naam(e), Math.round(r.left) + ".." + Math.round(r.right)])
    const tekst = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())
    if (tekst && s.display !== "inline") {
      if (e.scrollWidth > e.clientWidth + 1 && s.overflowX !== "auto" && s.overflowX !== "scroll") uit.push(["TEKSTBREED", naam(e), e.scrollWidth + ">" + e.clientWidth + " " + s.overflowX + (s.textOverflow === "ellipsis" ? " ellipsis" : "")])
      if (e.scrollHeight > e.clientHeight + 3 && s.overflowY === "hidden") uit.push(["TEKSTHOOG", naam(e), e.scrollHeight + ">" + e.clientHeight + (s.webkitLineClamp !== "none" ? " clamp" + s.webkitLineClamp : "")])
    }
    if (tekst && !/montserrat/i.test(s.fontFamily.split(",")[0])) uit.push(["LETTER", naam(e), s.fontFamily.slice(0, 40)])
    if (tekst) { // tekst die buiten het vlak van een ouder met rand of achtergrond steekt
      const g = document.createRange(); g.selectNodeContents(e); const t = g.getBoundingClientRect()
      for (let p = e, i = 0; p && i < 5; p = p.parentElement, i++) { const q = getComputedStyle(p); if (q.display === "inline") continue; if (q.borderLeftWidth !== "0px" || q.backgroundColor !== "rgba(0, 0, 0, 0)") { const b = p.getBoundingClientRect(); if (t.right > b.right + 1 || t.left < b.left - 1) uit.push(["TEKSTUIT", naam(e), Math.round(t.right - b.right) + "px"]); break } }
    }
    if (e.tagName === "IMG" && e.complete && e.naturalWidth) {
      const nr = e.naturalWidth / e.naturalHeight, dr = r.width / r.height, sc = s.objectFit === "cover" ? Math.max(r.width / e.naturalWidth, r.height / e.naturalHeight) : Math.min(r.width / e.naturalWidth, r.height / e.naturalHeight)
      if (s.objectFit === "fill" && Math.abs(nr / dr - 1) > .03) uit.push(["UITGEREKT", naam(e), nr.toFixed(2) + " vs " + dr.toFixed(2)])
      if (!/svg/.test(e.currentSrc)) { // naturalWidth houdt al rekening met srcset-dichtheid; echte pixels uit de w-parameter
        const w = +(/[?&]w=(\d+)/.exec(e.currentSrc)?.[1] ?? e.naturalWidth), nodig = r.width * Math.min(devicePixelRatio, 2)
        if (w < nodig * .9) uit.push(["ONSCHERP", naam(e), w + "px voor " + Math.round(nodig)])
      }
    }
    if (e.tagName === "IMG" && e.complete && !e.naturalWidth) uit.push(["FOTOKAPOT", naam(e), e.currentSrc])
    if (touch && e.matches("a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=radio],[role=tab],[role=checkbox]")) {
      const inl = s.display === "inline" && e.tagName === "A" && [...(e.parentElement?.childNodes ?? [])].some(n => n !== e && n.textContent.trim() && n.nodeType === 3)
      if (!inl && (r.width < 43.5 || r.height < 43.5)) {
        // telt ook een groter tikvlak via ::after/::before of een label mee
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2; const lab = e.closest("label") || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`))
        let bw = r.width, bh = r.height
        for (const ps of ["::before", "::after"]) { const q = getComputedStyle(e, ps); if (q.content !== "none" && q.position === "absolute") { bw = Math.max(bw, parseFloat(q.width) || 0); bh = Math.max(bh, parseFloat(q.height) || 0) } }
        if (lab) { const l = lab.getBoundingClientRect(); bw = Math.max(bw, l.width); bh = Math.max(bh, l.height) }
        if (bw < 43.5 || bh < 43.5) uit.push(["KLEIN", naam(e), Math.round(bw) + "x" + Math.round(bh)])
      }
    }
  }
  return uit
}

// Onderaan de pagina: dekt iets vasts de laatste links af?
export const dekFn = () => {
  const uit = []; for (const e of document.querySelectorAll("footer a[href],footer button")) { const r = e.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0 || r.width < 2) continue; const x = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); let vast=null;for(let p=x;p;p=p.parentElement){if(/fixed|sticky/.test(getComputedStyle(p).position)&&!p.querySelector("header")&&!p.closest("header")){vast=p;break}} if (vast && !vast.contains(e)) uit.push(["AFGEDEKT", (e.innerText || e.ariaLabel || "").slice(0, 40), "door " + (x.className + "").slice(0, 60)]) } return uit
}
