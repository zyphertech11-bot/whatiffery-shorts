# HUSS: series guide

Fast, stupid, sweary blocky 3D cartoons about Kevin. **The format the owner loves (episodes/town02, "I love it post it", 17 Dec 2026): "In this town, [the whole town does one insane thing]. And I [really need to do the opposite]."** town02 is the gold standard: match its voices, look, speed, joke density and physics.

## What the owner asked for (17 Dec 2026)
- No more "What If" videos. Only HUSS. Instagram only.
- **Two posts a day** in the best US/UK viewing windows.
- Every video opens with "In this town, ...", then tells one whole connected story. The town does one thing, Kevin is doing something else.
- Funny, brain rot, goofy, sweary, blocky-game look, proper physics.
- **High voices.** Already set in cast.json and `HP` in audio.py ("pitch 1"). Kevin narrates. Never a deep narrator.
- Rejected: episode 1's disconnected one-liners, and town01 (everybody runs), whose story they did not like: it was the same question asked over and over.
- Keep it clear of religion: no worship, prayer or god jokes. No slurs, nothing sexual, no real people, no brands, no gore.

## Why town02 works
- The premise is clear, visual and insane in the first second.
- Kevin has one urgent, embarrassing need that clashes with it.
- Every line is a new joke AND causes the next beat. No beat repeats.
- The twist flips the conflict (the king is thrilled). Then it escalates into a physics disaster.
- The ending restarts the premise, so the video loops.
- 34 seconds, 24 short lines, HUSS used as the town's chant with a reason to exist.

## Story rules (the important part)
1. **One goal per episode.** Kevin wants one simple, urgent thing (ep 2: he needs to pee). Say it in the first 3 seconds.
2. **Therefore / but, never "and then".** Every beat happens BECAUSE of the one before it. Test: remove any line; if the next line still makes sense, rewrite it.
3. **Characters talk to each other.** Each line answers, refuses or twists the line before it. No cutaway where someone says an unrelated joke and leaves.
4. **One thing on screen tracks the goal** from start to finish (ep 2: the bladder meter). It only gets worse until the climax.
5. **Every character who enters changes the problem**, and if possible comes back later in the episode.
6. **Climax = the worst version of what Kevin was avoiding.**
7. **The last beat restarts the first line**, so it loops. No cliffhanger needed; each video stands alone.
8. **Remember the past.** At least one callback per episode to an earlier one.

## Comedy rules
- 30-42 s, about 90-115 spoken words, 20-26 short lines. Gaps 0.05-0.15 s; use a 0.3-0.45 s silent stare after the best lines.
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
- **Mountain** (town03): 36 units tall, in bed with a nightcap and a quilt, tiny high posh voice. Has not slept in 900 years, pretends to. `new W.Mountain()`, placed at z=-40.
- **Phone** (town04): Kevin's phone, dramatic, always dying. `new W.Phone()`, `setScreen('ok'|'two'|'msg'|'call'|'dead')`. Cracked since town04.
- **Caller**: unknown voice that always asks if something is running. Who it is stays a mystery.

## Episode log
| Ep | Title | Goal | Ends on |
|---|---|---|---|
| 1 | Is Your Fridge Running? | Catch the fridge | Phone: "Is your toilet running?" The toilet knows what Kevin did |
| 2 | Is Your Toilet Running? | Pee before 100% | Kevin floods the street, then "Is your HOUSE running?" and his house stands up |

## Older episodic plan (not in use: the owner prefers the "In this town" format)
- **3, Is Your House Running?** Kevin only wants to sleep, but his bed is inside the running house (tracker: energy %). He gets in through the chimney, the house objects to being lived in, the stairs join in. He finally lies down... on the bed. Call: "Is your bed running?"
- **4, Is Your Bed Running?** The bed speeds down a highway with Kevin tucked in. The duck pulls them over. Everyone he has wronged testifies in duck court. Call: "Is your car running?"
- **5, Is Your Car Running?** The car refuses to let him run away, and drives him to the union's trial. Call: "Is your nose running?"
- **6, Is Your Nose Running?** His own nose leaves his face. Call comes from his own number.
- **7, Are YOU Running?** Kevin is the one being chased. First real clue about the caller.

## "In this town" log
| Folder | Premise | Status |
|---|---|---|
| town01 | Everybody runs, nobody knows why | Rejected, never post |
| town02 | The king is a toilet, Kevin has to go | Posted 17 Dec, owner loves it |

| town03 | Everybody whispers because the mountain is asleep, Kevin has the hiccups | Posted 17 Dec |
| town04 | One phone charger for the whole town, Kevin is on 1% | Posted 18 Dec, 8:35 am NY (owner asked to post it early) |
| town05 | You must say goodbye to everyone before you leave, Kevin's house is on fire | Posted 18 Dec, 1:24 pm NY (made in the same run) |
| town06 | Nobody is allowed to lie, Kevin's barber asks if he likes his haircut | Posted 19 Dec, 12:54 pm NY |
| town07 | Whatever anyone says to you, you must say "you too"; Kevin takes Grandma to dinner with $11 | Posted 19 Dec, 6:53 pm NY |
| town08 | You must hold the door for anyone you can see; Kevin's bus leaves in 30 s and Grandma is 2 miles away | Posted 20 Dec, 12:54 pm NY |
| town09 | Say "we should hang out sometime" and you legally have to; Kevin says it to everyone to end conversations and just wants his pizza | Posted 20 Dec, 6:53 pm NY |
| town10 | Wave back at someone who wasn't waving at you and you have to move in with them; Kevin is homeless since town09 and WANTS to | Posted 21 Dec, 12:53 pm NY |
| town11 | Say "I'm five minutes away" and you must arrive in EXACTLY five minutes (early is also illegal) or the duck tows your house; Kevin says it to Grandma from the bath | Posted 21 Dec, 6:54 pm NY |
| town12 | Walk into a room and forget why, and you have to live there forever; Grandma's flambe set Kevin's pile on fire and he needs the extinguisher from Linda's kitchen | Posted 22 Dec, 12:53 pm NY |
| town13 | Don't answer a text in three seconds and your phone explodes; Kevin's first job interview, with the Fridge, who bans phones | Posted 22 Dec, 6:54 pm NY |
| town14 | Don't laugh at a joke within two seconds and the floor eats you; Kevin asks his new boss for a raise because he lives in a fire | Posted 23 Dec, 12:54 pm NY |
| town15 | Nobody takes the last slice (one has sat on the town table since 1987); Kevin has not eaten in three days because he lives in a hole | Posted 23 Dec, 6:53 pm NY |
| town16 | The town photo is retaken until everybody's eyes are open (take 41,228); camera flashes make Kevin sneeze, and you can't sneeze with your eyes open | Posted 24 Dec, 12:54 pm NY (media 18517410754097604) |
| town17 | Every argument is settled with rock paper scissors, even in court (rock wins = a rock falls on the loser); the whole town sues Kevin for the sneeze and he only knows rock | Posted 24 Dec, 6:53 pm NY (media 18116606117618503) |
| town18 | Whatever face you make when you open a present, you're stuck with for a year (a padlock clamps on); Grandma knitted Kevin a sweater of her own face | Posted 25 Dec (Christmas Day), 12:54 pm NY (media 18135346936693949) |
| town19 | Nobody is allowed to hang up first: whoever does gets HUNG UP (a spring pad fires them onto the washing line over the street, pegged by the hood); Kevin has been on the phone with Grandma for nine days, she is standing right next to him, and he is on 3% | Posted 25 Dec (Christmas Day), 6:53 pm NY (media 17891022591587471) |
| town20 | Every time you hit snooze, your alarm clock doubles in size; Kevin finally falls asleep after the nine-day call and set fourteen alarms, five minutes apart | Posted 26 Dec, 12:54 pm NY (media 18221734282362898) |
| town21 | You have to wait thirty minutes after eating before you go in the water (the water spits you out); Grandma's barbecue sets Kevin's pants on fire, and every bite she feeds him resets his thirty minutes | Posted 26 Dec, 6:54 pm NY (media 18025810787952066) |
| town22 | If you push a door that says PULL, the door pushes back; Grandma is coming with another sweater of her face, Kevin hides in the shoe shop (where the whole town is already hiding) | Posted 27 Dec, 12:53 pm NY (media 18108912512641457) |
| town23 | You only get two "whats"; the third time you have to say yes. Baby Fridge got a drum kit for Christmas and has drummed for 60 hours; Kevin uses the rule to make him stop, then he is the deaf one | Posted 27 Dec, 6:53 pm NY (media 17890622394510977) |
| town24 | The more times you press a button, the faster it works; Kevin is freezing and the soup van across the road closes in one minute, but everybody mashes the crossing button so WALK lasts a millisecond. Grandma: "You are my little button!" | Posted 28 Dec, 12:54 pm NY (media 18105256682436198) |

### What town03 did (do not repeat)
- Structure: hiccup > cure by scaring > grandma's "I've seen your search history" > he screams > twist: the whispering is what kept the mountain awake > the mountain catches the hiccups > the same line scares him into pretending to be asleep > loop.
- Jokes used: shushing louder than the noise, "The rent is incredible", the rubbish "Boo", the echo that gets an answer, search history on a phone (Kevin's was "can you poop on a king").
- HUSS works as the town's "hush".

### What town04 did (do not repeat)
- Structure: endless queue > "We need to talk" text turns the whole town to his side > they smash through the queue > it only charges at THE angle > human tower > the call vibrates > collapse, fridge lands on the phone > Grandma's charger was stolen > the town hides it badly > she texts everyone, so everyone needs the charger > loop.
- The label PROPERTY OF GRANDMA is on the charger from frame 1. Plant the twist in plain sight again, with something new.
- Jokes used: "Take a number" 9,000,001, "We're on six", "She went to voicemail", "That's so weird".

### What town05 did (do not repeat)
- Structure: goodbye line > house texts "i'm on fire lol" > Grandma: leave without a goodbye and you're dead to me > "forty" / "forty-one" (Baby Fridge: "Hiya!") > speed goodbyes fling the line (physics) > "then I should get going too" turns 40 goodbyes into 1,681 > group hug pops Kevin out like a cork (physics) > lands where his house was: gone > the house went to the party > now the HOUSE can't leave without a goodbye > loop.
- HUSS is the sound of one goodbye hug.
- Jokes used: the guy with the beard who has been leaving since Tuesday, the house texting "lol", "Forty-one" + Baby Fridge, everyone leaving at once when one person leaves (the relatable line), marshmallows on the burning house.
- The house speaks only through texts on Kevin's phone, because its voice in cast.json is low. Keep it that way.

### What town06 did (do not repeat)
- Structure: "I'm fine" guy launched by the LIAR LAUNCHER > barber: "Be honest" > "It's... definitely a haircut" (TRUE) > "I LOVE... that you tried" (LIE-O-METER spikes and drops) > "I didn't try. I sneezed" > "Twice. Check your eyebrows" (they fly off) > "You look like a thumb" / "A sad little thumb" > "Fine, I fucking love it!" > the chair fires him through the roof (physics) > he lands on the whole town, everyone's hair flies off (physics) > now everybody has his haircut > "How do WE look?" > "You all look... GREAT!" > launched > loop.
- HUSS is the sound of the lie alarm.
- New character: **Barber** (white coat, huge moustache, voice am_puck at pitch 1.5 in cast.json). New prop: the LIAR LAUNCHER spring pad and the LIE ALARM tower. Kevin's haircut since town06: bald with one tall tuft, no eyebrows.
- Relatable line: lying to the barber when he shows you the mirror.

### What town07 did (do not repeat)
- Structure: duck arrests a guy, guy says "you too", duck is in cuffs (frame 1) > Kevin takes Grandma to LE FANCY with $11 > waiter: "Enjoy your meal" / "You too" > the waiter sits down and orders lobster > "You WORK here!" / "You too" > Kevin is HIRED (bow tie, towel) > Grandma orders thirty lobsters > "Grandma, I'm fucking broke!" / "Oh, you too, sweetie" (a moth flies out of her purse) > thirty plates stacked on Kevin (HUSS) > duck: "Your shoelace!" / "You too!" > he looks down, the tower falls (physics, lobsters land on heads) > "You're under arrest" / "You too" / duck holds up his cuffs: "I KNOW" > Kevin turns it round: "Chef! Your dinner is free!" / "...You too" (bill $0) > Grandma tells the street, the whole town smashes through the wall (physics) > "The restaurant lasted four seconds" > chef: "You owe me a whole restaurant!" / "...You too" > loop.
- HUSS is the kitchen's "order up" call (sign: ORDER UP = HUSS!).
- Counter: THE BILL vs KEVIN HAS $11; the bill ends as "1 RESTAURANT".
- New character: **Waiter** (black jacket, bow tie, slicked hair, towel on arm; voice bm_daniel at pitch 1.45 in cast.json). The Toaster is now also the town's chef (white chef's hat). New set: LE FANCY restaurant (wall panels that can be knocked down, kitchen pass, chandelier, King Flush IV portrait). New props: plated lobsters, `lob()` in town07/shots.js, handcuffs on the duck (`cuffs()`).
- Relatable line: saying "you too" when the waiter says "enjoy your meal". Caption asks people to tag the friend who does it.
- Kevin still has no eyebrows (town06 sneeze). The duck's newspaper: LOCAL DUCK ARRESTS SELF.

