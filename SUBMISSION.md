# Slipstream Relay • Category 3 • Event Mini Game

## Project story

At a busy booth, the next player should be able to learn by watching the current one. A glider circles a dial and the crowd can see whether the player timed the pass. The gold center offers a reason to take a risk even when a safe pass is available.

The first challenge was making a circular target behave consistently at the top of the dial. The game measures the shortest angular distance across the zero-degree boundary. It integrates speed over elapsed time, so a slower screen does not give a player a slower course. Direction reversals test how quickly players can adjust after a streak.

The second challenge was running a competition without event Wi-Fi. A local Node.js server serves every asset. Two tabs share the daily standings through browser storage events. Automatic pilot IDs skip name entry, and the score screen clears after 15 seconds. The spectator display is designed for a second monitor on the same machine.

## Tools

IntelliJ IDEA Community Edition 2025.2.1 ran command-line inspections on the web project. Its bundled Kotlin compiler built the deterministic terrain generator and JetBrains Runtime rendered the mountain SVG. OpenAI Codex assisted with implementation, testing and documentation. No Junie or JetBrains Air was used.

## Suggested 85-second demo

- 0–10 seconds — Show the player screen and Live board together. Explain the booth queue and the one-button control.
- 10–55 seconds — Play a full round. Show a gold pass, a missed gate and a direction reversal. Point out the faster final seconds.
- 55–70 seconds — Match the pilot ID to the second monitor. Let the automatic reset happen on camera.
- 70–85 seconds — Start another round, then show the Kotlin scenery generator and the IntelliJ project inspection profile.
