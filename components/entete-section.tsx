import type { ElementType, ReactNode } from "react"

/**
 * Intertitre de section : l'étiquette (« 01 — Services ») et le grand titre sont
 * dans le même <h2>. Le visuel est celui des maquettes, mais les moteurs et les
 * IA lisent un intertitre qui porte le mot-clé de la section.
 */
export default function EnteteSection({ eyebrow, children, as: Balise = "h2" }: { eyebrow: string; children: ReactNode; as?: ElementType }) {
  return (
    <Balise style={{ display: "flex", flexDirection: "column", gap: 18, margin: 0, fontWeight: "inherit" }}>
      <span className="eyebrow mono">{eyebrow}</span>
      <span className="h2 hd" style={{ display: "block" }}>
        {children}
      </span>
    </Balise>
  )
}