### What town08 did (do not repeat)
- Structure: a man holds a door for a snail (frame 1) > Kevin's bus leaves in 30 s > Grandma, 2 miles down the road: "Wait! Hold the door, sweetie!" > "you're in a different time zone" > she does "the little jog" (moves one inch, the town chants HUSS) > "that's a fucking vibration" > the duck drives the bus: "The bus is leaving" > Kevin rips his own front door off (bricks fall, physics) and runs it to her through a row of held doors > Grandma: "After you, sweetie" / "I'm holding it for YOU" / "Then we'll be here forever. Lovely." > twist: the duck can see Kevin holding a door, so HE has to hold the bus door (bus PAUSED) > aerial: the whole town is stuck holding doors (fridge holds his own door for Baby Fridge, toilet holds his lid) > "Everybody! Close your eyes!" > the duck closes his too and drives off blind through every door (physics: frames and townies fly) > Kevin ends flattened on the windscreen: "Technically... I caught the bus." > Grandma: "Hold the bus, sweetie!" > loop.
- HUSS is the town's chant for anyone doing the little jog, then for the running bus.
- Counter: BUS LEAVES IN (fast countdown, PAUSED, LEAVING, CAUGHT) vs GRANDMA IS 2.1 MILES (2.09 after the jog, 0 FT), then DOORS HELD 2,417, WHO CAN SEE: NOBODY, KEVIN IS: FLAT.
- New set and props: Kevin's house front with a working door (`hDoor`) and loose bricks over it; a city bus (`bus` in town08/shots.js: glass windows, folding door, steering wheel, destination sign TO: WHERE LE FANCY WAS, ad KING FLUSH IV SAYS: HOLD IT.); free-standing door frames (`panel()`, `frame1`). Physics trick: bodies start with gravity scale 0 and switch on when the kinematic bus reaches them, so ragdolls stay standing until they are hit.
- Relatable line: doing the little jog when someone holds the door for you from too far away. Caption asks people to tag the friend who does it.
- The duck is now also the bus driver. Grandma's "hold" is hard for the offline speech check to hear, but it is clear with captions.

### What town09 did (do not repeat)
- Structure: two strangers forced to hang out on a bench ("SO... YOU LIKE AIR?" / "I DO.", the duck with a hangout timer, frame 1) > flashback: Kevin escapes TaxEvader9's story with "we should hang out sometime" > Kevin at his door with a hot pizza > Linda: "You said we should hang out sometime!" / "That was in an elevator! For ONE floor!" / "Well... it's sometime." > reveal: a queue down the whole street, everyone tagged with where he said it (AT THE DENTIST, WRONG NUMBER, THROUGH A WALL...) > Grandma: "Your first words were 'we should hang out sometime'" > "I was ONE! I didn't fucking mean it!" > duck: "Nobody means it, Kevin. That's why it's the law." > twist: Kevin says it back to Linda, "Oh no. Then we're even." > he sprints down the queue cancelling everyone ("Sometime! Sometime!") > on autopilot he says it to the last thing in the line: the Mountain's quilt > the Mountain (town03 callback): "Nobody's invited me anywhere in nine hundred years." > "Oh, shit." > it picks Kevin up and hops to his house (physics: the whole queue thrown in the air at each landing) > "Budge up." > sits on the house (physics: the house is built from blocks and bursts) > "Lovely. We should do this again sometime." > duck stamps it: BINDING > loop.
- HUSS is the duck's official hangout stamp (sign: OFFICIAL HANGOUT STAMP = HUSS!).
- Counter: HANGOUTS OWED (0, 347, counting down to 0, 1 MOUNTAIN, FOREVER) vs PIZZA (HOT, WARM, COLD, FLAT).
- New character: **Linda** speaks for the first time (the townie Linda, voice af_sarah at pitch 1.38 in cast.json). New props: Kevin's house rebuilt from studded wall blocks that can be simulated (`piece()` in town09/shots.js), a pizza box, the duck's rubber stamp and clipboard, a park bench. The Mountain now gets out of bed, hops and carries Kevin on its fist (`mAt()`, `mPose()` in town09/shots.js). Kevin's house is gone since town09.
- Relatable line: saying "we should hang out sometime" just to end a conversation. Caption asks people to tag the friend they've said it to 9 times.
- The offline speech check could not hear the Mountain's "I'll come right over" (fine with captions); everything else came through.

### What town10 did (do not repeat)
- Structure: Greg waves back at TaxEvader9 (who was waving at Linda) and all his furniture, then Greg, flies across the street into TaxEvader9's shop (frame 1, physics) > Kevin: great news for me, a mountain sat on my house (town09 callback) > "So today I'm waving back at EVERYBODY" > Linda: "Hiii, Greg!" (Greg is behind Kevin) > Kevin waves back: "Hi Linda! I'll get my stuff!" (picks up his sleeping bag) > Linda turns the wave into a stretch: "I'm... stretching." (STRETCHING (LIE)) > duck with a megaphone: "Kevin is waving. Hands in pockets!" (the whole street pockets its hands) > Kevin: "Nobody can resist... the WAVE." > Grandma: "Oh no. I love the wave." > a stadium wave runs down the whole street (ROOMMATES counts up to 2,417) > duck: "Everybody waved back... at YOU." > "Yes! So who am I moving in with?" > twist: "Nobody. They ALL move in with YOU." > "I live in a fucking sleeping bag!" (punch-in on the bag: HIS HOUSE) > the whole town and its furniture fly onto Kevin's spot (physics: 32 pieces of furniture and 13 ragdolls) > Toilet on top: "I call the bathroom." > Kevin: "I wanted ONE roommate." > Grandma waves at the duck: "Night night, Officer!" > Kevin waves back by reflex: "Night night! ...Oh, shit." (ILLEGAL WAVE) > loop.
- HUSS is the town's moving-day chant (sign: MOVING DAY = HUSS!) and the stadium wave.
- Counter: ROOMMATES (0, 1?, 0, counts to 2,417) vs KEVIN LIVES IN (A BAG, UNDER A PILE, WITH GRANDMA).
- New props: `furn(kind)` in town10/shots.js (bed, couch, TV, box of STUFF, wardrobe, bathtub, armchair, fridge, table), Kevin's sleeping bag, the duck's megaphone, rubble of Kevin's house. Linda's stretch pose. The line-up of townies down both pavements with a travelling stadium wave (`waveU`).
- Physics lessons: bodies waiting to be thrown must be parked apart (e.g. y=-100, one every 12 units) and teleported to the launch point at launch, or overlapping colliders explode. A standing ragdoll with gravity 0 still blocks flying objects. For close-ups of a pile, `occl()` hides anything between the camera and the speaker. Add objects to the scene AFTER they are created (the scene-add loop must come after the physics setup).
- Relatable line: waving back at someone who was waving at the person behind you, and turning it into a stretch. Caption asks: commit to the wave or pretend you were stretching?
- Kevin now lives under a pile of the whole town's furniture, with the Toilet, Grandma and 2,417 roommates.

