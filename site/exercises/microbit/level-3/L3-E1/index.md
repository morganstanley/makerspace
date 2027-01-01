---
template: exercise
title: Advanced Programming
level: 3
exercise: 1
category: microbit
tags: ['microbit']
description: Choose the sample project that most interests you and dig in!
---

### Inputs and Outputs - Work with real-world inputs and outputs.

🔗 [Button Input + Icon Output](https://makecode.microbit.org/projects/button-icons)
🔗 [LED Animation – Flashing Heart](https://makecode.microbit.org/projects/flashing-heart)

---

### Loops - Use forever loops to repeat animations or actions.

🔗 [Forever Loop Examples](https://makecode.microbit.org/#editor)

---

### Conditions (If-Else Logic) - Respond to button presses or sensor values with conditions.

🔗 [Button Press If-Else Example](https://makecode.microbit.org/reference/input/on-button-pressed)

---

### More Advanced Projects

### 1. **Dice Simulator** - Shake the micro:bit to roll a digital dice.

🔗 [Dice Simulator – MakeCode Project](https://makecode.microbit.org/projects/virtual-dice)

### 2. **Thermometer** - Show icons for hot/cold depending on temperature.

🔗 [Temperature – MakeCode Project](https://makecode.microbit.org/reference/input/temperature)

### 3. **Step Counter** - Use accelerometer to track motion and count steps.

🔗 [Step Counter – MakeCode Project](https://makecode.microbit.org/projects/step-counter)

### 4. **Gesture-Based Control** - Detect gestures like tilt, shake, or face up/down.

🔗 [Tilt Alarm Example – MakeCode Project](https://makecode.microbit.org/projects/tilt-alarm)

---

### Tips for Exploring

- Try combining loops with conditions
- Test new blocks in the MakeCode playground
- Read values from `input.acceleration()`, `input.temperature()`, and more

## Guided mini-build: shake-to-roll dice

Build a simple dice that displays a number from 1 to 6 when you shake the micro:bit:

🔗 [MakeCode: Dice tutorial with block pictures and simulator](https://makecode.microbit.org/projects/dice)

1. In **Input**, find **on shake**. It starts the code when the micro:bit detects a shake.
2. In **Math**, find **pick random 0 to 10** and change the ends to **1** and **6**. Random chooses a different possible result.
3. In **Basic**, find **show number** and place the random-number block in its number slot.
4. Test with the simulator or shake the real micro:bit. If the result is ever outside 1–6, check the numbers in the Math block.

**Need a hand?** First make **on shake** show a fixed number. Then replace that number with **pick random**.  
**Ready for more?** Add a short shake animation before the final number, or keep score on paper and run a class dice tournament.

### Quick check

- Where is the shake event, and why is it an event?
- Why does the random block use 1 and 6?
- What does **show number** do with the value it receives?
