# Game Brief: Conway's Conquest

## In your words
A rouge lite game, where each level try and take over more space than your opponent on a board. You start with a set of patterns, and each time you win a combat it will allow you to add a new pattern to your arsenal. There is a meter bar that fills as you expand your territory that allows you to set new patterns on spaces you have touched. Some patterns will have speical effects like fortifying (making spaces not able to be taken over) or double rate, where they resolve faster. Slay the spire is a big influence

1. Round: board keeps ticking
2. Collisions: I think each pattern has a base toughness, basically the priority it has over other cells. Early you would start with lower priority, maybe slightly more than opponents, but then it grows as you level
3. Rewards: Lets for now always take one. We may introduce a deck system where you draw patterns from a deck so you would keep your library lean, but thats maybe too much
4. Map: i like the branching map, one of my fav parts of Slay the spire
5. Feel: I want this to be a little more interactive, like it matters when you play. So its a little arcady not pure thought out
6. Look: Lets defer an art style for now, just make it pixel.
7. Length: I would want a run to be eventaully like 10 rounds
8. Slice

After play: This needs to be playable on mobile, did you account for that?
After play: ok lets slow down the lifecycle a little bit. Lets also start with just the glider at first. Lets add a few more levels. Also the starting one should be a bit smaller
After play: ive noticed the rival can place in spaces i own, fix that. Also the rest sights are missleading, it implies that you are regaining health. It should be more like a powerup center, where you can increase your base rate or you can increase your toughness
After play: and i think you can slow it down even more
After play: slow it down even more. I dont like the name. Rename it Conways Conquest
After play: also once you have enough mana for a shape, it should auto select the first one in the list. You should be able to re-order them between rounds
After play: why do the non active squares flicker so much

**Pitch:** A real-time roguelite where your arsenal is Game of Life patterns: drop them at the right moment to outgrow a rival colony, then climb a branching map adding a new pattern after every win.

**Genre:** roguelike deckbuilder on a living cellular-automaton board

**Controls:** mouse. Click a pattern in your arsenal bar (or keys 1-6), R rotates it, click a space you've touched to drop it. Space or Enter confirms. On a phone, held sideways: tap a pattern, press and drag on your land to aim, lift to drop; tap the info box to rotate, tap the clock to pause. *(guessed)*

**Question:** is timing pattern drops on a live, ticking Life board fun for a whole run? *(guessed)*

**Hooks:** patterns are your cards; the board never stops ticking, so when you drop matters as much as where; toughness decides who wins a contested cell.

**Intent:**

## Look and references
- Look: pixel art, with the art style deferred. Dark board, your colony in one bright colour and the rival in a contrasting one, claimed territory as a dim tint of the owner's colour, fortified cells with a bright pixel border, double-rate cells flickering. Chunky pixel UI font. Every figure drawn, no emoji, no plain circles. *(palette guessed)*
- References: Slay the Spire (the branching map, the reward pick, the run's shape); Conway's Game of Life (the rules of the board).
- View: 2D · Camera: static, the board filling the window, arsenal bar and meter along the bottom.

## First minute
The map opens with your first fight lit; you click it. A board appears with your small colony bottom-left and the rival's top-right, already ticking. Your meter fills as your cells touch new spaces. A pattern in your bar lights up when you can afford it; you click it, the legal spaces glow, and you drop a glider aimed at the rival. It crawls across, hits their edge, and because your toughness is a point higher, your cells win the contested births and their border turns your colour. The meter jumps from the new territory, and you can afford the next drop.

## Challenge
The first fight is against a slow rival that barely expands. Real trouble comes at fight three, an elite that drops gliders at your territory and out-toughs your starter patterns unless you time drops into its gaps. A lost fight ends the run and a new run is a new map *(provisional)*. Rival toughness rises each row of the map; yours rises with each win.

## Core loop
- Pick a node on the branching map.
- Fight: the board ticks in real time; expand to fill the meter, spend it to drop patterns on spaces you've touched, and hold more territory than the rival when the timer ends.
- Win: take one of three new patterns into your arsenal and gain toughness. Lose: the run ends.
- Climb to the boss; a new run draws a new map.
- Leads: your words lead the real-time tick and toughness; the deckbuilder leads the run, the map and the rewards; the board leads the rules and the rival's moves.

## Goal & fail state
- Win the run by beating the boss at the top of the map. A fight is won by holding more territory than the rival when its timer runs out; losing any fight ends the run *(provisional)*.

## Features
- [x] A two-colony Life board ticking in real time, with territory claimed by touch
- [x] Toughness: the tougher side wins a contested cell, yours grows with each win
- [x] A meter that fills as you expand and pays for pattern drops on touched spaces
- [x] A starting arsenal of just the Glider, 11 more to win, including Fortify and Double rate
- [x] A branching map of 7 rows: fights, elites, power-up stops, and a boss; the first levels on a smaller board
- [x] 3 rival kinds plus the boss, each playing differently (turtle, raider, sprawler) *(guessed)*
- [x] Pick one of three patterns after each win, always taking one
- [x] Playable on a phone held sideways, by touch alone
- [x] A pattern can only be set where every cell of it is on your own land, for you and the rival alike
- [x] With nothing in hand, the first pattern in your list that the meter can pay for is picked for you; the list is re-ordered on the map
- [x] The rival shows a marker where its next pattern will land, a beat before it does *(guessed)*

## Your systems
- patterns as an arsenal · in the slice
- territory meter · in the slice
- toughness that grows as you level · in the slice
- special effects (fortify, double rate) · in the slice
- branching map · in the slice
- power-up stops: raise your base rate or your toughness · in the slice
- a deck you draw patterns from · later

## Keep
-

## Avoid
- Slay the Spire's name, art, characters and UI

## Out of scope
- a deck you draw patterns from, with removal to keep it lean: change it after play
- a full 10-round run: change it after play
- a final art style: change it after play
- a shop: add it as a feature
- written events with choices: add it as a feature
- several characters, each with its own patterns: grow it
- patterns unlocked over many runs: grow it

## Build order
1. The slice: one fight on a ticking board with the meter, pattern drops, toughness and a timer, won on territory and lost the same way.
2. The rival's three play styles and the boss.
3. The map, the reward pick and toughness growth, joined into a run.
4. Fortify, Double rate and the other special patterns.

---
**Kill condition:** if dropping patterns still feels like watching rather than playing after two tuning rounds of tick speed and meter cost. *(guessed)*

**Who it's for / what they feel:** Slay the Spire fans who want their build to play out live, feeling clever when a well-timed pattern cracks a rival's border. *(guessed)*

**Games you love / don't:** Love Slay the Spire (the branching map is a favourite part).
