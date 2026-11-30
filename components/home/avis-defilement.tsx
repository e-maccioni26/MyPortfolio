import { avis } from "@/components/avis-data"
import EnteteSection from "@/components/entete-section"

function Carte({ a }: { a: (typeof avis)[number] }) {
  return (
    <figure className="tcard">
      <span className="acc2" style={{ fontSize: 18, letterSpacing: 4 }} aria-hidden="true">
        ★★★★★
      </span>
      <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.55 }}>{a.quote}</blockquote>
      <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto" }}>
        <span
          className="hd"
          aria-hidden="true"
          style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--e-tint)", color: "var(--e-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, flex: "none" }}
        >
          {a.initials}
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span style={{ fontWeight: 600 }}>{a.name}</span>
          <span style={{ fontSize: 13, color: "var(--e-muted)" }}>
            {a.role} · {a.company}
          </span>
        </span>
      </figcaption>
    </figure>
  )
}

/** Avis Malt en défilé horizontal infini (pause au survol). Sur mobile : carrousel au doigt. */
export default function AvisDefilement() {
  return (
    <section id="avis" style={{ paddingBottom: 160 }}>
      <div className="wrap reveal" style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 48 }}>
        <EnteteSection eyebrow="04 — Avis clients (Malt)">
          Ils en parlent <span className="acc">mieux que moi.</span>
        </EnteteSection>
      </div>
      <div className="tmarq">
        <div className="tmarq-in">
          {avis.map((a) => (
            <Carte key={a.name} a={a} />
          ))}
          {/* Seconde série : elle ferme la boucle du défilé, les lecteurs d'écran l'ignorent. */}
          {avis.map((a) => (
            <div key={`dup-${a.name}`} className="tmarq-dup" aria-hidden="true">
              <Carte a={a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
