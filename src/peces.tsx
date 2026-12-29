import { useId, type ComponentProps, type ReactNode } from 'react'
import { classes } from './classes'
import { Icona } from './icona'

/** En l'ordre en què es donen: una eina nova agafa el primer que quedi lliure. */
export const RETOLADORS = [
  'groc',
  'rosa',
  'blau',
  'lila',
  'verd',
  'taronja',
  'turquesa',
  'herba',
  'anyil',
  'menta',
  'fucsia',
  'mostassa',
  'pressec',
  'glicina',
  'gel',
  'mar',
  'llima',
  'oliva',
  'coral',
  'galta',
] as const

export type Retolador = (typeof RETOLADORS)[number]

/** El traç del retolador: un per pantalla. `proves` el deixa a ratlles. */
export function Marcat({ children, proves }: { children: ReactNode; proves?: boolean }) {
  return <span className={classes('ut-marcat', proves && 'ut-marcat--proves')}>{children}</span>
}

/** `utils/nom`, amb enllaç al portal. Al peu del contingut; a l'ordinador, a dalt a la dreta. */
export function Signatura({ eina, retolador }: { eina: string; retolador?: Retolador }) {
  return (
    <a className="ut-signatura" href="https://utils.cat" data-retolador={retolador}>
      utils/<Marcat>{eina}</Marcat>
    </a>
  )
}

export interface AspecteBoto {
  /** Amb contorn: el que també es fa sovint, o l'alternativa. */
  segon?: boolean
  /** Vermell: només dins del full que ho confirma. */
  perill?: boolean
  petit?: boolean
  ample?: boolean
}

export const classesBoto = ({ segon, perill, petit, ample }: AspecteBoto) =>
  classes(
    'ut-boto',
    segon && 'ut-boto--segon',
    perill && 'ut-boto--perill',
    petit && 'ut-boto--petit',
    ample && 'ut-boto--ample',
  )

type BotoProps = ComponentProps<'button'> &
  AspecteBoto & {
    /** Gira i no es pot tornar a tocar. El text també ha de canviar: «Desant…». */
    ocupat?: boolean
  }

export function Boto({
  segon,
  perill,
  petit,
  ample,
  ocupat,
  className,
  children,
  onClick,
  ...props
}: BotoProps) {
  return (
    <button
      type="button"
      {...props}
      className={classes(classesBoto({ segon, perill, petit, ample }), className)}
      // Ocupat no va amb `disabled`, que faria perdre el focus a qui hi va amb teclat.
      aria-busy={ocupat || undefined}
      aria-disabled={ocupat || undefined}
      onClick={ocupat ? (e) => e.preventDefault() : onClick}
    >
      {ocupat && <Icona nom="gira" mida={20} className="ut-gira" />}
      {children}
    </button>
  )
}

/** Botó amb només una icona. El `nom` el llegeix qui no la veu. */
export function BotoIcona({
  nom,
  className,
  ...props
}: ComponentProps<'button'> & { nom: string }) {
  return (
    <button
      type="button"
      {...props}
      className={classes('ut-boto-icona', className)}
      aria-label={nom}
    />
  )
}

export interface AtributsCamp {
  id: string
  className: string
  'aria-describedby': string | undefined
  'aria-invalid': true | undefined
}

interface CampProps {
  etiqueta: string
  /** Escriu «(opcional)» al costat de l'etiqueta. La resta és obligatori. */
  opcional?: boolean
  ajuda?: ReactNode
  error?: ReactNode
  /** Rep l'aspecte i els atributs que lliguen el control amb l'etiqueta, l'ajuda i l'error. */
  children: (atributs: AtributsCamp) => ReactNode
}

export function Camp({ etiqueta, opcional, ajuda, error, children }: CampProps) {
  const id = useId()
  const descripcio = [ajuda && `${id}-ajuda`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="ut-camp">
      <label htmlFor={id}>
        {etiqueta}
        {opcional && <span> (opcional)</span>}
      </label>
      {ajuda && (
        <p className="ut-camp__ajuda" id={`${id}-ajuda`}>
          {ajuda}
        </p>
      )}
      {children({
        id,
        className: 'ut-entrada',
        'aria-describedby': descripcio || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {error && (
        <p className="ut-camp__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

/** Dins d'un `Menu`, amb `role="menuitemcheckbox"`: les fletxes també hi passen. */
export function Casella({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label className="ut-casella">
      <input {...props} type="checkbox" className="ut-check" />
      <span>{children}</span>
    </label>
  )
}

export function Etiqueta({
  tipus,
  children,
}: {
  tipus?: 'nova' | 'proves' | 'aviat'
  children: ReactNode
}) {
  return (
    <span className={classes('ut-etiqueta', tipus && `ut-etiqueta--${tipus}`)}>{children}</span>
  )
}

/** `error` l'anuncia de seguida als lectors de pantalla; si no, quan acaben de llegir. */
export function Avis({ error, children }: { error?: boolean; children: ReactNode }) {
  return (
    <div
      className={classes('ut-avis', error && 'ut-avis--error')}
      role={error ? 'alert' : 'status'}
    >
      <Icona nom={error ? 'error' : 'info'} />
      <div>{children}</div>
    </div>
  )
}
