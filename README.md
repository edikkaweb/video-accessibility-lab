# Accessibilité vidéo · Video accessibility

[Essayer les deux durées sur Edikka](https://www.edikka.com/bibliotheque/accessibilite-video-rgaa#sous-titres) · [Try both timings on Edikka](https://www.edikka.com/en/library/video-accessibility-rgaa#sous-titres)

[Preuves en français](https://edikkaweb.github.io/video-accessibility-lab/) · [Evidence in English](https://edikkaweb.github.io/video-accessibility-lab/index-en.html)

**Une seconde suffit-elle pour lire 22 caractères ?** Essayez d’abord les deux durées sur Edikka. Ici, vous pouvez refaire les calculs avec un exemple inventé et vérifier ce qui se passe à une milliseconde près.

**Is one second enough to read 22 characters?** Try both timings on Edikka first. Use the fictional example below to reproduce the calculations and check the effect of a single millisecond.

## Rejouer les tests · Run the tests

Dans le dossier extrait, avec Node.js 22 ou plus récent. Aucune installation de paquet ni connexion réseau requise.
In the extracted folder, use Node.js 22 or later. No package installation or network connection required.

```sh
node replay.mjs
```

[Calculs / Calculations](engine.mjs) · [Exemples / Examples](examples.json) · [Résultats attendus / Expected results](replay.mjs) · [Empreintes / Checksums](SHA256SUMS)

## Français

### Quand deux sous-titres se chevauchent-ils ?

Le texte fictif `[Un tramway approche.]` commence à 10,500 s. Le suivant arrive à 16,500 s. Les crochets, les deux espaces et le point comptent. On divise les 22 caractères par la durée en secondes. Le temps libre est la différence entre le début suivant et la fin du texte affiché.

| Durée | Caractères par seconde | Avant le suivant |
| ---: | ---: | --- |
| 1 s | 22 | 5 s libres |
| 1,2 s | 18,33 | 4,8 s libres |
| 2 s | 11 | 4 s libres |
| 5,999 s | 3,67 | 1 ms libre |
| 6 s | 3,67 | Enchaînement immédiat |
| 6,001 s | 3,67 | Chevauchement de 1 ms |
| 8 s | 2,75 | Chevauchement de 2 s |

Les trois lignes à 3,67 donnent le même débit arrondi et trois résultats de synchronisation différents. Le test compare des millisecondes entières avant tout arrondi. Le repère fictif à 10,750 s sert uniquement à calculer un décalage. Le débit ne dit pas si une personne a pu lire et comprendre le texte.

Les caractères sont comptés en points de code Unicode après normalisation NFC. Un accent décomposé peut se recomposer. Certains émojis visibles comme un seul symbole comptent pour plusieurs points.

### Trois autres vérifications

- **Audiodescription.** Une pause de 1,5 s à 3 s décale la pause suivante. L’arrêt prévu à 7 s commence à 8,5 s et se termine à 11 s dans la version décrite. Ce modèle ajoute seulement des pauses.
- **Contraste.** Sur blanc, `#959595` donne environ 2,9953 pour 1. Le résultat affiché à deux décimales vaut 3,00. La valeur exacte reste sous 3. Le script teste les seuils 3 et 4,5 sur des couleurs unies.
- **Clavier, à vérifier manuellement.** Dans le [lecteur muet](https://www.edikka.com/bibliotheque/accessibilite-video-rgaa#clavier), activez « Sous-titres ». Appuyez deux fois sur Maj + Tab. Le focus doit passer par le curseur de position puis revenir à la commande de lecture. Notez le navigateur et les réglages clavier.

## English

### When do two captions overlap?

The fictional cue `[The tram approaches.]` starts at 10.500 s. The next one starts at 16.500 s. The brackets, both spaces and the full stop count. Divide 22 characters by the duration in seconds. Subtract the end time from the next start time to find the gap.

| Duration | Characters per second | Time before the next cue |
| ---: | ---: | --- |
| 1 s | 22 | 5 s gap |
| 1.2 s | 18.33 | 4.8 s gap |
| 2 s | 11 | 4 s gap |
| 5.999 s | 3.67 | 1 ms gap |
| 6 s | 3.67 | Immediate transition |
| 6.001 s | 3.67 | 1 ms overlap |
| 8 s | 2.75 | 2 s overlap |

The three rows at 3.67 have the same rounded rate and three distinct timing outcomes. The test compares whole milliseconds before rounding. The fictional marker at 10.750 s provides a reference for the offset. Reading speed alone cannot tell us whether someone read and understood the caption.

The count uses Unicode code points after NFC normalisation. A decomposed accent may be recomposed. A single visible emoji may contain multiple code points.

### Three more checks

- **Audio description.** A 1.5 s freeze at 3 s shifts the following pause. A freeze at 7 s in the source starts at 8.5 s and ends at 11 s in the described edit. This model only inserts pauses.
- **Contrast.** On white, `#959595` yields about 2.9953 to 1. It displays as 3.00 to two decimal places. The raw value remains below 3. The script checks thresholds of 3 and 4.5 on solid colours.
- **Manual keyboard check.** In the [silent player](https://www.edikka.com/en/library/video-accessibility-rgaa#clavier), activate Captions. Press Shift + Tab twice. Focus should move to the position slider and then to the playback control. Record the browser and keyboard settings.

## Périmètre · Scope

Ces essais portent sur des calculs et des exemples fictifs. Ils ne reproduisent pas l’étude publiée sur Edikka et ne certifient aucune conformité. Les films, les pistes, les captures et les relevés de cette étude sont exclus du dépôt.

These checks cover calculations on synthetic examples. They do not replicate the study published on Edikka or establish compliance. The study’s films, tracks, screenshots and measurements are excluded from this repository.
