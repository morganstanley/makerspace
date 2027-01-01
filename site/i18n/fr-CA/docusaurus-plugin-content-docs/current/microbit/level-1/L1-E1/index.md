---
template: exercise
title: Introduction au Micro:bit
level: 1
exercise: 1
category: microbit
tags: ['microbit']
description: Choisissez le projet d’exemple qui vous intéresse le plus et plongez dedans !
---

### Qu’est-ce qu’un micro:bit ?

Un petit ordinateur programmable conçu pour enseigner la programmation et l’électronique.

🔗 [Qu’est-ce que le micro:bit – introduction officielle](https://microbit.org/get-started/what-is-the-microbit/)

### Fonctionnalités

- Grille LED 5x5
- Boutons A et B
- Capteurs de lumière, de température et de mouvement
- Broches pour connexions externes

### Étapes de configuration

🔗 [Vidéo : démarrer](https://youtu.be/7JNEF01WR4w)
🔗 [Guide BBC micro:bit](https://rpf.io/microbit-intro)

1. Connectez votre micro:bit à votre ordinateur
2. Ouvrez [MakeCode pour micro:bit](https://makecode.microbit.org/)
3. Cliquez sur **Nouveau projet**
4. Commencez à coder et exécutez votre programme

## Mini-défi : créer un badge à bouton

Créez un petit programme qui affiche un sourire lorsque vous appuyez sur A :

![Blocs MakeCode : lorsque le bouton A est pressé, montrer un sourire](../../../makecode/robotics/cutebot/lesson-1/l1-3-example.png)

🔗 [MakeCode : bouton pressé](https://makecode.microbit.org/reference/input/on-button-pressed) · [Crédits de l’image et de la leçon](/exercises/makecode/robotics/cutebot/)

1. Dans le tiroir **Entrée**, trouvez **lorsque le bouton A est pressé**. Cet événement attend l’appui sur un bouton.
2. Dans **Base**, trouvez **montrer l’icône** et placez-le dans l’événement. Il donne au micro:bit quelque chose à afficher.
3. Choisissez un sourire, puis testez-le dans le simulateur et sur votre micro:bit.

**Pour commencer plus doucement :** ajoutez seulement **montrer l’icône** à **au démarrage**, puis testez.  
**Pour aller plus loin :** ajoutez un événement pour le bouton B avec une autre icône et expliquez la différence entre les deux événements.

Les tiroirs colorés de MakeCode regroupent les blocs selon leur rôle. Avant de chercher, demandez à votre partenaire de montrer le tiroir et de dire à quoi sert le bloc.

### Vérification rapide

- Quel bloc attend une action d’une personne ?
- Quel bloc affiche une image ?
- Que se passe-t-il si **montrer l’icône** est placé hors de l’événement du bouton ?