### What town11 did (do not repeat)
- Structure: the duck's tow truck drags BigSteve42's house down the street while he chases it in a towel, his furniture falling out of the front door (frame 1, physics) > Kevin texts Grandma "five minutes away" > reveal: he's in the bath, on top of the pile (town10 callback) > Toilet: "In MY bathroom. Out." > "She lives on the other side of fucking town!" > Toilet: "Then take the bath." and kicks it > the bath sleds down the whole street backwards, townies and bins flying (physics, HUSS) > crash at Grandma's step, Kevin flattened on her door > duck: "Early." (2:13 early) > "Exactly means exactly. Knock early and I tow your pile." > "So I just stand out here for two minutes like a weirdo?" / "Like everybody." (reveal: the whole street sitting in parked cars so they're not early) > "Three, two, one... Right on time!" > nobody answers > Grandma's text: "5 min away sweetie!! xx", sent 2 hours ago > duck: "Sent two hours ago." > "Shit! That's her HOUSE!" / "Was." > the crane drags Grandma's house away, her stuff pours out the door, Kevin is left holding the front door (physics, HUSS) > Grandma arrives in her own pink bath: "Sorry, sweetie! I was in the bath!" > "Your house is gone." > "Then dinner's at your place." > she texts everyone "five minutes away" > loop.
- HUSS is the tow-away chant (sign: LATE? = HUSS! (TOWED)) and the town cheering the bath sled.
- Counter: KEVIN'S ETA (5:00 counting down, 2:13 EARLY, 0:03-0:01 on the knocks, 0:00 green) then GRANDMA'S ETA (2 HRS LATE, HERE) then EVERYONE'S ETA 5:00, vs KEVIN IS (TEXTING, IN THE BATH, IN A BATH, EARLY, WAITING, ON TIME, HAS A DOOR).
- New props: `tub(color)` bathtubs with a seat group (characters sit in them, `inTub`), the duck's TOW TRUCK with a crane (`truck()`, `crane()`), houses on a tilting rig (`rig()`, pivot at the back-bottom edge so the front lifts when towed), a detachable front door, convertible cars with townies waiting inside, a rubber duck on Kevin's beanie (from the bath), Grandma's pink shower cap, the duck's remote. A 2D phone screen overlay (`phoneUI`) and fixed-size labels (`lab`) that stay readable at any distance (st.tag gets tiny far away).
- Grandma's house is gone since town11 (towed); Kevin still lives under the pile, and now dinner is at his place.
- Relatable lines: texting "five minutes away" from the bath/bed, and sitting outside in the car so you're not early. The caption asks which one you are.
- Engine lessons: the portrait frame is narrow (at distance 13 only about 5.4 units are visible across), so two-shots need the characters staggered in depth. A camera inside a shop (|x| > 11) shows grey. The engine put a1's caption words in the wrong places; `fixwords.py` in town11 rewrites word times from a pocketsphinx alignment after audio.py.

### What town12 did (do not repeat)
- Structure: the duck stamps LIVES HERE NOW on BigSteve42's forehead; the last thing left on his towed lot is his closet, and a shelf of towels falls on him (frame 1, physics) > Grandma is cooking at Kevin's pile (town11 callback): "It's flambé, sweetie!" (the whole pile is on fire) > Kevin runs to Linda's chanting "fire extinguisher, fire extinguisher" > Linda: "Steve lives in his closet now!" / "Ha! What a total idiot." (he walks into her kitchen backwards, laughing) > "...Why did I come in here?" with the extinguisher on the wall right behind his head (label: BEHIND YOU) > the duck rises out of the sink: "You tell me." > "It started with F!" / "A fork? A fridge? A fish?" / "...Fuck?" / "That's not a reason. That's a mood." > stamp (HUSS) > "Did ANYONE in here remember why they came in?" (every cupboard bursts open: people living in the pantries, the fridge, the oven, under the sink, the upper cabinets) > duck reads his clipboard: "Fire extinguisher. Fire extinguisher. Fire extinguisher. All of them." > "I remember!" / "So does everybody." > everyone dives at it (HUSS), it goes off like a rocket, pinballs round the kitchen and blows the front wall out with everybody in it (physics) > on the road: "We're free!" > "...Wait. Why did we come outside?" (the burning pile right behind him) > duck: "Welcome home." > loop.
- HUSS is the duck's LIVES HERE NOW stamp, then the charge at the extinguisher.
- Counter: PILE ON FIRE (12% climbing to 100%) vs KEVIN CAME FOR (EXTINGUISHER eroding letter by letter while Linda talks: EXTINGUI..., EXTIN..., F..., ???, F???, FUCK?), then KEVIN LIVES IN: THE KITCHEN, EXTINGUISHER! (green), FREE!, ???, KEVIN LIVES IN: THE STREET.
- New sets and props: Linda's house whose front wall is 53 loose blocks (`blocks` in town12/shots.js) that is also the kitchen's back wall, so it can be blown out; the kitchen (counter and sink, upper cabinets, oven with drop door, fridge, two pantries, all with opening doors); small residents in cupboards (Blocky at scale .42-.5); the fire extinguisher prop that becomes a kinematic rocket on a CatmullRom path with a foam trail; fire (`fire()`, flickering emissive cones) and a smoke column (`smoke()`); Grandma's stove and flaming pan; Steve's lone closet; the LIVES HERE stamp mark (Kevin wears it on his hoodie from now on).
- Relatable line: walking into a room and forgetting why, and the "say it over and over so you don't forget" chant that one bit of gossip wipes out.
- Kevin now lives in the street, with a LIVES HERE stamp on his hoodie. His pile is still on fire. Steve lives in his closet.
- Engine lessons: (1) audio.py bunches caption word times on long lines; `fixwords.py` in town12 holds a pocketsphinx alignment of every line (run it after audio.py). (2) To blow ragdolls out through a wall, lift them above whatever they are lying on and pin z in front of the counter in the same step as the blast velocity, or they stay snagged inside. (3) A camera placed inside a closed set can end up staring into a prop: keep exterior cameras on the road side of the facade. (4) Scene-add loop after ALL props, including particles made late in build().

### What town13 did (do not repeat)
- Structure: Greg2 reads "quick question" from his boss, hesitates, his phone explodes and throws him onto a car while the duck times it (frame 1, physics) > Kevin runs in from his burning pile: "So I need a job. My house burned down." > Fridge, at a desk in the street: "No phones in my interview." > "Sir, I don't even OWN a phone." BZZZT > "Then why is your hoodie buzzing?" / "That's my heart." (types "hi" to Grandma under the desk, 0.1 s left) > "So. Why should I hire you?" / Grandma texts "love you sweetie xx" > Kevin, replying: "Love you, bye!" > "...Did you just 'love you, bye' me?" > "Okay. Thumbs up. Nobody replies to a thumbs up." > Grandma at the pile: "What's the thumb mean? I'll ask the family chat!" (FAMILY 2 (REAL), 2,417 members) > "No! That's the whole fucking TOWN!" > the Fridge's door opens, Baby Fridge: "Daddy! Grandma added you!" > every reply is a new text, six townies' phones pop on the pavements (HUSS, physics) > twist, the phone-hater saves everyone: "Phones in the fridge! No signal in here!" (the town throws its phones into him, SLAM, unread 0) > "You saved us! ...Did I get the job?" > Baby Fridge, inside: "Daddy! I found the wifi!" > the fridge goes off: he backflips into the air, the door, desk, chair, 70 phones and Kevin fly (HUSS, physics) > the Fridge lands upright, scorched, door gone: "...We'll text you." > Kevin in a heap of phones, BZZZT, FROM: BOSS (MR. FRIDGE) "quick question", REPLY IN 3 > "...Oh, fuck." > loop.
- HUSS is the town's "left on read" chant (sign: LEFT ON READ = HUSS! (3 SECONDS)), shouted whenever a phone goes off.
- Counter: REPLY IN (Greg's 3.0 countdown, BOOM, then Kevin's countdowns, SENT, GRANDMA CHAT OVER), then UNREAD climbing 2,417 > 48K > 610K > 5.8M > 9.9M+, UNREAD (NO SIGNAL) 0, UNREAD (WIFI) 9.9M+, PHONES LEFT 0, REPLY IN 3.0 again; vs GREG2 IS (READING, AIRBORNE), then KEVIN'S INTERVIEW (GREAT, HE LIED, "HEART", AWKWARD, FIXED, OH NO, FAMILY?!, SAVED!, HIRED??, OH NO, BLEW UP, "TEXT YOU"). Board values must stay under about 9 characters or they run into each other.
- New set and props: the job interview desk in the middle of the street (desk, blue chair, MR. FRIDGE HEAD OF JOBS nameplate, JOB INTERVIEWS (ONE JOB. THIS ONE.) and NO PHONES (I MEAN IT) signs, FREE WIFI (EVERYWHERE) (FOREVER) sign); the Fridge now has a working door hinged on his right (`door`, dark lit inside), a note on it (EMPLOYEE OF THE MONTH: ME), soot after the blast; phones in hands (`hold()`), the duck's stopwatch, explosion balls (`blast()`), a heap of phones. Baby Fridge stands inside the Fridge (local z .72, scale .42).
- Relatable lines: "love you, bye" to the wrong person, a thumbs up to end a chat, Grandma asking the family chat what an emoji means, "quick question" from the boss, "we'll text you" after an interview.
- Kevin applied for the town's only job; whether he got it is a running mystery (his new boss has "a quick question"). The Fridge is scorched with no door; Baby Fridge has found the wifi. Kevin still lives in the street and his pile still burns.
- Engine lessons: (1) A character placed with `place()` after `rag()` in the same frame needs `reset()` first, or its parts stay where the ragdoll left them. (2) To see Kevin's face across a desk, the camera must go round the fridge's side (x about -4.6), not over it. (3) Head turns can't show a face to a camera behind the character; move the action toward the camera instead (Kevin runs in from his pile toward the lens).

### What town14 did (do not repeat)
- Structure: Linda's egg joke ("Why don't eggs tell jokes? They'd crack up!"), Greg2 doesn't laugh, the LAUGH IN 2.0 countdown runs out and the trapdoor under him swallows him (frame 1, physics) > "So I asked my new boss for a raise" (town13 callback: he got the job, NEW GUY badge) > "Sir, I need more money. I live in a fire." > the duck, as joke judge, raises his JOKE paddle: "That one's a joke." > the Fridge has 2 seconds: "Ha. Ha. Ha. Very good." (dry) > "It's not a fucking joke! My grandma cooks on my bed!" (cut: Grandma frying an egg over Kevin's burning sleeping bag, waving) > the whole street laughs for free (HUSS, label NOBODY MADE THEM) > twist: "Kevin, you're hilarious. Forget the raise. You're doing the show." (poster TONIGHT ONLY: KEVIN! LIVE! (IN A FIRE)) > "I'm not funny! I'm just poor!" / "Exactly." > on stage in front of the whole town: "Um. Why did the chicken cross the road? ...To get to the other side." > silence, crickets, LAUGH IN 2.0 for 2,417 people > the duck in the front row: "...Technically, that's a joke." > GULP: every seat's trapdoor opens and the whole audience drops (physics) > the Fridge is too wide for his hole and stuck up to his face: "Kevin. You're fired." > "Ha! Good one, sir!" (Kevin's fake laugh is the HUSS) > "That wasn't a joke." > the duck pops out of a trapdoor on stage: "Your chicken was. And you didn't laugh." > "...Oh, shit." GULP > underground (DOWN HERE, PEOPLE WHO DID NOT LAUGH), Kevin lands on the heap of the whole town, Greg2 on a crate (DAY 1, EGG JOKE), Linda: "Hey, Kevin. Why don't eggs tell jokes?" LAUGH IN 2.0 > loop.
- HUSS is the town's laugh: nervous onlookers (h1), the whole street laughing at Kevin's real life (h2), Kevin's fake laugh at his boss (h3). Sign: LAUGH = HUSS! (2 SECONDS).
- Counter: LAUGH IN (Greg2's 2.0 countdown, GULP; FRIDGE: LAUGH IN, SAFE; FORCED TO LAUGH? NO; the audience countdown, GULP; KEVIN LAUGHED: FAKE, NO; KEVIN: GULP; LAUGH IN 2.0 again) vs GREG2 IS (BORED, EATEN), KEVIN'S RAISE (ASKING, A JOKE, NOPE, A SHOW?), AUDIENCE (2,417, 0), KEVIN IS (FIRED, EATEN), KEVIN LIVES (DOWN HERE).
- New sets and props: trapdoors everywhere (`trap()` in town14/shots.js: two hinged flaps over an unlit black pit, `open(k)`); the duck's JOKE paddle (green disk on a stick, held in his right arm, `holdPad(u)`); the outdoor comedy stage in the street (red curtains, TONIGHT: KEVIN! banner, LAUGH OR ELSE neon, 2-DRINK MINIMUM (MILK), mic stand, spotlight cone), 20 blue seats on trapdoors plus two back rows; the underground room (DOWN HERE (PEOPLE WHO DID NOT LAUGH), POPULATION: 2,418, Greg2's crate); Kevin's burning sleeping bag (KEVIN'S BED); the RAISES jar on the desk; Kevin's NEW GUY badge.
- Relatable lines: fake laughing at the boss's jokes, laughing at "you're fired", nobody taking your real problems seriously, the chicken joke bombing. The caption asks: fake laugh at the boss, or stare?
- The whole town now lives underground with Kevin (a heap); the Fridge is stuck in a hole in the street with only his face out; Kevin is fired. His pile still burns up above.
- Engine lessons: (1) To drop dolls through the floor, remove the Sim's ground (`sim.w.removeCollider(sim.ground,false)`) and let them fall below the road; the road plane hides them. Give audience dolls collision groups 0x00020000 so neighbours don't explode. (2) To start a doll facing the stage (-z), mirror every part's position about the doll centre AND rotate each part 180 degrees about y, or the joints snap. (3) Trapdoor pits need an unlit (MeshBasic) black, or they read as grey tiles. (4) A camera above the stage must sit in front of the curtain valance. (5) A held sign must point almost straight up (aim x about 0.06) or it leaves the narrow portrait frame. (6) pocketsphinx cannot hear the Fridge's "fired" in any reading; it is clear with captions and the FIRED punch-in. The duck's "That's a joke" is mush; "That one's a joke" is clear.

