// PROTOTYPE - NOT FOR PRODUCTION
// Question: is timing pattern drops on a live, ticking Life board fun for a whole run?
// Date: 2026-11-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The board ----
  tick_rate: { value: 1.5, min: 1, max: 15, step: 0.5 },        // generations a second; double-rate cells resolve twice as often
  fight_time: { value: 75, min: 20, max: 240, step: 5 },      // seconds a fight lasts
  boss_time: { value: 100, min: 20, max: 300, step: 5 },      // seconds the boss fight lasts
  board_small_rows: { value: 2, min: 0, max: 7, step: 1 },     // map rows fought on the small board (56x26 spaces)
  board_medium_rows: { value: 2, min: 0, max: 7, step: 1 },    // rows after those on the medium board (70x33); the rest are large (80x38)
  home_radius: { value: 5, min: 2, max: 10, step: 1 },        // cells of land each side starts with around its home
  end_banner_time: { value: 3, min: 1, max: 8, step: 0.5 },   // seconds the result of a fight stays up

  // ---- The meter ----
  meter_max: { value: 100, min: 50, max: 300, step: 10 },
  meter_start: { value: 15, min: 0, max: 100, step: 5 },      // meter at the start of a fight
  meter_per_cell: { value: 0.4, min: 0.05, max: 2, step: 0.05 }, // meter for each space touched for the first time
  meter_steal_mult: { value: 2, min: 1, max: 5, step: 0.5 },  // times more when the space was the other side's
  meter_trickle: { value: 2, min: 0, max: 10, step: 0.5 },    // meter a second with no expansion at all

  // ---- Toughness: the tougher side wins a contested birth ----
  player_tough_start: { value: 1, min: 0, max: 5, step: 0.5 },
  tough_per_win: { value: 1, min: 0, max: 3, step: 0.5 },     // toughness gained with each won fight
  rest_tough: { value: 1, min: 0, max: 3, step: 0.5 },        // toughness gained at a power-up stop, when picked
  power_rate: { value: 0.25, min: 0.05, max: 1, step: 0.05 },  // meter rate gained at a power-up stop, when picked (1 is the starting rate)
  rival_tough_base: { value: 0, min: 0, max: 5, step: 0.5 },
  rival_tough_per_row: { value: 1, min: 0, max: 3, step: 0.5 }, // rival toughness added each row up the map
  elite_tough: { value: 2, min: 0, max: 5, step: 0.5 },       // more for an elite
  boss_tough: { value: 1, min: 0, max: 5, step: 0.5 },        // more for the boss

  // ---- The rival ----
  rival_rate_base: { value: 0.55, min: 0.1, max: 2, step: 0.05 },   // rival meter gain against yours, first row
  rival_rate_per_row: { value: 0.1, min: 0, max: 1, step: 0.05 },  // added each row up the map
  elite_rate: { value: 0.15, min: 0, max: 1, step: 0.05 },
  boss_rate: { value: 0.2, min: 0, max: 1, step: 0.05 },
  telegraph_time: { value: 1.5, min: 0.3, max: 5, step: 0.1 },      // seconds the rival's marker shows before its pattern lands
  ai_gap: { value: 2, min: 0.2, max: 10, step: 0.2 },               // least seconds between rival drops, at rate 1

  // ---- Special effects ----
  fort_time: { value: 25, min: 3, max: 120, step: 1 },        // seconds fortified land cannot be taken over
  fort_radius: { value: 4, min: 1, max: 10, step: 1 },        // cells around a Fortify drop that lock

  // ---- The run ----
  reward_choices: { value: 3, min: 2, max: 3, step: 1 },      // patterns offered after a win
  touch_lift: { value: 4, min: 0, max: 10, step: 1 },          // cells the outline sits above a finger while it aims
  cursor_repeat: { value: 0.07, min: 0.02, max: 0.3, step: 0.01 }, // seconds between cursor moves with an arrow held

  // ---- Patterns: meter cost and base toughness ----
  cost_glider: { value: 20, min: 5, max: 100, step: 1 },   tough_glider: { value: 1, min: 0, max: 8, step: 0.5 },
  cost_sprout: { value: 30, min: 5, max: 100, step: 1 },   tough_sprout: { value: 0, min: 0, max: 8, step: 0.5 },
  cost_line: { value: 12, min: 5, max: 100, step: 1 },     tough_line: { value: 0, min: 0, max: 8, step: 0.5 },
  cost_bulwark: { value: 10, min: 5, max: 100, step: 1 },  tough_bulwark: { value: 3, min: 0, max: 8, step: 0.5 },
  cost_fortify: { value: 35, min: 5, max: 100, step: 1 },  tough_fortify: { value: 2, min: 0, max: 8, step: 0.5 },
  cost_dart: { value: 25, min: 5, max: 100, step: 1 },     tough_dart: { value: 1, min: 0, max: 8, step: 0.5 },
  cost_cruiser: { value: 28, min: 5, max: 100, step: 1 },  tough_cruiser: { value: 2, min: 0, max: 8, step: 0.5 },
  cost_acorn: { value: 40, min: 5, max: 100, step: 1 },    tough_acorn: { value: 0, min: 0, max: 8, step: 0.5 },
  cost_surge: { value: 40, min: 5, max: 100, step: 1 },    tough_surge: { value: 0, min: 0, max: 8, step: 0.5 },
  cost_thorn: { value: 28, min: 5, max: 100, step: 1 },    tough_thorn: { value: 1, min: 0, max: 8, step: 0.5 },
  cost_iron: { value: 18, min: 5, max: 100, step: 1 },     tough_iron: { value: 5, min: 0, max: 8, step: 0.5 },
  cost_swarm: { value: 45, min: 5, max: 100, step: 1 },    tough_swarm: { value: 1, min: 0, max: 8, step: 0.5 },
};
