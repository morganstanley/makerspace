---
template: exercise
title: Programmation de base avec Micro:bit
level: 2
exercise: 1
category: microbit
tags: ['microbit']
description: Choisissez le projet d’exemple qui vous intéresse le plus et plongez dedans !
---

Premiers pas avec MakeCode - MakeCode est un environnement de programmation visuelle par blocs pour micro:bit.

🔗 [Éditeur MakeCode](https://makecode.microbit.org/)
🔗 [Documentation débutant MakeCode](https://makecode.microbit.org/docs)

### Premier programme : « Bonjour, le monde ! »

Faites défiler un message sur l’écran LED du micro:bit.

🔗 [Faire défiler votre nom – projet](https://makecode.microbit.org/projects/scroll-your-name)

### Autres projets débutants

### 1. **Animation de cœur clignotant** – Créez un cœur qui clignote sans arrêt.

🔗 [Cœur clignotant – projet MakeCode](https://makecode.microbit.org/projects/flashing-heart)

### 2. **Badge de nom** – Affichez votre nom ou votre pseudo au simple clic sur un bouton.

🔗 [Projet Badge de nom](https://makecode.microbit.org/projects/name-tag)

### 3. **Smiley Button** – Appuyez sur un bouton pour afficher un visage souriant.

🔗 [Icônes de bouton](https://makecode.microbit.org/projects/button-icons)

### 4. **Affichage de température** – Utilisez le capteur de température intégré pour afficher la température actuelle.

🔗 [Projet Température](https://makecode.microbit.org/projects/thermometer)

## Compétences que vous apprendrez

- Utiliser les entrées (boutons)
- Afficher des sorties (LED)
- Boucles et événements
- Capteurs de base (température)

## Construire ensemble : un badge avec un nom

Faites afficher un message par le micro:bit lorsque vous appuyez sur A :

![Blocs MakeCode : au démarrage, montrer le texte Hi](../../../makecode/robotics/cutebot/lesson-1/l1-2-example.png)

Cette image montre **montrer la chaîne** dans **au démarrage**. Pour ce badge, placez-le plutôt dans l’événement du bouton.

🔗 [MakeCode : tutoriel badge de nom](https://makecode.microbit.org/projects/name-tag) · [Crédits de l’image et de la leçon](/exercises/makecode/robotics/cutebot/)

1. Dans **Entrée**, trouvez **lorsque le bouton A est pressé**. Il démarre le programme lorsque A est pressé.
2. Dans **Base**, trouvez **montrer la chaîne** et placez-le dans l’événement. Il fait défiler le texte sur les DEL.
3. Testez le message dans le simulateur, puis remplacez-le par votre nom.

**Besoin d’aide ?** Commencez seulement par le message; demandez à un partenaire ou à l’enseignant de vous aider à trouver les deux blocs.  
**Prêt pour la suite ?** Ajoutez **montrer l’icône** après le texte. Prédisez l’ordre avant de tester.

**Pourquoi ces blocs ?** Le bouton est une entrée (ce qui démarre une action); le texte défilant est une sortie (ce que le micro:bit affiche). Dans MakeCode, commencez par le tiroir indiqué et lisez les noms des blocs.

### Vérification rapide

- Dans quel tiroir se trouve l’événement du bouton ?
- Que se passe-t-il si **montrer la chaîne** est dans **au démarrage** ?
- Quel nouveau comportement votre bloc supplémentaire a-t-il ajouté ?
