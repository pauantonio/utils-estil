import { useId, useRef, useState } from 'react'
import { classes } from './classes'
import { Icona } from './icona'
import { Menu, Opcio, pla } from './menu'
import type { AtributsCamp } from './peces'

export interface OpcioDesplegable<T extends string = string> {
  valor: T
  nom: string
  /** Si el nom no s'entén sol. */
  detall?: string
  /** Les del mateix grup han d'anar seguides. */
  grup?: string
  desactivada?: boolean
}

interface DesplegableProps<T extends string> extends Partial<AtributsCamp> {
  /** El mateix que l'etiqueta del camp. Al mòbil és el títol del full. */
  nom: string
  opcions: readonly OpcioDesplegable<T>[]
  valor: T | null
  onCanvi: (valor: T) => void
  /** El que hi diu mentre no hi ha res triat: «Tria una categoria». */
  buit?: string
  disabled?: boolean
}

const AMB_CERCA = 15

/**
 * Triar-ne una d'entre cinc o més. Dins d'un `Camp`, que li posa l'etiqueta. Si en passen de
 * quinze, porta cerca. `className="ut-xip"` el fa servir de filtre.
 */
export function Desplegable<T extends string>({
  nom,
  opcions,
  valor,
  onCanvi,
  buit = 'Tria…',
  className = 'ut-entrada',
  ...camp
}: DesplegableProps<T>) {
  const [obert, setObert] = useState(false)
  const [cerca, setCerca] = useState('')
  const boto = useRef<HTMLButtonElement>(null)
  const llista = useId()
  const triada = opcions.find((o) => o.valor === valor)
  const visibles = opcions.filter((o) => pla(o.nom).includes(pla(cerca.trim())))

  function obre() {
    setCerca('')
    setObert(true)
  }

  return (
    <>
      <button
        {...camp}
        type="button"
        ref={boto}
        className={classes(className, 'ut-obre')}
        // Amb `button` tot sol, l'etiqueta del camp taparia el que hi ha triat.
        role="combobox"
        aria-label={camp.id ? undefined : nom}
        aria-haspopup="listbox"
        aria-expanded={obert}
        aria-controls={obert ? llista : undefined}
        onClick={obre}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
          e.preventDefault()
          obre()
        }}
      >
        <span className={triada ? undefined : 'ut-entrada__buit'}>{triada?.nom ?? buit}</span>
        <Icona nom="avall" mida={20} />
      </button>
      {obert && (
        <Menu
          ancora={boto}
          nom={nom}
          rol="listbox"
          id={llista}
          onTanca={() => setObert(false)}
          cerca={
            opcions.length > AMB_CERCA && (
              <div className="ut-dins">
                <Icona nom="cerca" mida={20} />
                <input
                  className="ut-entrada"
                  type="search"
                  aria-label="Cerca"
                  placeholder="Cerca"
                  autoComplete="off"
                  value={cerca}
                  onChange={(e) => setCerca(e.target.value)}
                  onKeyDown={(e) => {
                    const primera = visibles.find((o) => !o.desactivada)
                    if (e.key !== 'Enter' || !cerca.trim() || !primera) return
                    e.preventDefault()
                    onCanvi(primera.valor)
                    setObert(false)
                  }}
                />
              </div>
            )
          }
        >
          {perGrups(visibles).map(([primera, ...resta]) => (
            <div
              key={primera.valor}
              role={primera.grup ? 'group' : 'presentation'}
              aria-label={primera.grup}
            >
              {primera.grup && (
                <p className="ut-menu__grup" aria-hidden="true">
                  {primera.grup}
                </p>
              )}
              {[primera, ...resta].map((o) => (
                <Opcio
                  key={o.valor}
                  role="option"
                  aria-selected={o.valor === valor}
                  disabled={o.desactivada}
                  detall={o.detall}
                  onClick={() => onCanvi(o.valor)}
                >
                  {o.nom}
                </Opcio>
              ))}
            </div>
          ))}
          {visibles.length === 0 && (
            <p className="ut-menu__grup" role="presentation">
              No hi ha res amb «{cerca.trim()}»
            </p>
          )}
        </Menu>
      )}
    </>
  )
}

function perGrups<T extends string>(opcions: OpcioDesplegable<T>[]) {
  const grups: [OpcioDesplegable<T>, ...OpcioDesplegable<T>[]][] = []
  for (const o of opcions) {
    const ultim = grups.at(-1)
    if (ultim && ultim[0].grup === o.grup) ultim.push(o)
    else grups.push([o])
  }
  return grups
}
