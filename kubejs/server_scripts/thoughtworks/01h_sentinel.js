// Thoughtworks ch1: the Rusted Sentinel (Greyson 2026-12-17: ch1 exploration item with a clue, plus a small elite boss).
// Flow: a Survey Marker turns up in abandoned mineshaft chests (loot modifier survey_marker, 40% per chest on the vanilla mineshaft table only; Repurposed Structures shafts import it from there, so listing them too rolls twice). Using it on
// a block summons Elias's Rusted Sentinel (a husk with absolute stats and two buffs). Its loot table drops the Sentinel's
// Escapement, which the Ring Cradle's Ring I recipe needs (01_cogs_and_candles.js). Killing it unlocks the advancement
// thoughtworks:quest/sentinel_slain for the killer and online team mates (bookkeeping only). Markers stop dropping for a player once their team's Forge has finished Stage I (quest/ring1_made, synced below).
// Apotheosis elites cannot be summoned on demand (spawn weights only), so this one is scripted.
var TW_W_HP = 120
var TW_W_MAXMULT = 3.0

function twsTeamMembers(player) {
  try {
    var api = Java.loadClass('dev.ftb.mods.ftbteams.api.FTBTeamsAPI').api()
    if (api != null && api.isManagerLoaded()) {
      var team = api.getManager().getTeamForPlayer(player).orElse(null)
      if (team != null) return team.getOnlineMembers()
    }
  } catch (err) { console.warn('[ch1] FTB Teams lookup failed: ' + err) }
  return [player]
}

// Summons the Sentinel at (x, y, z) for `player`; returns false (with a message) when it cannot.
function twSummonSentinel(player, level, x, y, z) {
  if (String(level.dimension) != 'minecraft:overworld') {
    player.tell(Text.gray("The marker is cold. Elias drew this one for the Overworld."))
    return false
  }
  // needs open air: 3 free blocks above the spot, or it could be suffocated for a free drop
  for (var a = 0; a < 3; a++) {
    var blk = level.getBlock(Math.floor(x), Math.floor(y) + a, Math.floor(z))
    if (!String(blk.id).endsWith('air')) {
      player.tell(Text.gray('Not here. The Sentinel needs open air to stand up in. Find open ground.'))
      return false
    }
  }
  // one Sentinel at a time near the spot
  var near = level.getEntitiesWithin(AABB.of(x - 48, y - 24, z - 48, x + 48, y + 24, z + 48))
  for (var i = 0; i < near.length; i++) {
    if (near[i].tags.contains('tw_sentinel')) {
      player.tell(Text.gray('The Sentinel is already awake. Deal with it first.'))
      return false
    }
  }
  // +50% HP per extra player within 64 blocks (same rule as chapter bosses), max 3x
  var others = 0
  level.server.players.forEach(function (o) {
    if (o != player && o.distanceToSqr(player) < 64 * 64) others++
  })
  var hp = Math.round(TW_W_HP * Math.min(TW_W_MAXMULT, 1 + 0.5 * others))
  var nbt = '{CustomName:\'{"text":"The Rusted Sentinel","color":"gold"}\',CustomNameVisible:1b,PersistenceRequired:1b,Glowing:1b,' +
    'Tags:["tw_sentinel"],DeathLootTable:"thoughtworks:sentinel_escapement",Health:' + hp + 'f,' +
    'attributes:[{id:"minecraft:generic.max_health",base:' + hp + '},{id:"minecraft:generic.attack_damage",base:2},' +
    '{id:"minecraft:generic.armor",base:0},{id:"minecraft:generic.knockback_resistance",base:0.6}],' +
    'active_effects:[{id:"minecraft:speed",amplifier:0,duration:-1,show_particles:0b}],' +
    'ArmorItems:[{id:"minecraft:iron_boots",count:1},{id:"minecraft:iron_leggings",count:1},{id:"minecraft:iron_chestplate",count:1},{id:"minecraft:iron_helmet",count:1}],' +
    'HandItems:[{id:"minecraft:iron_sword",count:1},{}],ArmorDropChances:[0f,0f,0f,0f],HandDropChances:[0f,0f]}'
  level.server.runCommandSilent('summon minecraft:husk ' + x + ' ' + y + ' ' + z + ' ' + nbt)
  level.server.runCommandSilent('playsound minecraft:block.anvil.destroy block @a ' + x + ' ' + y + ' ' + z + ' 1 0.6')
  level.server.runCommandSilent('particle minecraft:smoke ' + x + ' ' + (y + 1) + ' ' + z + ' 0.4 0.8 0.4 0.02 40 force')
  player.tell(Text.gold('Gears grind under the ground. Something old stands up.'))
  return true
}

