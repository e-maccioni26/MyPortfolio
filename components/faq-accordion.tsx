"use client"

import { useId, useState } from "react"
import { Plus } from "lucide-react"

/**
 * Accordéon FAQ. Toutes les réponses sont dans le HTML dès le chargement (seule
 * leur hauteur est animée) : un robot qui n'exécute pas le JavaScript les lit.
 */
export default function FaqAccordion({ items }: { items: { question: string; answer: string }[] }) {
  const [ouvert, setOuvert] = useState(0)
  const base = useId()

  return (
    <div>
      {items.map((item, i) => {
        const estOuvert = ouvert === i
        return (
          <div key={item.question} className={`faq${estOuvert ? " open" : ""}`}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                onClick={() => setOuvert(estOuvert ? -1 : i)}
                aria-expanded={estOuvert}
                aria-controls={`${base}-${i}`}
              >
                {item.question}
                <span className="pl" aria-hidden="true">
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <div className="ans" id={`${base}-${i}`} role="region">
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
