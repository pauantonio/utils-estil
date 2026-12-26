import { useId, type ComponentProps, type ReactNode } from 'react'

export type Retolador = 'groc' | 'rosa' | 'verd' | 'blau' | 'taronja' | 'lila'

const classes = (...noms: (string | false | undefined)[]) => noms.filter(Boolean).join(' ')

/** Nom marcat amb el retolador de l'eina. `proves` el deixa a ratlles. */
export function Marcat({ children, proves }: { children: ReactNode; proves?: boolean }) {
  return <span className={classes('ut-marcat', proves && 'ut-marcat--proves')}>{children}</span>
}

/** `utils/nom`, amb enllaç al portal. Va al peu o a la capçalera de cada eina. */
export function Signatura({ eina, retolador }: { eina: string; retolador?: Retolador }) {
  return (
    <a className="ut-signatura" href="https://utils.cat" data-retolador={retolador}>
      utils/<Marcat>{eina}</Marcat>
    </a>
  )
}

export function Capcalera({ children }: { children: ReactNode }) {
  return <header className="ut-capcalera">{children}</header>
}

export function Boto({
  segon,
  className,
  ...props
}: ComponentProps<'button'> & { segon?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={classes('ut-boto', segon && 'ut-boto--segon', className)}
    />
  )
}

interface CampProps {
  etiqueta: string
  ajuda?: string
  error?: string
  /** Rep els atributs que lliguen el control amb l'etiqueta, l'ajuda i l'error. */
  children: (atributs: {
    id: string
    'aria-describedby': string | undefined
    'aria-invalid': true | undefined
  }) => ReactNode
}

export function Camp({ etiqueta, ajuda, error, children }: CampProps) {
  const id = useId()
  const descripcio = [ajuda && `${id}-ajuda`, error && `${id}-error`].filter(Boolean).join(' ')
  return (
    <div className="ut-camp">
      <label htmlFor={id}>{etiqueta}</label>
      {ajuda && (
        <p className="ut-camp__ajuda" id={`${id}-ajuda`}>
          {ajuda}
        </p>
      )}
      {error && (
        <p className="ut-camp__error" id={`${id}-error`}>
          {error}
        </p>
      )}
      {children({
        id,
        'aria-describedby': descripcio || undefined,
        'aria-invalid': error ? true : undefined,
      })}
    </div>
  )
}

export function Casella({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>) {
  return (
    <label className="ut-casella">
      <input {...props} type="checkbox" />
      {children}
    </label>
  )
}

export function Etiqueta({
  tipus,
  children,
}: {
  tipus: 'nova' | 'proves' | 'aviat'
  children: ReactNode
}) {
  return <span className={`ut-etiqueta ut-etiqueta--${tipus}`}>{children}</span>
}

/** `error` l'anuncia de seguida als lectors de pantalla; si no, quan acaben de llegir. */
export function Avis({ error, children }: { error?: boolean; children: ReactNode }) {
  return (
    <p className={classes('ut-avis', error && 'ut-avis--error')} role={error ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
