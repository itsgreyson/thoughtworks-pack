// Thoughtworks ch0 "The Awakening": real server-side checks for the quest book, the Forge's first meal, and the Nature's Compass.
// Quest tasks use thoughtworks:quest/* advancements (criterion "reached", trigger minecraft:impossible) that this script unlocks:
//   in_party      the player is in a PARTY team (not just their own personal team): checked every 5 s
//   forge_placed  the player placed a Forge core
//   forge_fed     the team fed the Forge its diamonds
//   forge_briefed the player sneak-used the Forge with an empty hand (reads the Forge Brief)
// Nature's Compass has no recipe: the Forge hands it out when it has been fed (TW_FEED diamonds, once per team; every
// team member who has none in their inventory can take one by right-clicking the Forge with an empty hand, also to replace a lost one).
var TW_FEED = 3
var TW_FEED_KEY = 'tw_ch0_forge_feed'
var TW_COMPASS = 'naturescompass:naturescompass'

function twTeam(player) {
  try {
    var api = Java.loadClass('dev.ftb.mods.ftbteams.api.FTBTeamsAPI').api()
    if (api != null && api.isManagerLoaded()) {
      var team = api.getManager().getTeamForPlayer(player).orElse(null)
      if (team != null) return { key: String(team.getId()), party: team.isPartyTeam(), members: team.getOnlineMembers() }
    }
  } catch (err) { console.warn('[ch0] FTB Teams lookup failed: ' + err) }
  return { key: String(player.uuid), party: false, members: [player] }
}

function twAdv(player, name) {
  player.unlockAdvancement('thoughtworks:quest/' + name)
}

// ---- no crafting Nature's Compass: the Forge gives it
ServerEvents.recipes(function (event) {
  if (Platform.isLoaded('naturescompass')) event.remove({ output: TW_COMPASS })
})

// ---- team check: in a party team (server side, not a checkmark)
ServerEvents.tick(function (event) {
  if (event.server.tickCount % 100 != 0) return
  event.server.players.forEach(function (player) {
    if (player.persistentData.getBoolean('tw_ch0_party')) return
    if (twTeam(player).party) {
      player.persistentData.putBoolean('tw_ch0_party', true)
      twAdv(player, 'in_party')
    }
  })
})

// ---- placing the Forge
BlockEvents.placed('thoughtworks:cortex_forge', function (event) {
  if (event.entity != null && event.entity.isPlayer()) twAdv(event.entity, 'forge_placed')
})

// ---- feeding the Forge, and taking the compass
function twFeedState(server) {
  var all = server.persistentData.getCompound(TW_FEED_KEY)
  server.persistentData.put(TW_FEED_KEY, all)
  return all
}

function twOwned(block, team) {
  // the core claims an unowned Forge for whoever uses it first; only touch Forges this team owns or nobody owns.
  // Ask the block entity, not its saved tag: after founding a party the tag still names the founder's personal team,
  // and the core lends that Forge to the party.
  var forge = block.entity
  if (forge == null) return false
  var owner = forge.ownerTeam()
  return owner != null && String(owner) == team.key
}

BlockEvents.rightClicked('thoughtworks:cortex_forge', function (event) {
  var player = event.player
  if (player == null || String(event.hand) != 'MAIN_HAND') return
  var held = player.mainHandItem
  var team = twTeam(player)
  var state = twFeedState(event.server)
  var rec = state.getCompound(team.key)

  // empty-hand sneak: reads the Forge Brief (the core does it), counts for the quest
  if (held.isEmpty() && player.isShiftKeyDown()) {
    if (twOwned(event.block, team)) twAdv(player, 'forge_briefed')
    return
  }
  // a team member who missed the handout, or lost their compass, takes a new one from the Forge (empty hand, none in the inventory)
  if (rec.getBoolean('done') && held.isEmpty() && twOwned(event.block, team) && player.inventory.find(TW_COMPASS) < 0) {
    player.persistentData.putBoolean('tw_compass_given', true)
    player.give(TW_COMPASS)
    player.tell(Text.gold('The Forge remembers you, and pushes out a compass.'))
    return
  }
  if (held.id != 'minecraft:diamond' || rec.getBoolean('done')) return
  // diamonds are taken even with a ring already in: a Forge built past them would leave chapter 0 unfinishable
  if (!twOwned(event.block, team)) return // the core tells the player whose Forge this is

  // event.cancel() throws in KubeJS 7 (it ends the handler), so it is the last call of each branch
  var fed = rec.getInt('fed') + 1
  if (!player.creative) held.shrink(1)
  var level = event.level
  var p = event.block
  level.server.runCommandSilent('particle minecraft:end_rod ' + (p.x + 0.5) + ' ' + (p.y + 1.2) + ' ' + (p.z + 0.5) + ' 0.3 0.4 0.3 0.02 12 force')
  if (fed < TW_FEED) {
    rec.putInt('fed', fed)
    state.put(team.key, rec)
    level.server.runCommandSilent('playsound minecraft:block.amethyst_block.chime block @a ' + p.x + ' ' + p.y + ' ' + p.z + ' 1 ' + (0.7 + 0.2 * fed))
    player.tell(Text.gray('The Forge hums a little brighter. It wants more.'))
    event.cancel()
    return
  }
  rec.putInt('fed', fed)
  rec.putBoolean('done', true)
  state.put(team.key, rec)
  level.server.runCommandSilent('playsound minecraft:block.respawn_anchor.charge block @a ' + p.x + ' ' + p.y + ' ' + p.z + ' 1 1.2')
  level.server.runCommandSilent('particle minecraft:totem_of_undying ' + (p.x + 0.5) + ' ' + (p.y + 1.5) + ' ' + (p.z + 0.5) + ' 0.4 0.6 0.4 0.1 40 force')
  team.members.forEach(function (m) {
    twAdv(m, 'forge_fed')
    if (!m.persistentData.getBoolean('tw_compass_given')) {
      m.persistentData.putBoolean('tw_compass_given', true)
      m.give(TW_COMPASS)
    }
    m.tell(Text.gold('The Forge shudders awake, then pushes out a compass.'))
  })
  event.cancel()
})
