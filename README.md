# @utils/estil

El sistema de disseny de les eines d'utils.cat. `mostra.html` ensenya totes les peces: s'obre directament al navegador.

## En una eina de React

```sh
git submodule add https://github.com/pauantonio/utils-estil.git compartit/estil
git -C compartit/estil checkout v0.2.0
```

Al `package.json`, `"workspaces": ["compartit/*"]`, i després `npm install @utils/estil`.

```tsx
import '@utils/estil/estil.css'
import { Boto, Signatura } from '@utils/estil'
```

El color de l'eina es posa un sol cop: `<html data-retolador="lila">`. N'hi ha sis: groc, rosa, verd, blau, taronja i lila.

## En una eina en HTML

`<link rel="stylesheet" href="…/estil.css">` i les classes `ut-` de `mostra.html`.

## En una eina amb estil propi

Només `signatura.css`:

```html
<a class="ut-signatura" href="https://utils.cat" data-retolador="rosa">utils/<span class="ut-marcat">votem</span></a>
```

Si el fons és fosc, afegeix-hi `data-fons="fosc"`, a l'enllaç o a `<html>`: `utils/` surt en blanc i el retolador cobreix tot el nom.

## Versions

Cada versió és una etiqueta (`v0.1.0`). Mentre sigui 0.x, el número del mig canvia quan alguna cosa es pot trencar.

Aquest repositori és públic: no s'hi posa mai cap secret.

La lletra és Schibsted Grotesk, amb llicència SIL Open Font (`lletra/LICENSE`).
