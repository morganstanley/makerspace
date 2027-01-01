---
template: exercise
title: Group Programming Challenge
level: 4
exercise: 1
category: microbit
tags: ['microbit']
description: Choose the sample project that most interests you and dig in!
---

### Objective

Apply your knowledge to build a creative project.

### Group Projects

Collaborate in small teams to build creative and functional micro:bit systems. Below are curated multi-micro:bit or sensor-rich group projects with official links.

---

#### 1. Digital Pet Game

Create a virtual pet that displays needs and emotions. Use buttons to feed/play and keep the pet happy.

🔗 [Digital Pet Project – MakeCode Project](https://makecode.microbit.org/projects/digital-pet)

**Skills Used:**

- Variables
- Button interactions
- LED icons and loops

---

#### 2. Reaction Timer (Multiplayer)

Compete to test reaction speeds! Use two micro:bits with radio to start and stop the timer.

🔗 [Reaction Time Game – MakeCode Project](https://makecode.microbit.org/projects/reaction-time)

**Skills Used:**

- Conditional logic
- Timing events
- Radio communication (multi-device)

---

#### 3. Motion-Triggered Alarm System

Create an anti-theft or locker alarm system that triggers when motion is detected.

🔗 [MakeCode Alarm Project](https://makecode.microbit.org/projects/alarm)

**Skills Used:**

- Accelerometer sensor
- Sound/LED feedback
- Conditional loops

---

#### 4. Message Broadcasting System (Walkie-Talkie Style)

Send text messages between micro:bits using radio. Display them on the LED grid like a mini pager.

🔗 [Radio Messaging (Text Chat) – MakeCode Project](https://learn.microblocks.fun/en/activities/mb-walkie-talkie-en/index.html)

**Skills Used:**

- `radio.sendString()`
- Event listeners
- LED text scrolling

---

#### 5. Rock-Paper-Scissors Game

Shake your micro:bit to play Rock, Paper, or Scissors and compete with friends!

🔗 [Rock Paper Scissors – MakeCode Project](https://makecode.microbit.org/projects/rock-paper-scissors)
🔗 [Microbit.org Guide](https://microbit.org/projects/make-it-code-it/rock-paper-scissors/)

**Skills Used:**

- Random numbers
- Shake gesture detection
- Icon display

### Guided build: make the micro:bit your opponent

Follow the [MakeCode Rock Paper Scissors tutorial](https://makecode.microbit.org/projects/rock-paper-scissors) together: it shows each block and includes a simulator. One person shakes the micro:bit; everyone else chooses rock, paper, or scissors. Play several rounds and keep score.

1. In **Input**, choose **on shake**. The shake is the event that starts a round.
2. In **Variables**, make a variable called `hand`. Inside **on shake**, set `hand` to **pick random 1 to 3** from **Math**. This remembers one choice for the whole round.
3. In **Logic**, add **if / else if / else** to check `hand`: 1 means rock, 2 means paper, and 3 means scissors.
4. In **Basic**, put **show string** or **show icon** inside each branch so the micro:bit reveals its choice.

Read each line aloud: “When shaken, remember a random number; if it is 1, show rock; otherwise check the next choice.” The **if** block makes a decision, and its branches each hold a different result.

**Need a hand?** Start with just **on shake** and one fixed result. Then add the random block; finally add the three choices.  
**Ready for more?** Add a start signal or a score tracker, or change the display so your symbols are easy for the whole room to recognize. Teams can compete in a short round-robin, but award a point for explaining the blocks as well as winning.

### Find the blocks

In the MakeCode editor, open the drawer named in each step: **Input** for the shake event, **Variables** to remember the choice, **Math** for random choice, **Logic** for decisions, and **Basic** for the display. Start with one block at a time and test after each change.

### Quick check

- Why do we need three random outcomes?
- Which block checks which outcome was chosen?
- What would happen if the display blocks were outside the decision branches?

### Group Collaboration Tips

- Assign roles: programmer, tester, documenter, presenter
- Plan using pseudocode or flowcharts
- Test each component before combining
- Present: show the final project and explain contributions
