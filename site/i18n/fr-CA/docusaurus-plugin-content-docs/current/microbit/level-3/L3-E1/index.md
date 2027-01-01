---
template: exercise
title: Programmation avancée
level: 3
exercise: 1
category: microbit
tags: ['microbit']
description: Choisissez le projet d’exemple qui vous intéresse le plus et plongez dedans !
---

### Entrées et sorties - Travaillez avec des entrées et sorties du monde réel.

🔗 [Entrée bouton + sortie icône](https://makecode.microbit.org/projects/button-icons)
🔗 [Animation LED – cœur clignotant](https://makecode.microbit.org/projects/flashing-heart)

---

### Boucles - Utilisez des boucles infinies pour répéter des animations ou des actions.

🔗 [Exemples de boucles forever](https://makecode.microbit.org/#editor)

---

### Conditions (logique Si-Sinon) - Répondez aux pressions de boutons ou aux valeurs des capteurs avec des conditions.

🔗 [Exemple de pressions de boutons si-sinon](https://makecode.microbit.org/reference/input/on-button-pressed)

---

### Projets plus avancés

### 1. **Simulateur de dé** - Secouez le micro:bit pour lancer un dé numérique.

🔗 [Simulateur de dé – projet MakeCode](https://makecode.microbit.org/projects/virtual-dice)

### 2. **Thermomètre** - Affichez des icônes pour le chaud/froid selon la température.

🔗 [Température – projet MakeCode](https://makecode.microbit.org/reference/input/temperature)

### 3. **Compteur de pas** - Utilisez l’accéléromètre pour suivre le mouvement et compter les pas.

🔗 [Compteur de pas – projet MakeCode](https://makecode.microbit.org/projects/step-counter)

### 4. **Contrôle basé sur les gestes** - Détectez des gestes comme l’inclinaison, le secouement ou le face vers le haut/bas.

🔗 [Exemple d’alarme par inclinaison – projet MakeCode](https://makecode.microbit.org/projects/tilt-alarm)

---

### Conseils pour explorer

- Essayez de combiner des boucles avec des conditions
- Testez de nouveaux blocs dans la zone de jeu MakeCode
- Lisez des valeurs à partir de `input.acceleration()`, `input.temperature()` et plus encore

## Mini-projet guidé : un dé qui réagit à une secousse

Créez un dé qui affiche un nombre de 1 à 6 lorsque vous secouez le micro:bit :

🔗 [MakeCode : tutoriel du dé avec images des blocs et simulateur](https://makecode.microbit.org/projects/dice)

1. Dans **Entrée**, trouvez **lors d’une secousse**. Cet événement démarre le code quand le micro:bit détecte une secousse.
2. Dans **Maths**, trouvez **choisir au hasard de 0 à 10** et remplacez les limites par **1** et **6**. Le bloc aléatoire choisit un résultat possible.
3. Dans **Base**, trouvez **montrer nombre** et placez le bloc aléatoire dans son emplacement pour le nombre.
4. Testez avec le simulateur ou secouez le vrai micro:bit. Si le résultat sort de 1 à 6, vérifiez les nombres du bloc Maths.

**Besoin d’aide ?** Faites d’abord afficher un nombre fixe lors d’une secousse. Remplacez ensuite ce nombre par **choisir au hasard**.  
**Prêt pour la suite ?** Ajoutez une courte animation avant le résultat ou notez les scores pour organiser un tournoi de dés.

### Vérification rapide

- Où se trouve l’événement de secousse, et pourquoi est-ce un événement ?
- Pourquoi le bloc aléatoire utilise-t-il 1 et 6 ?
- Que fait **montrer nombre** avec la valeur reçue ?
