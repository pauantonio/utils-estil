export const classes = (...noms: (string | false | undefined)[]) => noms.filter(Boolean).join(' ')
