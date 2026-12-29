# @utils/estil

El sistema de disseny del portal i de les eines d'utils.cat. `mostra.html` ensenya totes les peces, en clar, en fosc i amb els vint colors: s'obre directament al navegador.

El perquè de cada cosa és a [`docs/identitat.md`](https://github.com/pauantonio/utils-portal/blob/main/docs/identitat.md) del portal.

## En una eina de React

```sh
git submodule add https://github.com/pauantonio/utils-estil.git compartit/estil
git -C compartit/estil checkout v0.3.0
```

Al `package.json`, `"workspaces": ["compartit/*"]`, i després `npm install @utils/estil`.

```tsx
import '@utils/estil/estil.css'
import { Boto, Signatura } from '@utils/estil'
```

El color de l'eina es posa un sol cop: `<html data-retolador="lila">`. Una eina nova agafa el primer que quedi lliure, en aquest ordre:

groc, rosa, blau, lila, verd, taronja, turquesa, herba, anyil, menta, fucsia, mostassa, pressec, glicina, gel, mar, llima, oliva, coral, galta.

El fons fosc, també: `<html data-fons="fosc">`. Un tros de pàgina en pot tenir un de diferent.

## Quina peça toca

| Has de… | Classe | Component |
| --- | --- | --- |
| Fer el que s'ha vingut a fer, un cop per pantalla | `ut-boto` | `Boto` |
| Fer-ho de dues o més maneres | `ut-partit` | `BotoPartit` |
| Fer el que surt poc | `ut-menu` | `MenuOpcions` amb `Opcio` |
| Preguntar abans d'una cosa que no es pot desfer | `ut-full` | `Full` |
| Escriure | `ut-camp`, `ut-entrada` | `Camp` |
| Triar una cosa de dues o tres | `ut-segment` | |
| Triar-ne una o unes quantes, curtes | `ut-tries`, `ut-tria` | |
| Triar-ne una de cinc o més, o si no hi ha lloc | `ut-entrada ut-obre` | `Desplegable` |
| Dir sí o no | `ut-casella`, `ut-check` | `Casella` |
| Engegar una part de l'eina | `ut-commuta`, `ut-interruptor` | |
| Filtrar | `ut-xip` | |
| Canviar de part dins de la pantalla | `ut-pestanyes` | |
| Dir quants, si són pocs | `ut-pas` | |
| Repartir entre dos | `ut-lliscant`, amb el valor a `--part` | |
| Ensenyar coses que es toquen | `ut-llista`, `ut-fila` | |
| Ensenyar un total | `ut-resum`, `ut-xifra` | |
| Dir una cosa abans de seguir, o que ha fallat | `ut-avis` | `Avis` |
| Dir que ja està | `ut-breu` | |
| Dir que encara no hi ha res | `ut-buit` | |

Hi ha component quan la peça fa alguna cosa. La resta són classes.

```tsx
<Camp etiqueta="Unitat">
  {(camp) => (
    <Desplegable {...camp} nom="Unitat" opcions={unitats} valor={unitat} onCanvi={setUnitat} />
  )}
</Camp>

<BotoPartit
  onClick={desa}
  nomMes="Més maneres de desar"
  mes={<Opcio onClick={desaCopia}>Desa'l com un de nou</Opcio>}
>
  Desa els canvis
</BotoPartit>

{esborrant && (
  <Full
    titol="Esborrar la llista?"
    onTanca={() => setEsborrant(false)}
    accions={
      <>
        <Boto segon onClick={() => setEsborrant(false)}>Deixa-ho</Boto>
        <Boto perill onClick={esborra}>Esborra</Boto>
      </>
    }
  >
    <p>No es pot desfer.</p>
  </Full>
)}
```

Els fulls i els menús són `<dialog>`: al mòbil pugen des de baix i a l'ordinador surten al mig o al costat del botó. Per a un menú amb caselles, com el d'una opció partida, hi ha `Menu`.

Triar-ne unes quantes d'un desplegable, i escriure i triar alhora, encara no tenen component: s'afegiran quan una eina els necessiti.

## En una eina en HTML

`<link rel="stylesheet" href="…/estil.css">` i les classes `ut-` de `mostra.html`. Els menús necessiten un script com el que hi ha al final d'aquella pàgina.

## En una eina amb estil propi

Només `signatura.css`:

```html
<a class="ut-signatura" href="https://utils.cat" data-retolador="rosa">utils/<span class="ut-marcat">votem</span></a>
```

Si el fons és fosc, afegeix-hi `data-fons="fosc"`, a l'enllaç o a `<html>`: `utils/` surt en clar i el retolador cobreix tot el nom.

## Pujar de la 0.2 a la 0.3

L'estil canvia de dalt a baix: línies fines, cantonades rodones i un retolador fet a mà. El que s'ha de tocar:

- `Capcalera` i `ut-capcalera` desapareixen. Ara hi ha `ut-barra`.
- `Camp` també passa `className`. Si el camp ja en portava una, s'hi han d'ajuntar.
- Una entrada sola necessita `ut-entrada`, i una casella sola, `ut-check`. Abans agafaven l'estil de `ut-camp` i `ut-casella`.
- `ut-nom` és el nom d'una eina, molt gran. Per al nom d'una fila, `ut-fort`.
- `--linia` desapareix. Ara hi ha `--fil`, `--vora` i `--vora-camp`, que només són colors.
- Els avisos ja no agafen el color de l'eina, i porten una icona: fora de React, s'hi ha de posar.

## Versions

Cada versió és una etiqueta (`v0.1.0`). Mentre sigui 0.x, el número del mig canvia quan alguna cosa es pot trencar.

Aquest repositori és públic: no s'hi posa mai cap secret.

La lletra és Schibsted Grotesk, amb llicència SIL Open Font (`lletra/LICENSE`). Les icones són de [Lucide](https://lucide.dev), amb llicència ISC.
