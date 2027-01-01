---
template: exercise
title: Défi de programmation en groupe
level: 4
exercise: 1
category: microbit
tags: ['microbit']
description: Choisissez le projet d’exemple qui vous intéresse le plus et plongez dedans !
---

### Objectif

Appliquez vos connaissances pour construire un projet créatif.

### Projets de groupe

Collaborez en petites équipes pour construire des systèmes micro:bit créatifs et fonctionnels. Voici des projets de groupe sélectionnés, riches en capteurs ou utilisant plusieurs micro:bit, avec des liens officiels.

---

#### 1. Jeu de petit animal virtuel

Créez un animal virtuel qui affiche ses besoins et ses émotions. Utilisez les boutons pour le nourrir et jouer avec lui afin de le garder heureux.

🔗 [Projet petit animal virtuel – projet MakeCode](https://makecode.microbit.org/projects/digital-pet)

**Compétences utilisées :**

- Variables
- Interactions avec les boutons
- Icônes LED et boucles

---

#### 2. Timer de réaction (multijoueur)

Affrontez vos camarades pour tester votre rapidité de réaction ! Utilisez deux micro:bits avec la radio pour démarrer et arrêter le minuteur.

🔗 [Jeu de temps de réaction – projet MakeCode](https://makecode.microbit.org/projects/reaction-time)

**Compétences utilisées :**

- Logique conditionnelle
- Événements de temps
- Communication radio (multi-appareils)

---

#### 3. Système d’alarme déclenché par le mouvement

Créez un système d’alarme anti-vol ou de casier qui se déclenche quand un mouvement est détecté.

🔗 [Projet d’alarme MakeCode](https://makecode.microbit.org/projects/alarm)

**Compétences utilisées :**

- Capteur d’accéléromètre
- Retour audio/LED
- Boucles conditionnelles

---

#### 4. Système de diffusion de messages (style talkie-walkie)

Envoyez des messages texte entre micro:bits via la radio. Affichez-les sur la grille LED comme un mini pager.

🔗 [Messagerie radio (chat texte) – projet MakeCode](https://learn.microblocks.fun/en/activities/mb-walkie-talkie-en/index.html)

**Compétences utilisées :**

- `radio.sendString()`
- Écouteurs d’événements
- Défilement de texte LED

---

#### 5. Jeu pierre-feuille-ciseaux

Secouez votre micro:bit pour jouer à pierre, feuille ou ciseaux et défier vos amis !

🔗 [Pierre-feuille-ciseaux – projet MakeCode](https://makecode.microbit.org/projects/rock-paper-scissors)
🔗 [Guide Microbit.org](https://microbit.org/projects/make-it-code-it/rock-paper-scissors/)

**Compétences utilisées :**

- Nombres aléatoires
- Détection des gestes de secouement
- Affichage d’icônes

### Mini-projet guidé : le micro:bit devient votre adversaire

Suivez ensemble le [tutoriel MakeCode pierre-feuille-ciseaux](https://makecode.microbit.org/projects/rock-paper-scissors) : il montre chaque bloc et comprend un simulateur. Une personne secoue le micro:bit; les autres choisissent pierre, feuille ou ciseaux. Jouez plusieurs manches et notez les points.

1. Dans **Entrée**, choisissez **lors d’une secousse**. La secousse est l’événement qui démarre une manche.
2. Dans **Variables**, créez une variable `hand`. Dans **lors d’une secousse**, définissez `hand` à **choisir au hasard de 1 à 3** dans **Maths**. Elle retient un seul choix pour toute la manche.
3. Dans **Logique**, ajoutez **si / sinon si / sinon** pour vérifier `hand` : 1 représente pierre, 2 feuille et 3 ciseaux.
4. Dans **Base**, placez **montrer la chaîne** ou **montrer l’icône** dans chaque branche afin que le micro:bit révèle son choix.

Lisez le programme à voix haute : « Lorsqu’il est secoué, retenir un nombre au hasard; s’il vaut 1, montrer pierre; sinon, vérifier le choix suivant. » Le bloc **si** prend une décision et chaque branche contient un résultat différent.

**Besoin d’aide ?** Commencez seulement par **lors d’une secousse** et un résultat fixe. Ajoutez ensuite le bloc aléatoire, puis les trois choix.  
**Prêt pour la suite ?** Ajoutez un signal de départ ou un tableau de pointage, ou modifiez l’affichage pour que toute la classe reconnaisse les symboles. Organisez un tournoi amical et donnez aussi un point pour l’explication des blocs.

### Trouver les blocs

Dans MakeCode, ouvrez le tiroir indiqué à chaque étape : **Entrée** pour la secousse, **Variables** pour retenir le choix, **Maths** pour le choix aléatoire, **Logique** pour les décisions et **Base** pour l’affichage. Ajoutez un bloc à la fois et testez après chaque changement.

### Vérification rapide

- Pourquoi faut-il trois résultats aléatoires ?
- Quel bloc vérifie le résultat choisi ?
- Que se passerait-il si les blocs d’affichage étaient placés hors des branches de décision ?

### Conseils de collaboration en groupe

- Assignez des rôles : programmeur, testeur, documentaliste, présentateur
- Planifiez en utilisant un pseudo-code ou des organigrammes
- Testez chaque composant avant de tout réunir
- Présentation : montrez le projet final et expliquez vos contributions
