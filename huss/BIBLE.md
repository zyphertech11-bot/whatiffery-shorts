# HUSS: series guide

One continuous, stupid, fast 3D cartoon about Kevin, whose whole house is turning on him. One episode a day. Every episode starts where the last one ended.

## What the owner asked for (17 Dec 2026)
- Stop the "What If" series. Only make HUSS.
- Post once a day.
- Funnier and more brain rot.
- **The story must be continuous and connected.** Episode 1 felt like separate characters each saying a line. Never do that again.
- Uncensored swearing is wanted. Instagram only, until the owner says otherwise.

- Later on 17 Dec: start with "In this town..." (the whole town does one insane thing, Kevin is doing something else), more blocky-game style, goofier, proper physics. **Nothing gets posted until the owner approves it.**

- Rejected town01 (everybody runs): did not like the story; voices and HUSS too low. **Voices must be HIGH.** They chose "pitch 1": it is set in cast.json and `HP` in audio.py. Kevin narrates; never use a deep narrator.
- town02 (the king is a toilet) is in review. Keep it clear of religion: no worship, prayer or god jokes.

## Why this series
Ep 1 got 1,340 views, 70 likes, 31 shares and 9 saves in its first day. The last five "what if" reels got roughly 150-215 views and almost no shares.

## Story rules (the important part)
1. **One goal per episode.** Kevin wants one simple, urgent thing (ep 2: he needs to pee). Say it in the first 3 seconds.
2. **Therefore / but, never "and then".** Every beat happens BECAUSE of the one before it. Test: remove any line; if the next line still makes sense, rewrite it.
3. **Characters talk to each other.** Each line answers, refuses or twists the line before it. No cutaway where someone says an unrelated joke and leaves.
4. **One thing on screen tracks the goal** from start to finish (ep 2: the bladder meter). It only gets worse until the climax.
5. **Every character who enters changes the problem**, and if possible comes back later in the episode.
6. **Climax = the worst version of what Kevin was avoiding.**
7. **Cliffhanger = the next episode's problem**, always a phone call: "Is your ___ running?" Then HUSS. The next episode opens on it.
8. **Remember the past.** At least one callback per episode to an earlier one.

## Comedy rules
- 35-45 s, about 95-120 spoken words, 20-27 short lines. Gaps 0.05-0.15 s; use a 0.3-0.45 s silent stare after the best lines.
- HUSS chant 2-3 times: whenever something starts running. Never a filler.
- A dumb visual joke in the background of every shot (signs, notes, newspapers, faces).
- Punch-in plus boom on the biggest word, at most 5 per episode.
- Swear like a stressed person, not in every line. No slurs, nothing sexual, no cruelty about real groups, no real people, no brands, no gore.

## Cast (voices in engine/cast.json; never change them)
- **Kevin**: yellow beanie with a W, red hoodie. Panicky, always at fault. Narrates ("So I...") and talks in scenes.
- **Fridge**: tired, dignified British dad. Hates being stared into. Has a son, **Baby Fridge**, who lives inside him.
- **Toilet**: deep voice, traumatised by Taco Tuesday. Union boss since ep 2. Carries a CANCUN suitcase.
- **Grandma**: sweet, unbothered, enjoys all of it. Rides the fridge.
- **Toaster**: tiny and furious. **Washer**: bitchy, knows what is in your pockets.
- **Duck**: corrupt cop. Turns up in places he should not be.
- **Bush**: bites. Joined the union.
- **House**: Kevin's cream house with the red roof. Windows are eyes. Awake since the end of ep 2.
- **Caller**: unknown voice that always asks if something is running. Who it is stays a mystery.

## Episode log
| Ep | Title | Goal | Ends on |
|---|---|---|---|
| 1 | Is Your Fridge Running? | Catch the fridge | Phone: "Is your toilet running?" The toilet knows what Kevin did |
| 2 | Is Your Toilet Running? | Pee before 100% | Kevin floods the street, then "Is your HOUSE running?" and his house stands up |

## Next episodes (a plan, improve it freely; keep the chain)
- **3, Is Your House Running?** Kevin only wants to sleep, but his bed is inside the running house (tracker: energy %). He gets in through the chimney, the house objects to being lived in, the stairs join in. He finally lies down... on the bed. Call: "Is your bed running?"
- **4, Is Your Bed Running?** The bed speeds down a highway with Kevin tucked in. The duck pulls them over. Everyone he has wronged testifies in duck court. Call: "Is your car running?"
- **5, Is Your Car Running?** The car refuses to let him run away, and drives him to the union's trial. Call: "Is your nose running?"
- **6, Is Your Nose Running?** His own nose leaves his face. Call comes from his own number.
- **7, Are YOU Running?** Kevin is the one being chased. First real clue about the caller.

## How to build an episode
Everything is in `engine/`. Copy the newest episode folder as a template; `episodes/ep02` uses every feature.
1. `cd huss/engine && npm i` (three.js 0.170.0). `pip install --break-system-packages kokoro-onnx soundfile scipy opencv-python-headless`. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/.
2. `episodes/epNN/script.json`: lines (`who`, `text` on screen, optional `say` for the voice, `gap` after it), `huss` lines (`n` hits of 0.21 s, `crowd`), `sfx`, `music_off`. Write swear words normally. Put CAPS only in `text`, not in `say`.
3. `python3 engine/audio.py episodes/epNN <kokoro.onnx> <voices.bin>` makes `build/mix.wav` and `build/timing.json`.
4. `episodes/epNN/shots.js`: one function per line id. `world.js` has the characters, `street()`, `room()`, dust, signs, the meter and captions. New characters: extend `Char` and add a voice to cast.json.
5. `node engine/render.mjs episodes/epNN still <dir> 0,1.5,3,...` then `python3 engine/sheet.py <dir> sheet.png 9`. LOOK at it. Check every line once and every cut.
6. `nohup node engine/render.mjs episodes/epNN full episodes/epNN/build/v.mp4 &` takes about 9 minutes, so run it in the background. Mux with `ffmpeg -i v.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest`.

Framing: faces between y=350 and y=1250, captions at y=1400 (set `TM.capY` when they would cover a sign or a face), meter at y=205. Camera fov 38: distance 6-8 is a close-up, 10-12 full body, 14-17 a group.

Blocky-town tools (world.js, see episodes/town01): `Blocky` avatars, `townies(n)`, `bigTown()`, name tags (`st.tag`), the town counter (`st.board`), and `Sim`, a Rapier physics world with ragdolls that is simulated once and played back. `npm i` in engine/ also installs Rapier. Re-render only some frames: `render.mjs <ep> full out.mp4 228-262`.
