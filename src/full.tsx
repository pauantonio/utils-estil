import {
  useId,
  useLayoutEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import { BotoIcona } from './peces'
import { Icona } from './icona'

/**
 * Un `<dialog>` que s'obre en muntar-se i demana de tancar-se amb Escapada o tocant a fora.
 * El navegador deixa la pàgina quieta i, en desmuntar-se, torna el focus on era.
 */
export function useDialeg(onTanca: () => void, enObrir?: (dialeg: HTMLDialogElement) => void) {
  const ref = useRef<HTMLDialogElement>(null)
  const premutFora = useRef(false)

  useLayoutEffect(() => {
    const dialeg = ref.current!
    dialeg.showModal()
    enObrir?.(dialeg)
    return () => dialeg.close()
    // Només en muntar-se: el que passa en obrir-se no s'ha de repetir.
  }, [])

  return {
    ref,
    onCancel: (e: SyntheticEvent) => {
      // Un camp de fitxer de dins també llança `cancel`.
      if (e.target !== e.currentTarget) return
      e.preventDefault()
      onTanca()
    },
    onClose: () => {
      if (!ref.current?.open) onTanca()
    },
    // Ha de començar i acabar a fora: seleccionant text se'n pot sortir sense voler tancar.
    onPointerDown: (e: PointerEvent) => {
      premutFora.current = e.target === e.currentTarget
    },
    onClick: (e: MouseEvent) => {
      if (premutFora.current && e.target === e.currentTarget) onTanca()
    },
  }
}

interface FullProps {
  titol: string
  onTanca: () => void
  /** On va el focus en obrir-se. Si no es diu, al títol. */
  focus?: RefObject<HTMLElement | null>
  children?: ReactNode
  /** Un o dos `Boto`, a baix de tot. */
  accions?: ReactNode
}

/** Per fer una cosa i tornar. Es mostra mentre està muntat: `{obert && <Full …>}`. */
export function Full({ titol, onTanca, focus, children, accions }: FullProps) {
  const id = useId()
  const nom = useRef<HTMLHeadingElement>(null)
  const dialeg = useDialeg(onTanca, () => (focus?.current ?? nom.current)?.focus())
  return (
    <dialog {...dialeg} className="ut-full" aria-labelledby={id}>
      <div className="ut-full__dins">
        <div className="ut-full__cap">
          <h2 className="ut-seccio" id={id} ref={nom} tabIndex={-1}>
            {titol}
          </h2>
          <BotoIcona nom="Tanca" onClick={onTanca}>
            <Icona nom="tanca" />
          </BotoIcona>
        </div>
        {children}
        {accions && <div className="ut-full__accions">{accions}</div>}
      </div>
    </dialog>
  )
}
