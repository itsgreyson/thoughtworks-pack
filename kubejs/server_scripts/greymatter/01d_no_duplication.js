// No unapproved duplication (Greyson, 2026-12-07): "we've given the player the ability to duplicate already, so any
// methods we haven't discussed can be removed." Approved and kept: Mystical Agriculture (Infusion Altar + knowledge),
// Productive Bees, Hostile Neural Networks, Replication (ch13 niche), Env Tech void miner (knowledge filter),
// Apotheosis spawners and their upgrade runes (Greyson: upgrading is allowed).
// Removed here: every other mob/item cloner. Placed blocks are not touched (the world resets at release).
ServerEvents.recipes(event => {
  var gone = [
    'industrialforegoing:mob_duplicator',     // IF: clones captured mobs from essence
    'modern_industrialization:replicator',    // MI: copies any item from UU matter
    'enderio:powered_spawner',                // EnderIO: spawns any soul-vial mob from power
    'draconicevolution:stabilized_spawner',   // DE: upgraded spawner for any mob soul
    'evilcraft:spirit_furnace',               // EvilCraft: mob drops from a boxed spirit
    'evilcraft:spirit_reanimator',            // EvilCraft: spawn eggs from a boxed spirit
    'mob_grinding_utils:entity_spawner',      // MGU: spawner from a captured mob
    'mob_grinding_utils:spawner_upgrade_width',
    'mob_grinding_utils:spawner_upgrade_height',
    'mysticalagriculture:soulium_spawner',    // MA: mob spawner from mob essence (MA niche is raws, not mobs)
    'oritech:spawner_controller_block',       // Oritech: spawner multiblock for any caged mob
    'oritech:spawner_cage_block',
    'pneumaticcraft:pressurized_spawner',     // PNC: spawner copied from a real spawner's core
    'pneumaticcraft:spawner_extractor',
    'pneumaticcraft:spawner_core',
    'ars_additions:source_spawner',           // Ars Additions: source-fuelled spawner for any jarred mob (Greyson: remove)
    'reliquary:alkahestry_tome',              // Reliquary Alkahestry: redstone charge -> more diamonds/nether stars (Greyson: remove)
    'reliquary:alkahestry_altar'
  ]
  gone.forEach(id => event.remove({ output: id }))
  // Reliquary: mob charm fragments + egg -> spawn egg (a spawn egg retypes any spawner)
  event.remove({ type: 'reliquary:fragment_to_spawn_egg' })
  event.remove({ type: 'ars_additions:source_spawner' })
  event.remove({ id: /^reliquary:alkahestry\// })
  // Kept on purpose (Greyson): Ars Drygmy (early-game mob-drop alternative); Cataclysm Boss Respawner (no recipe, found
  // in boss arenas; the practical way to refight a boss for boss data models).
})
