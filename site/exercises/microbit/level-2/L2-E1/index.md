---
template: exercise
title: Basic Programming with Micro:bit
level: 2
exercise: 1
category: microbit
tags: ['microbit']
description: Choose the sample project that most interests you and dig in!
---

Getting Started with MakeCode - MakeCode is a block-based visual programming environment for micro:bit.

🔗 [MakeCode Editor](https://makecode.microbit.org/)
🔗 [MakeCode Beginner Docs](https://makecode.microbit.org/docs)

### First Program: "Hello, World!"

Scroll a message on the micro:bit LED screen.

🔗 [Scroll Your Name – Project](https://makecode.microbit.org/projects/scroll-your-name)

### Other Beginner Projects

### 1. **Flashing Heart Animation** - Make a heart icon flash forever.

🔗 [Flashing Heart – MakeCode Project](https://makecode.microbit.org/projects/flashing-heart)

### 2. **Name Tag** - Display your name or nickname with the press of a button.

🔗 [Name Tag Project](https://makecode.microbit.org/projects/name-tag)

### 3. **Smiley Button** - Press a button to display a smiley face.

🔗 [Button Icons](https://makecode.microbit.org/projects/button-icons)

### 4. **Temperature Display** - Use the built-in temperature sensor to display the current temperature.

🔗 [Temperature Project](https://makecode.microbit.org/projects/thermometer)

## Skills You'll Learn

- Using inputs (buttons)
- Displaying output (LEDs)
- Loops and events
- Basic sensors (temp)

## Build together: a button name badge

Make the micro:bit show a greeting when you press A:

![MakeCode blocks: on start, show the text Hi](../../../makecode/robotics/cutebot/lesson-1/l1-2-example.png)

This picture shows **show string** inside **on start**. For this badge, place it inside the button event instead.

🔗 [MakeCode: Name Tag tutorial](https://makecode.microbit.org/projects/name-tag) · [Picture and lesson credits](/exercises/makecode/robotics/cutebot/)

1. Find **on button A pressed** in **Input**. It starts the program when A is pressed.
2. Find **show string** in **Basic** and place it inside the event. It scrolls text across the LEDs.
3. Test the greeting in the simulator, then change it to your name.

**Need a hand?** Build only the greeting first; ask a partner or teacher to help locate the two blocks.  
**Ready for more?** Add a **show icon** block after the text. Predict the order before testing.

**Why these blocks?** The button is an input (the thing that starts something); the scrolling text is an output (what the micro:bit shows). In MakeCode, start in the drawer named in each step and read the block labels.

### Quick check

- Which drawer contains the button event?
- What happens if you put **show string** in **on start** instead?
- What new behavior did your extra block add?
