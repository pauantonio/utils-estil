import {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from 'react'
import { classes } from './classes'
import { useDialeg } from './full'
import { Icona } from './icona'
import { Boto, BotoIcona, type AspecteBoto } from './peces'

const ES_POT_TRIAR = ':is([role^="menuitem"], [role="option"]):not(:disabled)'
const SEPARACIO = 6
const VORA = 8
const AMPLE_MINIM = 240

/** Sense accents ni majúscules, per comparar el que s'escriu. */
export const pla = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

function posa(menu: HTMLElement, qui: HTMLElement, dreta: boolean) {
  const q = qui.getBoundingClientRect()
  menu.style.setProperty('--ample', `${Math.max(q.width, AMPLE_MINIM)}px`)
  const { offsetWidth: ample, offsetHeight: alt } = menu
  // El costat es tria en obrir-se: si la cerca escurça la llista, no ha de saltar a l'altre.
  menu.dataset.costat ??=
    q.bottom + SEPARACIO + alt <= innerHeight - VORA || innerHeight - q.bottom >= q.top
      ? 'sota'
      : 'sobre'
  const y = menu.dataset.costat === 'sota' ? q.bottom + SEPARACIO : q.top - SEPARACIO - alt
  const dins = (n: number, maxim: number) => Math.max(VORA, Math.min(n, maxim - VORA))
  menu.style.setProperty('--x', `${dins(dreta ? q.right - ample : q.left, innerWidth - ample)}px`)
  menu.style.setProperty('--y', `${dins(y, innerHeight - alt)}px`)
}

interface MenuProps {
  /** El botó que l'obre. */
  ancora: RefObject<HTMLElement | null>
  /** Al mòbil és el títol del full. A l'ordinador només el llegeix qui no hi veu. */
  nom: string
  onTanca: () => void
  /** Alineat amb el costat dret del botó. */
  dreta?: boolean
  id?: string
  rol?: 'menu' | 'listbox'
  /** Camp de cerca, a sobre de les opcions. */
  cerca?: ReactNode
  children: ReactNode
}

/**
 * El quadre dels menús i els desplegables. Es mostra mentre està muntat. Triar una `Opcio` el
 * tanca; marcar una `Casella`, no. Per a la majoria de casos ja hi ha `MenuOpcions`, `BotoPartit`
 * i `Desplegable`.
 */
export function Menu({
  ancora,
  nom,
  onTanca,
  dreta = false,
  id,
  rol = 'menu',
  cerca,
  children,
}: MenuProps) {
  const dialeg = useDialeg(onTanca, (menu) => {
    posa(menu, ancora.current!, dreta)
    const camp = menu.querySelector<HTMLElement>('.ut-menu__cerca input')
    const triada = menu.querySelector<HTMLElement>(
      ':is([aria-checked="true"], [aria-selected="true"]):not(:disabled)',
    )
    // Amb el dit, el teclat taparia les opcions abans d'haver-les vist.
    if (camp && matchMedia('(hover: hover)').matches) camp.focus()
    else (triada ?? menu.querySelector<HTMLElement>(ES_POT_TRIAR))?.focus()
  })
  const { ref } = dialeg

  useLayoutEffect(() => {
    const segueix = () => posa(ref.current!, ancora.current!, dreta)
    const mida = new ResizeObserver(segueix)
    mida.observe(ref.current!)
    addEventListener('resize', segueix)
    document.addEventListener('scroll', segueix, true)
    return () => {
      mida.disconnect()
      removeEventListener('resize', segueix)
      document.removeEventListener('scroll', segueix, true)
      // Safari no dona el focus als botons que es toquen, i no sabria on tornar-lo.
      ancora.current?.focus()
    }
  }, [ref, ancora, dreta])

  function tecla(e: KeyboardEvent<HTMLElement>) {
    const totes = [...ref.current!.querySelectorAll<HTMLElement>(ES_POT_TRIAR)]
    const camp = ref.current!.querySelector<HTMLElement>('.ut-menu__cerca input')
    const ara = totes.indexOf(document.activeElement as HTMLElement)
    const alCamp = document.activeElement === camp
    let seguent: HTMLElement | null | undefined

    if (e.key === 'Tab') onTanca()
    else if (e.key === 'ArrowDown') seguent = totes[ara + 1] ?? totes[0]
    else if (e.key === 'ArrowUp')
      seguent = ara === 0 && camp ? camp : totes.at(Math.max(ara, 0) - 1)
    else if (alCamp) return
    else if (e.key === 'Home') seguent = totes[0]
    else if (e.key === 'End') seguent = totes.at(-1)
    else if (/^[^\s]$/u.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const comenca = (o: HTMLElement) => pla(o.textContent).startsWith(pla(e.key))
      seguent = [...totes.slice(ara + 1), ...totes.slice(0, ara + 1)].find(comenca)
    } else return

    e.preventDefault()
    seguent?.focus()
  }

  return (
    <dialog {...dialeg} className="ut-menu" aria-label={nom} onKeyDown={tecla}>
      <div className="ut-full__cap ut-menu__cap">
        <p className="ut-seccio">{nom}</p>
        <BotoIcona nom="Tanca" onClick={onTanca}>
          <Icona nom="tanca" />
        </BotoIcona>
      </div>
      <div className="ut-menu__dins">
        {cerca && <div className="ut-menu__cerca">{cerca}</div>}
        <div
          role={rol}
          id={id}
          aria-label={nom}
          onClick={(e) => {
            const triada = (e.target as Element).closest('[role]')
            if (triada?.matches('[role="menuitem"], [role="menuitemradio"], [role="option"]'))
              onTanca()
          }}
        >
          {children}
        </div>
      </div>
    </dialog>
  )
}

type OpcioProps = ComponentProps<'button'> & {
  detall?: ReactNode
  /** Vermell: el que no es pot desfer. */
  perill?: boolean
  /** Per triar-ne una entre unes quantes. */
  triada?: boolean
}

export function Opcio({ detall, perill, triada, children, ...props }: OpcioProps) {
  return (
    <button
      type="button"
      role={triada === undefined ? 'menuitem' : 'menuitemradio'}
      aria-checked={triada}
      className={perill ? 'ut-menu__perill' : undefined}
      {...props}
    >
      <span>
        {children}
        {detall && <small>{detall}</small>}
      </span>
      {(triada ?? props['aria-selected']) !== undefined && (
        <Icona nom="fet" mida={20} className="ut-menu__fet" />
      )}
    </button>
  )
}

/** Els tres punts: accions que surten poc. Els fills són `Opcio`. */
export function MenuOpcions({
  nom = 'Més opcions',
  children,
}: {
  nom?: string
  children: ReactNode
}) {
  const [obert, setObert] = useState(false)
  const boto = useRef<HTMLButtonElement>(null)
  return (
    <>
      <BotoIcona
        nom={nom}
        ref={boto}
        aria-haspopup="menu"
        aria-expanded={obert}
        onClick={() => setObert(true)}
      >
        <Icona nom="opcions" />
      </BotoIcona>
      {obert && (
        <Menu ancora={boto} nom={nom} dreta onTanca={() => setObert(false)}>
          {children}
        </Menu>
      )}
    </>
  )
}

type BotoPartitProps = Omit<ComponentProps<typeof Boto>, 'perill'> &
  Omit<AspecteBoto, 'perill'> & {
    /** Què hi ha a la fletxa: «Més maneres de desar». */
    nomMes: string
    /** De dues a cinc `Opcio`, sense repetir el que ja fa el botó. */
    mes: ReactNode
  }

/** Fa el de sempre i, a la fletxa, les altres maneres de fer-ho. */
export function BotoPartit({ nomMes, mes, ample, ...props }: BotoPartitProps) {
  const [obert, setObert] = useState(false)
  const fletxa = useRef<HTMLButtonElement>(null)
  const { segon, petit, ocupat, disabled } = props
  return (
    <>
      <div className={classes('ut-partit', ample && 'ut-partit--ample')}>
        <Boto {...props} />
        <Boto
          segon={segon}
          petit={petit}
          ref={fletxa}
          disabled={disabled || ocupat}
          className="ut-partit__fletxa ut-obre"
          aria-label={nomMes}
          aria-haspopup="menu"
          aria-expanded={obert}
          onClick={() => setObert(true)}
        >
          <Icona nom="avall" mida={20} />
        </Boto>
      </div>
      {obert && (
        <Menu ancora={fletxa} nom={nomMes} dreta onTanca={() => setObert(false)}>
          {mes}
        </Menu>
      )}
    </>
  )
}
