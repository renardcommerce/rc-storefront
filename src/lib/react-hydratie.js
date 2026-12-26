/**
 * Neemt een reparatie uit een nieuwere React over (zit in Next 16.5.3, niet in 15.5.31).
 *
 * Fout: komt een deel van de pagina net iets later binnen dan het script, dan probeert React het
 * omliggende element opnieuw en telt het daarbij één plek te ver. Gevolg: stille fout #418 en de
 * hele pagina wordt opnieuw opgebouwd (1 tot 5 van de 60 keer, elke pagina en taal).
 * De regels hieronder zetten de teller eerst terug, net als in de nieuwe React.
 *
 * Weg ermee zodra we op een Next zitten waar dit in zit. Past de tekst niet meer, dan stopt de
 * bouw met een melding (zie react-hydratie.test.ts).
 */
const NODIG = [
  "function popToNextHostParent(fiber)",
  "function popHydrationState(fiber)",
  "hydrationParentFiber",
  "nextHydratableInstance",
  "isHydrating",
]
// Productie noemt de variabele `next`, ontwikkeling `unitOfWork`.
const PLEK = /( +)case 5:\n +resetHooksOnUnwind\((next|unitOfWork)\);\n( +)default:\n/g

function repareer(bron) {
  const tekst = bron.replace(/\r\n/g, "\n")
  const plekken = [...tekst.matchAll(PLEK)]
  if (plekken.length !== 1 || NODIG.some((n) => !tekst.includes(n))) {
    throw new Error(
      "src/lib/react-hydratie.js past niet meer op deze React. Zit de reparatie al in Next (zoek op 'fiber === hydrationParentFiber' bij 'case 5')? Haal dit bestand en de regel in next.config.js dan weg."
    )
  }
  return tekst.replace(
    PLEK,
    (_, inspring, f) => `${inspring}case 5:
      resetHooksOnUnwind(${f});
      if (${f} === hydrationParentFiber) {
        if (isHydrating) {
          popToNextHostParent(${f});
          if (${f}.tag === 5 && ${f}.stateNode != null) nextHydratableInstance = ${f}.stateNode;
        } else {
          popToNextHostParent(${f});
          isHydrating = true;
        }
      }
    default:
`
  )
}

module.exports = function (bron) {
  return repareer(bron)
}
module.exports.repareer = repareer