### What town15 did (do not repeat)
- Structure: the whole town at one long table in the street, staring at one mouldy slice under a glass dome (LAST SLICE (SINCE 1987), a fly that lives on it); Steve stands up and reaches, the duck (SLICE SECURITY) slaps his hand and he flies backwards off the table onto the pavement (frame 1, physics) > HUSS (shame) > Kevin rises out of the trapdoor at the head of the table (town14 callback, sign KEVIN'S HOUSE): "I haven't eaten in three days, because I live in a hole" > "So... does anybody want that?" > Grandma lifts the dome: "Oh, you have it, sweetie." > "Thanks!" > the whole table turns and stares (HUSS, shame) > duck: "She said you could have it. Nobody said TAKE it." > "Fine! I'll just take half." (CHOP) > Linda: "Great. Now there's two last slices." > "Then half of that! And that! And THAT!" (counter 4, 8, 16 ... 4,096; the slice becomes a carpet of crumbs) > duck: "Congratulations. Four thousand last slices." > twist: the Fridge, still stuck in his hole (town14): "Order a NEW pizza. Then it's not the last slice." / "Holy shit, you're a genius!" / "I'm stuck in a hole, Kevin. I've had time." > Kevin yells "One large pizza! FAST!" and the duck pops up next to him with the box: "One large pizza." > the lid opens, so the old crumbs are no longer the last slices: the whole town charges (HUSS) over the table and flattens Kevin (physics, 12 ragdolls pile up, the duck and the box fly) > Kevin under the pile: "I didn't get a fucking CRUMB!" > Grandma puts the box down next to his face: "There's one left, sweetie." > the duck lowers the dome over it: "Last slice. Nobody touches it." (LAST SLICE (SINCE TODAY)) > loop.
- HUSS is the town's shame chant (sign: TOUCH IT = HUSS! (SHAME)) and then the charge.
- Counter: LAST SLICE (FROM 1987, OFFERED, UNTAKEN), LAST SLICES (2 ... 4,096, 0, 1) vs STEVE IS (REACHING, SHAMED), KEVIN ATE (NOTHING, ALMOST!, NOTHING, ..., A FOOT, 0 CRUMBS, NOTHING), PIZZA IN (30 MIN, 0.4 SEC).
- New set and props: the town dinner table down the middle of the street (28.6 long, 14 seats with plates, cups and blue chairs), the 1987 slice (`tri()` extruded wedge with mould and pepperoni, two halves, then up to 4,096 instanced crumbs, `setCrumbs()`), the glass dome and plaque, the fly, the pizza box with a hinged lid (PIZZA (NOT 1987)) and a fresh slice, the knife in Kevin's hand, Kevin's FIRED badge (from town14). Signs: TOWN DINNER EVERY NIGHT (SAME PIZZA), DAYS SINCE ANYONE ATE: 14,235.
- Relatable lines: nobody taking the last slice, "does anybody want that?" while already reaching, "no, YOU have it", cutting the last piece in half again and again. The caption asks: take it, or cut it in half until it's crumbs?
- Kevin still lives in the hole under the street (KEVIN'S HOUSE); the Fridge is still stuck in his; the duck is now also the pizza delivery guy. Steve is lying on the pavement.
- Engine lessons: (1) `turn(dolls,cx,cz,angle)` in town15/shots.js rotates a whole ragdoll about its centre (positions and rotations), so dolls can start facing any way, e.g. seated at a table. (2) A lying Kevin is just `K.g.rotation.set(PI/2,PI,0)` (head towards +z, face up) plus a fixed cuboid collider where he lies, so the pile lands on him; `hideNear()` hides any doll near his head or between the camera and his face. (3) Side cameras along the street (x about 8) frame a lying character plus someone standing next to him far better than cameras along z. (4) The duck cannot say "pizza's here" or "your pizza" (comes out as "body"); "One large pizza" is clear. "Nobody touch it" came out as "talked shit"; "Nobody touches it" is clear.

### What town16 did (do not repeat)
- Structure: the whole town posed on three rows of bleachers for the town photo (TOWN PHOTO 2026 (STARTED IN 2019)), the duck photographer with a box camera and flash bar; FLASH, Greg2 blinks, the blink hook comes in from stage right and yanks him off the top row (frame 1, physics, YOINK!) > Kevin: "We're on take 41,000. And camera flashes make me sneeze." (REAL THING. 1 IN 4 PEOPLE.) > duck: "Ready? Everybody say HUSS!" (HUSS, TEST FLASH) > "Aaah... aaah..." > Linda, pink eyes and dark bags: "Kevin. Don't you DARE. I haven't blinked since Tuesday." > "You can't sneeze with your eyes open! It's SCIENCE!" > Grandma: "Hold your breath, sweetie. That always works." (he swells up, cheeks out, turning purple) > "Grandma, I'm turning fucking PURPLE." / "Purple's your colour, sweetie." > duck: "Smile in three... two..." (HUSS, FLASH) > "Aaah... AAAH... CHOO!": the shockwave blows the whole town, the bleachers, the banner, the duck and the camera away (physics); Linda lands in a bin, Grandma lands sitting on the Fridge's head; the flying camera goes off > the photo (full-screen polaroid, TAKE 41,228): everybody mid-air, eyes wide open > duck: "Everybody's eyes are open." / "Holy shit! I fixed it!" / Linda in the bin: "Finally! I can BLINK!" > duck: "All except for one." (zoom into the photo: Kevin mid-sneeze, eyes shut, red circle) > "...Oh, fuck." (the hook slides in round his neck) > "Again. Everybody say HUSS!" (the wreck says it weakly, FLASH) > "Aaah..." > loop.
- HUSS is the town's "say cheese" (sign: SAY HUSS! (NOT CHEESE)).
- Counter: TAKE (41,226, 41,227, 41,228, EYES OPEN: ALL!, ALL - 1, 41,229) vs GREG2 (BLINKED, HOOKED), SNEEZE (5%, 60%, 80%, 90%, 200%, 400%, 500%, 999%, ACHOO), KEVIN (A HERO?, BLINKED, HOOKED), SNEEZE 60% again.
- New set and props: the photo bleachers (three studded tiers, each in three loose segments that fly), banner on posts, the duck's box camera on a tripod (lens, bellows; becomes a tumbling body in the blast, the legs fall flat), the duck's flash bar (`flashBar` on his left arm, bulb glows on every flash), the blink hook (long pole with a crook, `hook` in town16/shots.js), a TRASH bin, the sneeze shockwave ring and puffs, duck feathers. Kevin's puffed-up purple head (`puff()`: body and head scale, pink cheeks, his skin colour is unique, 0xf2bd8d, so it can be tinted alone). Linda's tired eyes (her eye-white material swapped). Signs: BLINK = THE HOOK, BEST TAKE SO FAR: NONE.
- Relatable lines: "someone blinked, one more", sneezing at bright light (photic sneeze, about 1 in 4 people), you can't sneeze with your eyes open, holding your breath to stop a sneeze. The caption asks: the one who blinks in every group photo, or the one yelling "one more"?
- Kevin still lives in the hole and is still fired; Greg2 was hooked off-stage; Linda lives in a bin now; Grandma sits on the Fridge, who is still stuck. The town photo is on take 41,229.
- Engine lessons: (1) A freeze-frame "photo" is easy: a shot that draws the scene at a fixed time (`photoScene()`) from a tilted camera, plus a white polaroid border drawn on the 2D canvas; zooming the 3D camera into it works like zooming into the photo. (2) A crook that has to read round a neck must be wider than the head (radius about .95) and sit behind the neck, or it hides behind the torso or covers the face. (3) Bodies standing on dynamic platforms are safe with gravity scale 0 for everything until the blast; give each body its own start time (distance / 45) so the shockwave travels. (4) The duck: "Three... two..." is mush; "Smile in three. Two." is clear. "Okay" is mush; "Ready?" is clear. (5) audio.py bunches words early on long lines; `fixwords.py` in town16 keeps its phrase starts and spreads the words inside each phrase over the voiced frames (no hard-coded times, works for any episode).

### What town17 did (do not repeat)
- Structure: court in the middle of the street, the duck as judge (white curly wig, gavel); CASE: WHO ATE STEVE'S YOGURT, Steve (scissors) vs Greg2 (rock), "rock, paper, scissors, HUSS!", ROCK WINS: a rock falls on Steve's car and flings Steve (frame 1, physics) > "And today the whole town is suing me. For one sneeze." (town16 callback, bandages, SUE KEVIN signs) > duck: "Kevin versus everybody. One throw." > Grandma, his lawyer: "Judge, my grandson only knows rock." > "Grandma! You're my fucking lawyer!" > "I'm suing you too, sweetie. I landed on a fridge." (her KEVIN'S LAWYER sign flips to SUING KEVIN) > Linda in her bin: "Everybody! Throw paper!" (2,417 flat hands) > Kevin stalls: "Do we go ON huss, or AFTER huss?" > the town splits: Linda "On huss, obviously!" / Grandma "After huss, sweetie!" > duck: "That's an argument. Settle it." > the whole gallery throws at each other (HUSS) > "Rock wins." Rocks rain on the gallery (physics, ragdolls and bleacher segments) > Linda, bin dented: "Best of three!" (HUSS) > giant rocks flatten the bench, the duck and the shops > Kevin pops up from under his table: "Holy shit. No town means I don't owe a town. I won!" > the flattened duck: "Kevin. You started that argument." / "No I didn't!" / "That's an argument." (his wing is flat: PAPER, he is a duck) > Kevin looks at his fist: "...Oh, fuck." A rock falls on him > loop.
- HUSS is the town's "shoot" (sign: SAY HUSS! (NOT SHOOT)): frame-1 throw, the whole town's throw, best of three.
- Counter: CASE YOGURT, WINNER ROCK, KEVIN OWES 1 TOWN, PAPER 0-2,417, ARGUMENTS 2 / 1,209, ROCKS 0-2,417, BEST OF 3, ROCKS 9,999+, TOWN 0, ARGUMENTS 1, DUCK PAPER vs STEVE ???/LOST, STEVE'S CAR FLAT, LAWYER GRANDMA/TRAITOR/SUING TOO, KEVIN ROCK/STALLING/HIDING, KEVIN OWES 0 TOWNS, KEVIN GUILTY, KEVIN ROCK.
- New set and props: the judge's bench in the street (THE HONOURABLE JUDGE DUCK, squashes to a quarter of its height), the COURT (ROCK PAPER SCISSORS DIVISION) banner, the defence table (DEFENDANT (KEVIN)), Grandma's two-sided sign, the duck's wig and gavel, rock/paper/scissors hands (`setHand()`, `rps()` in town17/shots.js: pump three times, then throw), Steve's car as six physics bodies, rocks (`rock()`, flat-shaded icosahedra), bandages and arm casts, signs NO APPEALS (STOP SAYING BEST OF THREE), CASES TODAY: 1 (KEVIN), I LIVE IN A BIN NOW.
- Relatable lines: "on shoot or after shoot?", "best of three!", always throwing rock, your own lawyer/family turning on you. The caption asks: on shoot or after shoot?
- The town is flattened by rocks; the duck is flat under a rock; Kevin is under a rock (again); Steve's car is flat. Grandma still sues Kevin.
- Engine lessons: (1) Gallery ragdolls packed 2.3 apart overlap at the arms: give each doll collider `setCollisionGroups(0x0002FFFD)` so dolls ignore each other but still hit rocks, bleachers and the ground. (2) Trigger each ragdoll when a rock comes within reach (record the time in the sim step) instead of guessing from positions. (3) Characters that aren't called in a shot are invisible: call the duck from `world()` so he is in every shot by default. (4) Grandma's "Your honour" is mush for the speech check; "Judge" is clear. The duck's "Rock wins" comes out as "brock wins" (fine with captions).

### What town18 did (do not repeat)
- Structure: Christmas Day in the snowy street (TOWN PRESENT OPENING (EVERYBODY WATCHES)), the whole town lined up with padlocks on their locked faces; Greg2 opens a present, the lid flies, a sock springs out, his disgusted face locks (HUSS, padlock, FACE LOCKED (TILL NEXT CHRISTMAS)), he pushes his cheeks up and can't smile (frame 1) > "And Grandma knitted my present herself." (lumpy) > Grandma: "Open it, sweetie! Everybody's watching!" (pull back: the locked crowd) > Kevin practises: "Okay. Happy face. Happy face... Happy fucking face." RIP: the box bursts (physics A, five panels) > "It's a sweater... of your FACE." > Grandma: "So I can hug you all year long, sweetie!" (the sleeves hug him) > "I... LOVE it!" (maximal fake grin) > HUSS: his fake grin locks (FACE LOCKED (HAPPY. FAKE.)) > Grandma: "He loves it! Good thing I made 364 more!" (the sheet comes off a tower of presents, 364 MORE (ALL SWEATERS)) > through the locked grin: "Grandma, this is my SCARED face!" > the duck, FACE INSPECTOR: "Looks happy to me." > Linda in her bin: "He loves EVERYTHING? Kevin, take my crap!" (FRUITCAKE (2009)) > the Fridge in his hole: "And my son's drum kit!" > HUSS: the whole town dumps its unwanted gifts on him and the tower topples (physics B, about 110 bodies) and hammers him into the ground > buried to the neck, grinning: "I can't feel my legs. And I look fucking THRILLED." > duck: "Still smiling. Still happy." > Grandma: "You missed one, sweetie!" > "...Happy face." (rip, flash) > loop.
- HUSS is the click of a face locking (sign: FACE LOCKED = HUSS!), then the town's throw.
- Counter: FACES LOCKED (2,416, 2,417, 2,418), GRANDMA'S GIFT (LUMPY, HER FACE), SWEATERS LEFT 364, GIFTS ON KEVIN (0 to 9,999+), GIFTS LEFT 1 vs GREG2 (OPENING, A SOCK, SAD (1 YR)), KEVIN'S FACE (FREE, FAKING, HORROR, FAKING, LOCKED), KEVIN FEELS SCARED, KEVIN LOOKS HAPPY / THRILLED, KEVIN'S LEGS ???.
- New set and props: snow (white stud ground, snow on shop roofs and trees, falling snow), the town Christmas tree (stud tiers, baubles, a bow on top), string lights across the street, padlocks on faces (`padlock()`, `lockOn()` in town18/shots.js, clamped to the side of the head), wrapped presents (`gift()`), Grandma's lumpy present that bursts into five physics panels, the sweater of Grandma's face (canvas texture, sleeves that hug), the 63-present tower under a sheet, the fruitcake, Baby Fridge's drum kit, the duck's FACE INSPECTOR badge and FACE CHECK clipboard, the court rocks from town17 wearing knitted sweaters (callback), signs NO RECEIPTS NO REFUNDS NO NEW FACES.
- Relatable lines: faking the smile at a bad present, Grandma giving you the same thing every year because you said you liked it once, everyone dumping their unwanted gifts on somebody, the fruitcake that has been regifted since 2009. The caption asks: fake the smile, or does your face tell the truth?
- Kevin's face is locked in a fake grin for a year; he is buried to the neck in gifts. Greg2 is sad for a year. The Fridge is still in his hole.
- Engine lessons: (1) `look()` in town18/shots.js hides any character standing between the camera and the shot's target (not the subject itself), which fixes most blocked shots in a crowded street. (2) A character who opens frame 1 at the front must move aside after it (GRP2), or he blocks every later close-up. (3) A tower built as a 3x3 grid coloured by `n%3` gives one face all one colour; colour by (i+j+k)%3. (4) To bury a standing character, move a kinematic box collider down with him; the road plane hides his legs. (5) A locked face that still talks reads well with the mouth frozen (no open mouth), so the captions carry it. Grandma's "hug you all year" was mush; "hug you, all year long" is clear.

### What town19 did (do not repeat)
- Structure: Greg2 on a call ("OK BYE. BYE. BYE-BYE."), taps the red button, his spring pad fires him onto the washing line over the street and he is pegged by the hood next to six others (frame 1, physics) > HUSS > Kevin: nine days on the phone with Grandma, on three percent (ginger nine-day beard) > Grandma, standing right next to him, still telling the pigeon story > "Grandma, you're RIGHT fucking THERE. I'm on two percent!" > "Then hang up, sweetie!" / "And get HUNG up? No, YOU hang up!" / "No, YOU hang up!" > "Okay. On three, we BOTH hang up." (pull back: the whole street is stuck on calls too, with beards) > Linda in her bin: "On three? Holy shit, that's GENIUS!" > "One. Two. THREE!": the whole town hangs up (*CLICK* x 2,415), Kevin and Grandma don't > "...You still there, sweetie?" / "...Yep." > duck: "Everybody hung up at once. So everybody was FIRST." > HUSS: every pad fires, the whole town is pegged, the lines sag and the posts bend > Kevin, smug: "Grandma and I are the only ones who DIDN'T!" > TWANG: the lines snap and fling everybody across the street, Greg2 knocks Kevin's phone out of his hand (physics) > the duck holds it up: CALL ENDED. "Your phone hung up first." > "...Oh, fuck." > HUSS: Kevin's pad fires, he is pegged to the snapped line > Grandma, free at last, calls Linda: "So, the pigeon looked me right in the eye..." (NEW CALL 0:00:01) > loop.
- HUSS is the click of being hung up (sign: HUNG UP = HUSS!).
- Counter: GREG2'S CALL 3 YEARS / HUNG UP, CALL TIME 9 DAYS, ON THREE (ONE, TWO, THREE!), HUNG UP FIRST 2,415, WASHING LINE (FULL, CREAKING, SNAPPED), THE CALL ENDED, KEVIN HUNG UP, NEW CALL 0:00:0x vs PEGGED 6/7, KEVIN'S PHONE 3% 2% 1% SMASHED, KEVIN IS PEGGED, LINDA'S PHONE RINGING / ON A CALL.
- New set and props: three washing lines across the street on wooden posts that bend (tubes rebuilt every frame through the anchor points, `anchor()`, `sag()`, `lean()` in town19/shots.js), wooden clothes pegs (`peg()`), spring launch pads with a coil (`pad()`, `fire()`, callback to town06's LIAR LAUNCHER), phones in hands with live screens (canvas texture redrawn only when the text changes: caller, timer, battery; `scrTex()`, `inHand()`, `upR()`/`upL()` hold a phone to the ear without the twist that `aim()` gives near straight up), nine-day beards (`beard()`), the PEGS (EXTRA STRONG) crate, the duck's HANG-UP POLICE badge and WHO HUNG UP FIRST clipboard, signs HANG UP FIRST? GET HUNG UP., CALLS IN PROGRESS: 2,417 / LONGEST: LINDA & STEVE (3 YEARS). Snowy street and the tree from town18.
- Relatable lines: "no, YOU hang up", "okay, on three", nobody hanging up on three, "bye... bye... bye-bye", Grandma's endless story, being on the phone with someone in the same room. The caption asks: hang up on three, or still on the line?
- Kevin is pegged to a snapped washing line, his phone is smashed. Grandma has started a new call with Linda. The town lies in the street.
- Engine lessons: (1) A ragdoll standing on the ground with gravity 0 tips over when launched, because its feet drag on the ground: lift every part .35 before setting the launch velocity. (2) To pin a flying ragdoll to a point with a joint, snap all six parts back into their rest pose at the target and zero their velocities in the same step, or the joint yanks it upside down. (3) Kinematic anchors must never jump: ease any change in their path (here the extra sag when a doll is added) over half a second. (4) A raised arm of someone outside the line of sight can still cover a close-up; hide characters near the camera (within 4.5, 6.5 for ragdolls) and widen the line-of-sight test for ragdolls.

### What town20 did (do not repeat)
- Structure: the whole town asleep in beds in the snowy street; Greg2 slaps snooze, his clock doubles (FRIDGE > GARAGE), BRRRING, it hops and flings him out of bed across the road (frame 1, physics) > HUSS (the town hushing the alarm) > Kevin: first sleep in nine days (town19 callback) > "Nine. More. Minutes." (mug > toaster) > Grandma: "That's how Steve ended up under there" (Steve's legs out from under a house-size clock, STEVE (41 SNOOZES)) > "Relax. I set fourteen alarms. Five minutes apart." / "That's fourteen snoozes." > HUSS x4: slap, double, slap, double (dog, car, bus, building) > Kevin sits up: "The bigger the clock... the bigger the snooze button." > lies down on it: "Goodnight... forever." (holding snooze = it never stops growing; the hands spin all day; it passes the Mountain, crushes the shops) > Linda: "Get off the fucking button!" / "Nine more minutes..." (flip: now HE snoozes the town) > Grandma: "Breakfast, sweetie! BREAKFAST!" > "BREAKFAST?!" (he jumps up, the button pops) > the biggest alarm in history: HUSS, it hops twice, every bed in town flies, Kevin is flung off the top, TIMBER (it falls flat) > Kevin lands in his broken bed: "I'm awake! I'm fucking AWAKE!" > duck at night: "Good. It's bedtime." (9:00 PM, slept 15 hours) > Grandma: "Night night, sweetie. There was no breakfast." (new tiny clock) > 6:00 AM BRRRING > "Nine. More. Minutes." > loop.
- HUSS is the town hushing any alarm (sign: ALARM? = HUSS! (WE ARE SLEEPING)).
- Counter: GREG2'S SNOOZES 37/38, KEVIN'S SNOOZES 0, 1, 5, 9, 12, 15, counting up to 100 while he holds the button, ALARM RINGING!, KEVIN IS AWAKE, TIME 9:00 PM, NEXT ALARM 6:00 AM vs GREG2'S CLOCK FRIDGE/GARAGE, KEVIN'S CLOCK A MUG > TOASTER > A DOG > A CAR > A BUS > BUILDING > A HILL > MOUNTAIN > MOUNTAIN+ > HOPPING > TIMBER!, KEVIN'S BED BROKEN, KEVIN SLEPT 15 HOURS, NEW CLOCK A MUG > TOASTER.
- New set and props: beds in the street (`bed()` in town20/shots.js: frame, mattress, pillow, blanket, headboard; a bed is one physics box and its sleeper rides in it), alarm clocks (`clock()`: twin bells, hammer that rings, face with moving hands, a SNOOZE bar on top that presses, `ring()`, `press()`, `setTime()`), Kevin's giant clock on a pivot rig that grows, hops and topples (`placeM()`, `Mstate()`), the night sky with moon and stars (swap the bigTown sky material), Grandma's tea mug and frying pan, the duck's SNOOZE POLICE badge and SNOOZE LOG, shops squashed (scale y) when the giant grows over them.
- Relatable lines: "nine more minutes", setting fourteen alarms five minutes apart, "the snooze is the best bit", "breakfast!" as the only thing that gets you up, oversleeping and then being wide awake at bedtime.
- Kevin is wide awake in a broken bed with a new tiny clock; his giant clock lies flat across the far end of the street; the shops near it are crushed; the town's beds are scattered.
- Engine lessons: (1) `Sim` already has `this.k` (kinematic list) and `this.b`, so never use `S.k`/`S.b` as one-shot flags: the launch silently never fires. Use names like `S.kk`. (2) `bedPose(c,k,hip)` lays a character in bed (head to -z, face up) and sits them up about the hip with the legs staying under the blanket. (3) A face-up character is shot from above with camera roll (st.look's 4th argument, PI/2 gives image-up = +x) so the face reads upright. (4) The portrait frame is narrow: a bedside table must be within about 2 units of the head for both to fit in a close-up.

### What town21 did (do not repeat)
- Structure: a heated town pool in the snowy street (TOWN POOL (HEATED) (IT'S DECEMBER)), the whole town round it staring at their watches; Greg2 eats one grape, jumps in, the water spits him out on a geyser across the street (frame 1, physics) > HUSS (the town's splash chant) > Kevin: "Grandma's barbecue just set my pants on FIRE" (the barbecue is Kevin's old burning pile, town12) > "Water! WATER!" > Grandma: "You just ATE!" / "It was ONE tiny pea!" > duck lifeguard (CAN'T SWIM) with a stopwatch: "Wait thirty minutes." > "In thirty minutes I'll be a fucking BARBECUE!" > Grandma: "Ooh, barbecue! Burger, sweetie?" (throws it into his mouth: RESET 30:00, the fire spreads to his chest) > "Every bite RESETS it!" / "Then eat FASTER, sweetie. You're so thin." (hot dog, RESET, he is fully on fire) > twist: "The whole town ate at TWELVE..." (town clock 12:29 > 12:30) "...Everybody IN!" > HUSS: the whole town cannonballs at once (physics), the pool's water leaps out in one blob and lands on Kevin > "The fire is OUT! And I never went IN the water!" > duck: "You're standing in it." (the whole pool is a puddle round his feet) / "And you ate a hot dog two minutes ago." > "...Oh, fuck." > HUSS: the puddle spits him onto the barbecue (physics, the sausages and burgers fly, FWOOMP) > Grandma: "Oh, sweetie, you're on fire AGAIN! Have a sausage." > duck: "Wait thirty minutes." > loop.
- HUSS is the town's splash chant (sign: SPLASH = HUSS!): Greg2 spat out, the cannonball, Kevin spat out.
- Counter: GREG2 ATE NOTHING / 1 GRAPE, GREG2 WAITED 2 SEC, SPAT OUT, KEVIN ATE 1 PEA, KEVIN MUST WAIT (30:00 ticking down in real seconds, reset by each bite), TOWN WAITED 29:58 > 30:00!, TOWN IS IN!, THE POOL EMPTY, KEVIN ATE 2 MIN AGO, AIRBORNE, SAUSAGE, 30:00 vs POOL RULE 30 MIN, KEVIN ON FIRE (PANTS, HALF, ALL, OUT!, AGAIN), KEVIN IS IN WATER / SPAT OUT.
- New set and props: the above-ground pool (`pool` in town21/shots.js: studded tile walls, rim, lane lines, ladder, a water plane with moving vertices `wave()`), steam from the heated water, the duck's lifeguard chair (red seat, life ring, CAN'T SWIM sign) and stopwatch and whistle, watches on every townie's wrist (`watch()`), fire on any body part (`flame()`: unlit cones that flicker; `fireK()` spreads it from legs to chest to everything), the barbecue (grill on legs, burning pile, sausages and a burger as physics bodies), food that flies from Grandma's hand into Kevin's mouth and shrinks as he chews (`foodAt()`), the water blob (`blobAt()`: 150 instanced spheres on a parabola, splatting outward on impact), puddle, bubbles, geysers (`geyser()`), spray particles for every splash (`sprayAt()`, one list of events), the TOWN CLOCK on a pole.
- Relatable lines: "wait thirty minutes after eating before you swim" (the parents' rule everybody grew up with), Grandma feeding you nonstop ("you're so thin"), "it was ONE tiny pea". The caption asks: did your parents make you wait, or did you just jump in?
- Kevin is sitting in the barbecue, on fire again, with a sausage. The town lies at the bottom of the empty pool; Greg2 lies in the snow. Kevin's nine-day beard is gone (it hid his mouth in close-ups).
- Engine lessons: (1) A beard block on Kevin's chin covers his whole mouth in close-ups; leave it off. (2) A character lying along x reads sideways; for an ending on a prop, sit the character in it facing the camera (legs rotation.x = -1.45). (3) The duck's bare "Thirty minutes." came out as "sorry man" in the mix; "Wait thirty minutes." is clear. (4) Cylinders that grow (geysers) need their geometry translated so the base stays put (`geometry.translate(0,.5,0)`) before scaling y.

### What town22 did (do not repeat)
- Structure: Greg2 pushes the shoe shop's PULL door, it slams outward and flings him across the snowy street (frame 1, physics; two townies peek out of the shop window: the whole town is hiding inside, planted in plain sight) > HUSS (the town's "doored" chant, from inside the shop) > Kevin: Grandma is coming with ANOTHER sweater of her face (town18 callback, 362 more on her sled) > Grandma: "This one has my face on BOTH sides!" > "Shit. I have to HIDE!" > at the door, seen through the door glass from inside: "Pull. Pull. PULL." and he pushes: flung into the snow by Linda's bin (town16) > Linda: "You read it OUT LOUD!" > "My hands don't listen to my EYES!" > Grandma, closer, with a measuring tape: "I need to measure your neck!" > "Okay. Eyes shut. And... PULL!" (he's in) > "Ha! I'm IN!" (reveal: the whole town is crammed in the shop, staring) > duck: "Shh! She made one for EVERYBODY." / "So you all hide in a SHOE shop?" / "Safest place in town. Nobody can open the door." / "...I just did." (crickets) > Grandma at the window: "Ooh, it's a PULL door! Thank you, sweetie!" > HUSS: the whole town pushes the door to hold it shut (inside sign: PULL (THIS SIDE TOO) (SORRY)), the door pushes back and blasts them all out through the back wall (physics: 11 ragdolls and 48 wall blocks) > Kevin alone > Grandma inside: "Oh good! More for you!" / "Don't push it, sweetie. It's a PULLover!" > "I'm not wearing your fucking FACE!" (he pushes it) > HUSS: the pullover pushes back, Kevin is flung out the back wearing it, lands at a free-standing PULL door > "Pull... pull..." pushes, BONK > loop.
- HUSS is the town's "doored" chant (sign: PUSHED A PULL DOOR? = HUSS!).
- Counter: SIGN SAYS PULL, GRANDMA IS 300 FT counting down to 8 FT, OUTSIDE, INSIDE, THE TOWN IS GONE vs GREG2 DID PUSH / IN SNOW, KEVIN IS EXPOSED, KEVIN READ PULL x3, KEVIN DID PUSH, HIDDEN!, A DOOR, DOOMED, ALONE, CORNERED, KEVIN WEARS HER FACE, KEVIN READ PULL x2.
- New set and props: the shoe shop standing in the middle of the street (`shop` in town22/shots.js: front wall with a window and a door opening, side walls, roof with snow, chimney with the rope they climbed down, shelves of shoe boxes, a back wall of 48 loose blocks that are weightless until the blast), the door (`mkDoor()`: hinged on its right edge, glass upper panel so faces read through it, PULL on both sides; `doorA(t)` = `slam()` springs for every push-back), a free-standing door behind the shop, Grandma's sled of sweaters with a rope (`W.cable`), her measuring tape, the double-sided sweater (PULLOVER (MY FACE)) and the one Kevin ends up wearing (`kSW` on his torso and sleeves), snow puffs where bodies land (`puffAt`, found from each ragdoll's first landing), Linda's bin with a lid that lifts.
- Relatable lines: reading "PULL" on the door and pushing anyway, "my hands don't listen to my eyes", the whole family hiding from Grandma's knitting. The caption asks: read "pull" out loud and push anyway, or actually pull?
- Kevin is wearing a sweater of Grandma's face and lies in the snow behind the shoe shop; the whole town lies in the snow behind it; the shop has no back wall. Grandma still has 361 sweaters.
- Engine lessons: (1) The Duck has no `rag()`: to ragdoll him, put `D.g` on his torso body (position plus the rotated offset, quaternion) and skip him in `cpos`. (2) A camera that sweeps from inside to outside passes through flying ragdolls; cut to a fixed wide instead. (3) `look()` hides ragdolls that cross the line of sight, so for a blast shot use `st.look` directly. (4) A camera at |x| > 11 is inside a side shop and shows only walls; keep exterior cameras at |x| <= 9. (5) Faces read best through glass: a camera inside a set looking out through a glass door panel shows the face of someone standing at the door (the door glass must reach above head height, here 5.4). (6) A sweater held in front of Grandma must sit at local y about 2.75, or it covers her face.

### What town23 did (do not repeat)
- Structure: Steve asks Greg2 (comic speech bubbles) if he can test his cannon on him; Greg2 can't hear over the drums: "WHAT?" "WHAT?!" "...YEAH!" and the cannon fires him across the street (frame 1, physics) > HUSS (the town's binding-yes chant) > Kevin: Baby Fridge got a DRUM KIT for Christmas (the drum kit dumped on Kevin in town18) > Mr. Fridge, still stuck in his hole (town14): "Sixty hours, Kevin. I'd leave, but I'm stuck in a hole." > Kevin's plan: Baby can't hear him, so after two whats he HAS to say yes > "Buddy! Can you stop?" / "What?" / "STOP!" / "WHAT?!" / "Gotcha. Say yes!" / "...Fine. Yes." (drums stop, real silence plus ear ringing) > "Ahh. Peace and fucking quiet." > twist: Kevin is the deaf one now. Baby, clearly: "Can I have a bigger drum?" / "What?" / duck (WHAT POLICE, paddle WHATS LEFT): "Careful, Kevin. That's one what." / "Can I play the whole STREET?" / "WHAT?" / "...Haha. Yeah! Totally!" > HUSS + BINDING stamp > Fridge: "Kevin. He's my son. Run." > Baby pulls two lampposts out of the street as drumsticks, "One, two, three, FOUR!" and drums the road: the street ripples like a drum skin and bounces the whole town, the duck, Steve, the cannon and Kevin into the air (physics) > the Fridge pops out of his hole for the first time since town14: "I'm out! I'm free!" ... lands back in it: "...Nope." > Grandma (unbothered, never bounced): "Sweetie! Are you okay?" > Kevin, deaf: "What?" (loop to "you only get two whats").
- HUSS is the town's binding-yes chant (sign: 3RD WHAT? = YES! (HUSS)).
- Counter: GREG2'S / BABY'S / KEVIN'S WHATS (2, 1, 0), SAID YES, AIRBORNE, DOOMED, then KEVIN'S WHATS 2 > 1 at the end vs STEVE ASKED CANNON?, DRUMMING FOR 60.x HRS (counting), KEVIN'S PLAN WORKING, DRUMS OFF, KEVIN HEARS 3%, BABY ASKED BIGGER? / STREET?, KEVIN HEARD NOTHING, HIS DAD SAYS RUN, COUNT-IN 1-4, THE STREET IS A DRUM, MR. FRIDGE IS FREE! / STUCK, KEVIN HEARS 0%.
- New set and props: Steve's cannon (`cannon` in town23/shots.js: barrel, wheels, recoil, smoke puffs, a physics cannonball that ignores ragdolls via collision groups 0x0004FFFD), Baby Fridge's drum kit (bass drum BABY'S FIRST DRUMS, snare, toms, cymbal, hi-hat, stool; skins pulse on hits) with drumsticks on his arms and an 8-hits-a-second drumming animation, lampposts used as drumsticks (`post()`, Euler order YXZ so the tilt is in Baby's own frame), the duck's WHATS LEFT paddle (child of D.g, flips on every change), comic speech bubbles (`bubble()`), a rubber-stamp overlay (`stamp()`), the street ripple (`ripple`: a RingGeometry disc whose vertices rise as rings running outward, textured with road/pavement/snow bands so it blends in; everything standing is launched when the ring reaches it, `ripY()` lifts characters as it passes), shops that wobble as the wave passes.
- Audio: new FX in engine/audio.py: `drums` (a 2 s kit loop) and `eee` (ear ringing); an sfx entry can now have `dur` to cut a sound short (the drums stop exactly when Baby says yes). The music is off while the drums play, so the silence after "Fine. Yes." is real.
- Relatable lines: saying "what?" twice and then just laughing "yeah, totally" without hearing, the kid who got a drum kit for Christmas, "peace and quiet". The caption asks: say "what" a third time, or laugh and say "yeah totally"?
- Mr. Fridge is still stuck in his hole (got out for three seconds). The whole town lies in the snow after the bounce; Kevin is deaf, sitting in the snow, still wearing the sweater of Grandma's face. Baby Fridge now drums with lampposts.
- Engine lessons: (1) `-(x)**2` is a syntax error in JS (unary minus before **) and the page just times out: write `-1*(x)**2`. (2) The Fridge flips about his feet unless you lift the group by half his height and move the body down by the same amount. (3) The Fridge close-up needs the camera about 9 units away or his face fills the frame; hide townies on that side of the street. (4) The drums sit at sfx gain 0.09 so speech over them stays clear for the speech check.

### What town24 did (do not repeat)
- Structure: Greg2 mashes the crossing button (PRESS x41), WALK comes on instantly and two cars stop so hard they flip over the crossing while he strolls across (frame 1, physics) > HUSS (the town's press chant) > Kevin: "I'm freezing. The soup van closes in one minute." (the van is parked on the crossing at the far kerb) > "Okay. One press." > the duck, CROSSING GUARD with a lollipop STOP sign: "One press? That's a forty-minute wait." > "Then I'll press it a hundred fucking times!" > WALK lights for one frame: "It said WALK for a millisecond!" > duck: "Everybody presses it a hundred times." (pull back: the whole kerb mashing their own buttons) "Nobody's crossed since 2019." (tents, beards, WAITING TO CROSS SINCE 2019, DAY 2,417) > Grandma: "You don't need a button, sweetie. You are my little BUTTON!" BOOP: Kevin jolts forward > "...Holy shit. I'm a button." > "Grandma! Press me! A LOT!" > HUSS: she boops him 2,417 times, he vibrates > "Too FAAAST!": he rockets across the road and straight through the soup van (physics: about 50 loose van blocks, pots, bowls, the chassis and soup splash) into the shop wall > the Toaster (chef, town07) in the wreck: "You went THROUGH my van!" > Kevin, pot on his head: "But I'm ACROSS!" > Grandma, on the side he left, caught a flying bowl: "Sweetie! The soup landed over HERE!" > "...Oh, fuck." > at the button on this side: "One press." > the duck: "Forty minutes." (loop)
- HUSS is the town's press chant (sign: PRESS = HUSS! (MORE = FASTER)): Greg2's last presses, Grandma's boops.
- Counter: WALK SIGN WAIT/WALK!, VAN CLOSES IN 0:60 counting down to 0:01, SOUP VAN GONE, KEVIN'S SOUP OVER THERE vs GREG2 PRESSED 0-41, GREG2 IS ACROSS, KEVIN IS FREEZING, KEVIN PRESSED 1, KEVIN WAITS 40 MIN, KEVIN PRESSED 1-100, WALK LASTED 0.001 S, TOWN WAITING SINCE 2019, KEVIN IS A BUTTON, KEVIN PRESSED 1/9/99/999/2,417, KEVIN'S SPEED MACH 2, KEVIN IS ACROSS!, KEVIN PRESSED 1, KEVIN WAITS 40 MIN.
- New set and props: a zebra crossing with stop lines, crossing poles (`pole()` in town24/shots.js: post, pedestrian signal head with WAIT/WALK canvas faces, yellow PRESS box with a red button that moves on every press), a row of townies each mashing their own pole along the kerb (`reach()` points any arm at a world point), tents, beards, the soup van built from loose blocks with a hatch, HOT SOUP roof sign, CLOSING IN 1 MIN and SOUP OF THE DAY: SOUP boards, pots and bowls (all weightless until Kevin's torso reaches the van, then blasted outward; collision group 0x0004FFF9 so they ignore Kevin and each other), cars driven along a path and then flipped with an angular velocity (group 0x0008FFF7), soup splash particles, the bowl that arcs back into Grandma's hands, a soup pot Kevin wears on his head, the duck's CROSSING GUARD vest and lollipop STOP sign.
- Relatable lines: mashing the crossing button (and the elevator button) because more presses must mean faster, the walk light that lasts no time at all, "cute as a button". The caption asks: press it once, or 40 times?
- Kevin is on the far side with a soup pot on his head, waiting 40 minutes to cross back; the soup van is gone; Grandma has the soup. The two flipped cars lie on the crossing.
- Engine lessons: (1) A second character standing within about 1.5 units beside the speaker puts her hanging arm across his chest in close-ups: keep her at least 1.4 units back and behind. (2) Anything placed from a character's hands must be computed after that character is placed in the frame (clear() resets everyone to the origin). (3) The street lamp at x=+-8.2, z=5.2 sits in the line of sight of cameras looking at the pavement from the road; check the line before choosing a spot. (4) pocketsphinx hears Grandma (bf_isabella) badly on almost every line, even without the pitch shift; "You are my little button" came through best.

## Numbers (27 Dec, 7 pm New York)
- The Door Pushes Back (town22, about 6 hours): 1,107 views, 897 reach, 11 likes, 0 comments, 0 shares, 1 save, 14.8 s average watch. Below the other town videos at 6 hours (usually about 1,500 views, 18-21 s).
- Wait Thirty Minutes After Eating (town21, about 24 hours): 1,540 views, 12 likes, 0 shares, 1 save, 20.9 s. Every Snooze Doubles the Clock (town20): 1,506 views, 26 likes, 1 save, 20.4 s.
- town23 (two whats) posted at 6:53 pm NY (media 17890622394510977, https://www.instagram.com/reel/DheJwT8hyP3/). Hint, not a rule: views hold around 1,100-1,700, shares and comments stay at zero. town24 goes for a habit almost everybody has and argues about (mashing the crossing / elevator button) and asks "once, or 40 times?" in the caption.

## Numbers (27 Dec, 1 pm New York)
- Every Snooze Doubles the Clock (town20, about 24 hours): 1,505 views, 1,068 reach, 26 likes, 0 comments, 0 shares, 1 save, 20.4 s average watch.
- Wait Thirty Minutes After Eating (town21, about 18 hours): 1,536 views, 1,083 reach, 12 likes, 0 comments, 0 shares, 1 save, 20.9 s average watch.
- town22 (the door pushes back) posted at 12:53 pm NY (media 18108912512641457, https://www.instagram.com/reel/DhdgigaBcby/). Hint, not a rule: every town video now sits at 1,200-1,900 views and 20-21 s watch; shares and comments stay at zero. town23 goes for a conversational habit almost everybody admits to (saying "what?" twice, then laughing "yeah, totally" without hearing) and asks it in the caption with a "tag the friend who agrees to everything".

## Numbers (26 Dec, 7 pm New York)
- Every Snooze Doubles the Clock (town20, about 6 hours): 1,086 views, 746 reach, 16 likes, 0 comments, 0 shares, 0 saves, 19.8 s average watch. Same range as other town videos at 6 hours (a little lower on views).
- Nobody Hangs Up First (town19, about 24 hours): 1,670 views, 11 likes, 0 shares, 20.9 s. The Present Face (town18): 1,591 views, 16 likes, 20.6 s.
- town21 (wait thirty minutes) posted at 6:54 pm NY (media 18025810787952066, https://www.instagram.com/reel/Dhbk-6IBW0b/). Hint, not a rule: shares and comments are still at zero. town22 goes for a habit literally everybody has done in public (pushing a PULL door, even after reading it) and asks it in the caption with a "tag the friend who pushes every pull door".

## Numbers (26 Dec, 1 pm New York)
- In This Town, Nobody Is Allowed to Hang Up First (town19, about 18 hours): 1,670 views, 1,169 reach, 11 likes, 0 comments, 0 shares, 0 saves, 20.9 s average watch.
- The Face You Make Opening a Present (town18, about 24 hours): 1,591 views, 1,148 reach, 16 likes, 0 shares, 20.6 s average watch.
- Rock Paper Scissors Court (town17): 1,232 views, 11 likes, 16.0 s. The Photo Retakes (town16): 1,565 views, 22 likes, 18.0 s.
- town20 (snooze) posted at 12:54 pm NY (media 18221734282362898, https://www.instagram.com/reel/Dha7x-Cx6-k/). Hint, not a rule: views hold at 1,200-1,900, watch time 16-23 s, shares and comments stay at zero. town21 goes for a childhood rule nearly every US/UK viewer was told (wait 30 minutes before swimming), which people love to argue about ("it's a myth!"), and asks it as the caption question.

## Numbers (25 Dec, 7 pm New York)
- The Face You Make Opening a Present (town18, about 6 hours, Christmas Day): 1,587 views, 1,146 reach, 16 likes, 0 comments, 0 shares, 0 saves, 20.6 s average watch. Same range as the other town videos at 6 hours; Christmas Day did not pull shares.
- Every Argument Is Settled With Rock Paper Scissors (town17, about 24 hours): 1,231 views, 890 reach, 11 likes, 0 shares, 15.9 s average watch. Still the weakest recent one except town14.
- town19 (hang up first) posted at 6:53 pm NY on Christmas Day (media 17891022591587471). town20 stays with a habit nearly everybody has (snooze, many alarms, "nine more minutes") and asks "first alarm, or 14 of them?" in the caption.

## Numbers (25 Dec, 1 pm New York)
- In This Town Every Argument Is Settled With Rock Paper Scissors (town17, about 18 hours): 1,128 views, 813 reach, 8 likes, 0 comments, 0 shares, 0 saves, 16.1 s average watch. Lowest town video at 18 hours except town14.
- We Retake the Photo Until Everybody's Eyes Are Open (town16, about 24 hours): 1,565 views, 1,093 reach, 22 likes, 0 shares, 18.0 s average watch.
- Nobody Takes the Last Slice (town15): 1,608 views, 10 likes, 21.3 s. If You Don't Laugh in Two Seconds (town14): 611 views, 3 likes.
- town18 (the present face) posted at 12:54 pm NY on Christmas Day. Hint, not a rule: town17's game premise and courtroom set did worse than the everyday-habit ones (town07 "you too" 1,994 views, town08 door 1,751 and 31 likes, town11 five minutes 23.4 s watch). town19 goes back to a pure everyday habit nearly everyone has done ("no, YOU hang up", "okay, on three") with a ticking battery from 3 s and a "tag the person who says no, YOU hang up" caption.

## Numbers (17 Dec, 7 pm New York)
- Is Your Fridge Running (16 Dec): 1,378 views, 71 likes, 31 shares, 9 saves, 15.5 s average watch. Still the most shared reel on the account: an everyday object with a point about YOUR habits.
- The King Is a Toilet (17 Dec, 9:20 am NY): 1,661 views, 15 likes, 3 shares, 20.1 s average watch.
- The Mountain Is Asleep (17 Dec, 1:22 pm NY, under 6 hours): 674 views, 14 likes, 0 shares, 2 saves, 22.2 s average watch (best watch time so far).
- Still a hint and not a rule: the town videos hold people longer (20-22 s), but the fridge got the shares. Give people one line they recognise from their own life and would send to a friend.
- 17 Dec 7 pm run: no post, two were already out that day in New York time. town04 goes out on 18 Dec, 1 pm NY.

## Numbers (18 Dec, 7 pm New York)
- Nobody Leaves Without a Goodbye (18 Dec, 1:24 pm NY, under 6 hours): 1,459 views, 14 likes, 0 comments, 0 shares, 0 saves, 28.1 s average watch (best watch time so far, the video is 32.9 s).
- Windsor returned no rows for the fridge, toilet, mountain and phone-charger reels this time, so their numbers could not be updated.
- Hint so far: the town videos keep getting watched almost to the end, but shares and comments stay near zero. The either/or caption question is not pulling comments yet; the next scripts need one line people would send to a specific friend ("this is you").
- 18 Dec 7 pm run: no post, two were already out that day in New York time (town04 went early on the owner's request). town06 goes out on 19 Dec, 1 pm NY. No new video made, because town06 is still waiting.

## Numbers (19 Dec, 1 pm New York)
- Nobody Leaves Without a Goodbye (town05, about 24 hours): 1,505 views, 1,078 reach, 16 likes, 0 comments, 0 shares, 0 saves, 29.8 s average watch on a 32.9 s video.
- Windsor again returned no rows for the fridge, toilet, mountain and phone-charger reels.
- Still the same picture: people watch the town videos almost to the end, but nobody shares or comments. town07 tries a relatable everyday line ("you too" to the waiter) plus a "tag the friend who does this" caption.

## Numbers (19 Dec, 7 pm New York)
- Nobody Is Allowed to Lie (town06, about 6 hours): 1,496 views, 1,189 reach, 7 likes, 0 comments, 0 shares, 0 saves, 14.8 s average watch on a 31.1 s video. Watch time halved compared with town05 (29.8 s).
- Nobody Leaves Without a Goodbye (town05, about 30 hours): 1,506 views, 16 likes, 0 shares, 29.8 s average watch.
- Hint, not a rule: town05 opened on a burning house and a clear ticking problem; town06 opened on a guy being launched for saying "I'm fine" and the barber's question came later. Keep the urgent problem and the ticking counter in the first 5 seconds. town08 does: the bus countdown appears at 3 s.
- Shares and comments are still zero on every town video.

## Ideas (use each once; invent better ones)
- Farting is illegal, and Kevin just ate nine tacos. The duck cop hunts for whoever did it; the blast launches him.
- There is a giant duck nobody is allowed to look at. Kevin looks.
- The floor is everyone's enemy: they all live on furniture. Kevin drops his phone.
- Everyone has to high-five the mayor. Kevin's hand is stuck in a jar of pickles.
- Nobody is allowed to say "Steve". Kevin's new neighbour introduces himself.
- The town votes on everything. Kevin wants to leave a party.
- Everyone's best friend is a brick. Kevin builds a wall.
- Everyone must reply "you too". The waiter says enjoy your meal, the duck says you're under arrest.
- Nobody has ever pressed the red button, and nobody knows what it does. Kevin leans on it.
- The whole town shares one brain cell, on a rota. Today is Kevin's day and he lost it.
- Nobody is allowed to say "no". Kevin is being asked to help someone move house... the house itself.
- Every text must be answered within 3 seconds or the phone explodes. Grandma types with one finger.
- The town only has one chair, and it's musical chairs every time the music plays. Kevin's legs are asleep.
- Everyone has to wear the same outfit as the mayor. The mayor is the duck.
- Every group chat message must be read out loud in the town square. Grandma just learned voice notes.
- "Reply all" is the law: whatever you say to one person, you say to everyone. Kevin needs to tell one neighbour he broke their lawnmower.
- Nobody can leave a shop without buying something. Kevin went in to ask for directions.
- (used in town09) Every "we should hang out sometime" is legally binding.
- The last person to touch the remote has to watch whatever is on, forever. Grandma hands Kevin the remote.
- Whoever says "last one there is a rotten egg" turns into one. Kevin is very slow.
- (used in town10) If you wave back at someone who wasn't waving at you, you have to move in with them.
- The town's group photo is retaken until everyone's eyes are open. Kevin blinks when he is nervous.
- Whoever leaves the group chat gets exiled to the actual desert. Kevin just got added to Grandma's 'FAMILY 2 (REAL)' chat.
- Every "one sec" must last exactly one second, or you go to duck jail. Kevin is in the shower.
- You must laugh at every dad joke within 2 seconds. Kevin's dad is the fridge.
- The last person to reply "lol" has to pay for everything. Kevin's phone is on 1% again.
- (used in town11) Whoever says "I'm 5 minutes away" has to arrive in exactly 5 minutes, or the duck tows their house.
- Every "no worries" turns into an actual worry that follows you around. Kevin says it 40 times at work.
- If you walk into a room and forget why, you have to live in that room. Kevin went to the kitchen.
- Pressing the elevator button twice makes it come faster, and the whole town does it. Kevin is stuck between floors with the Toilet.
- Every "I'm on my way" text starts a real race against everyone who ever sent one. Kevin hasn't left the pile.
- Saying "I'm five minutes away" again resets your clock, so the whole town has been five minutes away for a year. The duck finally checks.
- Whoever says "let me know if you need anything" has to do the next thing you ask. Kevin says it to the Mountain.
- Every "I'll just rest my eyes for five minutes" puts you to sleep for exactly five years. Grandma says it at dinner.
- (used in town12) If you walk into a room and forget why, you have to live there.
- (used in town13) Don't answer a text in three seconds and your phone explodes.
- (used in town14) If you don't laugh at a joke within two seconds, the floor eats you.
- (used in town15) Nobody takes the last slice.
- (used in town16) The town photo is retaken until everybody's eyes are open.
- (used in town17) Every argument is settled with rock paper scissors, even in court.
- (used in town18) The face you make when you open a present stays on for a year.
- (used in town19) Nobody is allowed to hang up first (whoever does gets hung up on the washing line).
- Whoever says "I'll sleep when I'm dead" doesn't sleep until then. Kevin says it on day one of a new job.
- Every "sorry, you're breaking up" makes you actually break into pieces. Kevin uses it to escape Grandma's calls.
- If you hit snooze, the alarm clock moves in with you and gets louder every day. Kevin has hit it 2,417 times.
- Whoever says "I'll just have a bite of yours" has to give a bite of themselves back. Grandma just took a bite of Kevin's sandwich.
- If you say "I'm not even that tired" you are not allowed to sleep until you prove it. Kevin says it at 3 am.
- Everyone must split the bill exactly evenly, to the crumb. Kevin only had water.
- Whoever says "I'll be quick" in the shower has a stopwatch duck in there with them.
- Everyone underground has to tell one joke to get back up, and the duck judges. Kevin only knows the chicken one.
- Whoever says "no offence, but" gets launched by their offence. Grandma says it before every sentence.
- If you say "I'm fine" while not fine, a giant FINE sign follows you around. Kevin is very not fine.
- Every "I'll be there in a sec" summons a sec, a small furious creature. The Fridge says it to his son 40 times a day.
- If you leave someone on "seen", they physically appear behind you. Kevin has 2,417 unread.
- Whoever says "quick question" has to ask a quick question: one word, or the duck tows the question. The Fridge has one for Kevin.
- Everyone must leave a voice note instead of texting, and voice notes play out loud from every phone in town. Grandma's is 11 minutes long.
- The town's only job is Head of Jobs, and the Fridge won't retire. Kevin tries to get him fired.
- If you say "I'll do it tomorrow", tomorrow never comes for you: you live the same day forever. Kevin has a dentist appointment.
- Whoever replies "k" has to wear a giant K costume for a week. Grandma replies "k." with a full stop.
- Whoever says "I'm not even hungry" has to watch everyone else eat, from a chair on the roof. Kevin smells Grandma's cooking.
- If you say "after this one" you must stop after that one, or the episode keeps playing in real life. Kevin is on episode 400.
- Every "I'm almost done" adds an hour to whatever you're doing. Kevin is almost done in the shower.
- The person who says "we should do this more often" has to host it every week. Kevin lives in the street.
- Whoever says "I'll split it with you" has to split it with the whole town, to the crumb. Kevin bought one grape.
- Every "I'm not mad" makes you physically steam. Grandma has been not mad since 1974.
- If you say "it's not a big deal", it grows into a big deal you have to carry. Kevin broke the duck's mirror.
- Whoever reads the group chat last has to plan the next party. Kevin's phone is under a rock.
- Every present must be re-gifted within a day, so the same fruitcake has gone round the town since 2009. Kevin finally gets it back.
- Whoever says "I'm full" has to prove it with a stamp from the duck, or eat another plate. Grandma is cooking.
- New Year's resolutions are legally binding. Kevin said "this year I'll say yes to everything".
- If you put your shopping trolley back, everybody claps, forever. Kevin is in a hurry.
- Every "happy new year" you say before midnight resets the clock. The whole town is stuck on 11:59.
- Whoever says "I'm just looking" in a shop has to stay and look forever; the shop assistant is the duck. Kevin came in out of the rain.
- Every "sorry, can you say that again?" makes the other person say it louder, and it stacks. Kevin asked three times and the whole town is deaf.
- If you take the last sip and put the carton back in the fridge, the carton moves into your bed. The Fridge keeps count.
- Whoever says "I'll walk you out" has to walk them all the way home, and then they walk you back. Grandma lives across town.
- Returns day: anything you return comes back angrier. Kevin returns the sweater of Grandma's face (town18).

- (used in town20) Every time you hit snooze, your alarm clock doubles in size.
- Whoever says "I'm up!" while still in bed has to get up and do a lap of the whole town. Grandma hears Kevin say it.
- If you say "I'll go to bed early tonight", the bed comes to collect you at 8 pm. Kevin is out for dinner.
- Every "I'll just check my phone for a second" freezes you for an hour; the town is full of frozen people. Kevin needs to cross the road.
- Whoever leaves one sock in the washer has to marry the other sock. The Washer runs the ceremony.
- (used in town21) You have to wait thirty minutes after eating before you go in the water.
- Whoever says "I'll just have one" at a buffet has to have exactly one of everything. Grandma brought the buffet.
- Every "are we there yet?" adds a mile to the trip. Grandma is driving, Kevin is in the boot with the Toilet.
- If you lick the spoon, you have to lick every spoon in town. Grandma is baking for 2,417 people.
- Whoever says "I'm not even cold" has to prove it in the town pool, which is now empty (town21). Kevin is in shorts.
- New Year's countdown: whoever is off by one second has to start the year again. Kevin's watch is two seconds slow.
- (used in town22) If you push a door that says PULL, the door pushes back.
- (close to town24, skip) Whoever presses the elevator button twice makes it come twice as fast.
- Every "I'm just looking" in a shop locks you in until you buy something. The shop assistant is the duck; Kevin only has a coupon.
- If you say "we're almost there" and you're not, the road gets longer. Grandma is navigating.
- Whoever puts an empty box back in the fridge has to live in the box. The Fridge keeps count.
- (used in town23) You only get two "whats"; the third time you have to say yes.
- (used in town24) The more times you press a button, the faster it works.
- Whoever says "I'll be right back" has to be back in exactly one minute, or the duck rents out their spot. Kevin is in the queue for the only toilet.
- Every "no offence" is weighed by the duck; over a kilo and it lands on you. Grandma reviews Kevin's cooking.
- If you say "I'm not even that full", Grandma gets to fill you until you are. The duck holds the scale.
- The town gym: whoever says "new year, new me" is replaced by a new them, and the old one has to move out. Kevin says it on 1 January.
- Whoever says "I'm on my way" while still in bed is teleported halfway, in whatever they are wearing. Kevin is in the bath again.
- Every time you say "it's fine" about a mess, the mess doubles. Grandma spilt tea on Kevin's sleeping bag.
- Whoever hits "reply all" has to say it out loud to the whole town through the duck's megaphone. Kevin meant to reply to Grandma only.
- If you tap your pockets for keys, phone and wallet and one is missing, you have to go back for it, wherever you are. Kevin is on a plane.

## How to build an episode
The duck is hard to understand on short words with hard consonants: "Take a ticket" came out as mush, "Take a number" was clear. Run the speech check BEFORE the long render.

Speech check that works offline: `pip install pocketsphinx`, slow each line back down by its cast pitch, then transcribe. Give a line `speed` in script.json if it comes out too fast.

Everything is in `engine/`. Copy `episodes/town02` as the template.
1. `cd huss/engine && npm i` (three.js 0.170.0). `pip install --break-system-packages kokoro-onnx soundfile scipy opencv-python-headless`. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/.
2. `episodes/epNN/script.json`: lines (`who`, `text` on screen, optional `say` for the voice, `gap` after it), `huss` lines (`n` hits of 0.21 s, `crowd`), `sfx`, `music_off`. Write swear words normally. Put CAPS only in `text`, not in `say`.
3. `python3 engine/audio.py episodes/epNN <kokoro.onnx> <voices.bin>` makes `build/mix.wav` and `build/timing.json`.
4. `episodes/epNN/shots.js`: one function per line id. `world.js` has the characters, `street()`, `room()`, dust, signs, the meter and captions. New characters: extend `Char` and add a voice to cast.json.
5. `node engine/render.mjs episodes/epNN still <dir> 0,1.5,3,...` then `python3 engine/sheet.py <dir> sheet.png 9`. LOOK at it. Check every line once and every cut.
6. `nohup node engine/render.mjs episodes/epNN full episodes/epNN/build/v.mp4 &` takes about 9 minutes, so run it in the background. Mux with `ffmpeg -i v.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest`.

Framing: faces between y=350 and y=1250, captions at y=1400 (set `TM.capY` when they would cover a sign or a face), meter at y=205. Camera fov 38: distance 6-8 is a close-up, 10-12 full body, 14-17 a group.

Blocky-town tools (world.js, see episodes/town01): `Blocky` avatars, `townies(n)`, `bigTown()`, name tags (`st.tag`), the town counter (`st.board`), and `Sim`, a Rapier physics world with ragdolls that is simulated once and played back. `npm i` in engine/ also installs Rapier. Also: `Phone`, `cable()` (re-hung every frame), `aim(arm,x,y,z)` (point any arm), `buzz` and `beep` sounds, `Mountain`, `pillowFeet(c)`, `shush(c)` (hand over the mouth), an `echo:1` flag on a script line (its last word bounces four times) and the `hic` sound. Re-render only some frames: `render.mjs <ep> full out.mp4 228-262`.

## Numbers (20 Dec, 1 pm New York)
- You Have to Say You Too (town07, about 18 hours): 1,994 views, 1,373 reach, 24 likes, 0 comments, 0 shares, 21.8 s average watch. Best town video so far for views and likes.
- Nobody Is Allowed to Lie (town06, about 24 hours): 1,499 views, 7 likes, 0 shares, 14.8 s average watch.
- Nobody Leaves Without a Goodbye (town05): 1,508 views, 16 likes, 0 shares, 29.8 s average watch.
- Hint, not a rule: the everyday-habit premise ("you too" to the waiter) got the most views and likes, so town08 (the little jog) and town09 ("we should hang out sometime") stay with habits everybody has. Shares and comments are still zero on every town video.

## Numbers (20 Dec, 7 pm New York)
- You Have to Hold the Door (town08, about 6 hours): 1,741 views, 1,225 reach, 32 likes, 0 comments, 0 shares, 1 save, 20.5 s average watch on a 38.3 s video. Most likes of any town video so far, in only 6 hours.
- You Have to Say You Too (town07, about 24 hours): 1,994 views, 24 likes, 0 shares, 21.8 s average watch.
- Hint, not a rule: everyday-habit premises (the little jog, "you too") keep winning likes. Shares and comments are still zero; town10 adds a clear either/or in the caption tied to a habit almost everybody has (waving back at a stranger).

## Numbers (21 Dec, 1 pm New York)
- You Have to Hang Out Sometime (town09, about 18 hours): 1,662 views, 1,229 reach, 20 likes, 0 comments, 1 share, 1 save, 21.7 s average watch on a 41.4 s video. First share on a town video in days.
- You Have to Hold the Door (town08, about 24 hours): 1,751 views, 1,227 reach, 32 likes, 0 comments, 0 shares, 1 save, 20.4 s average watch.
- Hint, not a rule: every-day habit premises hold at 1,600-2,000 views and 20-32 likes; watch time sits at 20-22 s. town11 keeps the habit angle (texting "5 min away" from the bath, waiting in the car so you're not early), opens on a towed house with furniture falling out, and puts a ticking ETA counter on screen from 5 s.

## Numbers (21 Dec, 7 pm New York)
- If You Wave Back, You Move In (town10, about 6 hours): 1,622 views, 1,234 reach, 8 likes, 0 comments, 0 shares, 0 saves, 15.9 s average watch on a 33.1 s video. Views held but likes and watch time dropped.
- You Have to Hang Out Sometime (town09, about 24 hours): 1,662 views, 20 likes, 1 share, 1 save, 21.7 s average watch.
- You Have to Hold the Door (town08, about 30 hours): 1,751 views, 32 likes, 1 save, 20.4 s average watch.
- Hint, not a rule: town10 opened on a stranger's furniture flying across the street before Kevin's problem was clear; town08 and town09, which got the most likes, opened on a habit in one picture. town12 opens on one picture (a man stamped LIVES HERE NOW in a closet) and Kevin's problem (his pile is on fire) by 5 s.

## Numbers (22 Dec, 1 pm New York)
- You Have to Be Exactly Five Minutes Away (town11, about 18 hours): 1,879 views, 1,211 reach, 15 likes, 0 comments, 0 shares, 1 save, 23.4 s average watch on a 38 s video. Best watch time since town05.
- If You Wave Back, You Move In (town10, about 24 hours): 1,637 views, 8 likes, 0 shares, 15.8 s average watch.
- Hint, not a rule: town11 put the ticking ETA counter on screen right away and kept the habit angle; it held people longest of the recent videos. town13 runs a 3-second REPLY IN countdown from frame 1 and stacks texting habits everybody has ("love you, bye", the thumbs up, Grandma in the family chat). Shares and comments are still zero.

## Numbers (22 Dec, 7 pm New York)
- If You Forget Why You Walked In (town12, about 6 hours): 317 views, 240 reach, 2 likes, 0 comments, 0 shares, 0 saves, 17.7 s average watch on a 36 s video. Far below every other town video at 6 hours (1,500-1,750), possibly slow distribution today or Windsor's data lagging; check again tomorrow before reading anything into it.
- You Have to Be Exactly Five Minutes Away (town11, about 24 hours): 1,879 views, 15 likes, 0 shares, 1 save, 23.4 s average watch.
- If You Wave Back, You Move In (town10, about 30 hours): 1,637 views, 8 likes, 0 shares, 15.8 s average watch.
- town13 posted at 6:54 pm NY. town14 keeps a habit everybody has (fake laughing at the boss) and a 2-second countdown in frame 1.

## Numbers (23 Dec, 1 pm New York)
- If You Don't Answer in Three Seconds (town13, about 18 hours): 1,594 views, 1,223 reach, 20 likes, 0 comments, 1 share, 1 save, 20.9 s average watch.
- If You Forget Why You Walked In (town12, about 24 hours): 1,371 views, 1,018 reach, 21 likes, 0 comments, 1 share, 18.0 s average watch. It caught up after the slow start seen at 6 hours.
- If You Wave Back (town10): 1,638 views, 8 likes. Exactly Five Minutes (town11): 1,879 views, 15 likes, 23.4 s.
- Hint, not a rule: views sit at 1,400-1,900 and likes at 15-30; town12 and town13 each got a share. town15 goes for the most universal food habit (the last slice) with a "tag the friend who says no, YOU have it" caption.

## Numbers (23 Dec, 7 pm New York)
- If You Don't Laugh in Two Seconds (town14, about 6 hours): 435 views, 319 reach, 2 likes, 0 comments, 0 shares, 0 saves, 17.6 s average watch. Slow at 6 hours, like town12 (317 at 6 hours, which then caught up to 1,371); check again tomorrow.
- If You Don't Answer in Three Seconds (town13, about 24 hours): 1,594 views, 1,223 reach, 20 likes, 1 share, 1 save, 20.9 s average watch.
- If You Forget Why You Walked In (town12, about 30 hours): 1,371 views, 21 likes, 1 share, 18.0 s average watch.
- town15 (the last slice) posted at 6:53 pm NY. town16 goes for a habit almost everybody has (someone always blinks, "one more!") plus a real fact people tag friends with (sneezing at bright light), and opens on the whole town in one picture with a flash and the hook in the first 2 seconds.

## Numbers (24 Dec, 1 pm New York)
- Nobody Takes the Last Slice (town15, about 18 hours): 1,608 views, 1,068 reach, 10 likes, 0 comments, 0 shares, 0 saves, 21.3 s average watch.
- If You Don't Laugh in Two Seconds (town14, about 24 hours): 607 views, 439 reach, 3 likes, 0 shares, 18.8 s average watch. Unlike town12, it did not catch up after the slow start.
- If You Don't Answer in Three Seconds (town13): 1,594 views, 20 likes, 1 share. Forget Why You Walked In (town12): 1,371 views, 21 likes, 1 share.
- town16 (the photo retakes) posted at 12:54 pm NY. Hint, not a rule: views hold at 1,400-1,900 for most town videos, watch time 18-23 s, shares and comments stay near zero. town17 goes for a game everybody has played and argued about ("on shoot or after shoot?", "best of three!") and puts that question in the caption, since an either/or that people already fight about in real life may finally pull comments.

## Numbers (24 Dec, 7 pm New York)
- We Retake the Photo Until Everybody's Eyes Are Open (town16, about 6 hours): 1,520 views, 1,061 reach, 21 likes, 0 comments, 0 shares, 0 saves, 18.1 s average watch. Same range as the other town videos at 6 hours.
- Nobody Takes the Last Slice (town15, about 24 hours): 1,608 views, 10 likes, 0 shares, 21.3 s. If You Don't Laugh in Two Seconds (town14): 611 views, 3 likes.
- town17 (rock paper scissors court) posted at 6:53 pm NY. town18 goes out on Christmas Day, so it is a Christmas habit nearly everybody shares (faking the smile at a bad present, Grandma's same gift every year) with a "tag the friend whose grandma..." caption; a holiday that everyone is living that day may finally pull shares.
