---
template: exercise
title: Introduction to Micro:bit
level: 1
exercise: 1
category: microbit
tags: ['microbit']
description: Choose the sample project that most interests you and dig in!
---

### What is a micro:bit?

A small programmable computer designed to teach coding and electronics.

🔗 [What is the micro:bit – Official Intro](https://microbit.org/get-started/what-is-the-microbit/)

### Features

- 5x5 LED Grid
- Buttons A and B
- Light, temperature, and motion sensors
- Pins for external connections

### Setup Steps

🔗 [Video: Getting Started](https://youtu.be/7JNEF01WR4w)
🔗 [BBC micro:bit Guide](https://rpf.io/microbit-intro)

1. Connect your micro:bit to your computer
2. Go to [MakeCode for micro:bit](https://makecode.microbit.org/)
3. Click **New Project**
4. Start coding and run your program

## Mini mission: make a button badge

Build a tiny program that shows a smile when button A is pressed:

![MakeCode blocks: when button A is pressed, show a happy icon](../../../makecode/robotics/cutebot/lesson-1/l1-3-example.png)

🔗 [MakeCode: on button pressed](https://makecode.microbit.org/reference/input/on-button-pressed) · [Picture and lesson credits](/exercises/makecode/robotics/cutebot/)

1. In the **Input** drawer, find **on button A pressed**. This event waits for a button press.
2. In **Basic**, find **show icon** and snap it inside the event. It gives the micro:bit something visible to do.
3. Choose a smile icon, then test it in the simulator and on your micro:bit.

**If you want a smaller first step:** just add **show icon** to **on start** and test it.  
**If you finish early:** add a button B event with a different icon and explain how the two events differ.

The colored drawers in MakeCode group blocks by purpose. Ask your partner to point to the drawer before searching; say what the block is for before adding it.

### Quick check

- Which block waits for an action from a person?
- Which block makes a picture appear?
- What changes if you move **show icon** outside the button event?
