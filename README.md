# Slipstream Relay

A one-button timing game for the Cloud9 × JetBrains Event Mini Game category. One player flies while spectators watch the local top eight.

## Run offline

Use Node.js 20 or newer. Run `npm start` from this folder. Open http://127.0.0.1:4077/ and choose **Live board** to put the standings on another monitor. Use the same browser profile and origin for both tabs. The server binds only to loopback. No package installation, login, external requests or esports data are needed. For a hosted demo, deploy only the contents of `public/` as static files.

## Play

Press Space or tap Start flight, then tap the dial or press Space when the white glider crosses the green gate. Green earns 100 points and gold earns 200. Each consecutive hit adds 10 bonus points up to 100. A miss clears the streak and locks input for 430 ms. Every fourth hit reverses direction. Speed increases and the gate narrows over 45 seconds.

At the finish, compare the generated pilot ID with the board. A tie favors more perfect hits. Choose Fly again or wait 15 seconds for the welcome screen. Positive scores stay in localStorage for the current local day. A blocked storage policy limits results to the game tab. Scores are for friendly local competition, with no server-side anti-cheat.

## Verification and artwork

Run `npm test` for the simulation and ranking tests. For a booth check, turn off Wi-Fi, finish a round with at least one hit, check the second screen, let the welcome screen return and start again. Confirm 45 seconds, zero points and a new pilot.

The original glider and dial are Canvas paths. Run `sh art/render.sh` from the project root on macOS to regenerate the checked-in mountain scenery using IntelliJ IDEA Community Edition's Kotlin compiler and JetBrains Runtime. Set IDEA_HOME to the IDE Contents folder for other installation paths. The IntelliJ project includes the Booth inspection profile in .idea/inspectionProfiles.

MIT licensed. No external artwork, fonts or audio samples.