BlockEvents.rightClicked(function (event) {
  var player = event.player
  if (player == null || String(event.hand) != 'MAIN_HAND') return
  var held = player.mainHandItem
  if (held.id != 'thoughtworks:survey_marker') return
  var p = event.block.pos
  if (twSummonSentinel(player, event.level, p.x + 0.5, p.y + 1, p.z + 0.5) && !player.creative) held.shrink(1)
  event.cancel()
})

EntityEvents.death(function (event) {
  var e = event.entity
  if (e == null || !e.tags.contains('tw_sentinel')) return
  var src = event.source.actual
  if (src == null || !src.isPlayer()) return
  twsTeamMembers(src).forEach(function (m) {
    m.unlockAdvancement('thoughtworks:quest/sentinel_slain')
    m.tell(Text.gold('The Sentinel stills. Something clockwork rolls out of the wreck.'))
  })
})

// The Sentinel only dies to a fight: ignore suffocation, falling, lava, fire and drowning.
EntityEvents.beforeHurt(function (event) {
  var e = event.entity
  if (e == null || !e.tags.contains('tw_sentinel')) return
  var id = ''
  try { id = String(event.source.type().msgId()) } catch (err) { try { id = String(event.source.getType()) } catch (err2) {} }
  if (id == 'inWall' || id == 'fall' || id == 'lava' || id == 'inFire' || id == 'onFire' || id == 'drown' || id == 'cramming' || id == 'fallingBlock') event.cancel()
})

// Quest audit H-03: the marker stops dropping once the team's Forge has FINISHED Stage I. A finished ring can't be taken out;
// an installed one can, and losing it then left a solo player unable to find another marker.
function twSyncRingMade(player) {
  if (player == null || player.server == null) return
  try {
    var WorldState = Java.loadClass('dev.greyson.greymatter.team.WorldState')
    var Teams = Java.loadClass('dev.greyson.greymatter.team.Teams')
    var done = WorldState.get(player.server).peek(Teams.teamOf(player)).forgeCompleted >= 1
    var cmd = 'advancement ' + (done ? 'grant ' : 'revoke ') + player.username + ' only thoughtworks:quest/ring1_made'
    player.server.runCommandSilent(cmd)
  } catch (err) { console.warn('[ch1] ring1 sync failed: ' + err) }
}
PlayerEvents.loggedIn(function (event) { twSyncRingMade(event.player) })
PlayerEvents.inventoryChanged('thoughtworks:cortex_create', function (event) {
  twsTeamMembers(event.player).forEach(function (m) { twSyncRingMade(m) })
})
// Team changes and offline team mates catch up here (once a minute).
PlayerEvents.tick(function (event) {
  if (event.player.age % 1200 == 0) twSyncRingMade(event.player)
})

// Attack: base is 2 because the iron sword it holds adds 5, for 7 in total (base 7 read as 12; combat test 2026-12-25).
// Fable ch1 audit N4/N5 (2026-12-21). Armor: base is 0 because the iron set it wears already adds 15 (base 12 read as 27).
// Water: a husk held under water turns into a plain zombie and loses its tag and loot table, so the tagged one never converts.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingConversionEvent$Pre', function (event) {
  var e = event.getEntity()
  if (e == null || !e.getTags().contains('tw_sentinel')) return
  event.setConversionTimer(600)
  event.setCanceled(true)
})
