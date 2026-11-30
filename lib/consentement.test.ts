import assert from "node:assert/strict"
import { DUREE, choixEnregistre, cookiesGoogle, domaines } from "./consentement"

const jour = 1_800_000_000_000
const garde = (choix: string, date: unknown) => JSON.stringify({ choix, date })

assert.equal(choixEnregistre(garde("accepte", jour), jour + 1000), "accepte")
assert.equal(choixEnregistre(garde("refuse", jour), jour + DUREE - 1), "refuse")
// Périmé, absent ou abîmé : on redemande, donc rien n'est chargé.
for (const brut of [garde("accepte", jour - DUREE), null, "", "oui", "null", "{}", garde("peut-etre", jour), garde("accepte", "hier")]) {
  assert.equal(choixEnregistre(brut, jour), null, String(brut))
}

assert.deepEqual(cookiesGoogle("_ga=1; theme=dark; _ga_TGTW9ZZ18C=2; _gid=3; session_ga=4; _gcl_au=5"), ["_ga", "_ga_TGTW9ZZ18C", "_gid", "_gcl_au"])
assert.deepEqual(cookiesGoogle(""), [])

assert.deepEqual(domaines("www.elonemaccioni.fr"), [".www.elonemaccioni.fr", ".elonemaccioni.fr"])
assert.deepEqual(domaines("localhost"), [])

console.log("consentement : OK")
