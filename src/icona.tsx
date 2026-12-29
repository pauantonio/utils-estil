/** Les icones que porten les peces. De Lucide (llicència ISC), amb traç de 2 px. */
const TRACOS = {
  avall: ['m6 9 6 6 6-6'],
  cerca: ['M3 11a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', 'm21 21-4.3-4.3'],
  error: ['M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', 'M12 8v4', 'M12 16h.01'],
  fet: ['M20 6 9 17l-5-5'],
  gira: ['M21 12a9 9 0 1 1-6.219-8.56'],
  info: ['M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', 'M12 16v-4', 'M12 8h.01'],
  opcions: [
    'M4 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    'M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
    'M18 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  ],
  tanca: ['M18 6 6 18', 'm6 6 12 12'],
}

export function Icona({
  nom,
  mida = 22,
  className,
}: {
  nom: keyof typeof TRACOS
  mida?: number
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={mida}
      height={mida}
      fill="none"
      stroke="currentColor"
      strokeWidth={nom === 'avall' || nom === 'fet' ? 2.5 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {TRACOS[nom].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
