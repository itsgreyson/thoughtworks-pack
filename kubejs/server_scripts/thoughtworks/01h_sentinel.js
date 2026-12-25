// Thoughtworks ch1: the Rusted Sentinel is a core-mod boss now (entity thoughtworks:rusted_sentinel). It waits in its own
// chamber (structure thoughtworks:sentinel_chamber) under a timber headframe, and the boss compass leads there. Core drops
// the loot table thoughtworks:sentinel_escapement and grants quest/sentinel_slain.
// The Survey Marker no longer summons anything. What is left here only serves husks that were summoned before the change:
// they still drop the Escapement and still count when they die.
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

BlockEvents.rightClicked(function (event) {
  var player = event.player
  if (player == null || String(event.hand) != 'MAIN_HAND' || player.mainHandItem.id != 'thoughtworks:survey_marker') return
  player.tell(Text.gray("The old paper folds neatly along the creases Elias wore into it."))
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

// A husk held under water turns into a plain zombie and loses its tag and loot table, so a tagged one never converts.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingConversionEvent$Pre', function (event) {
  var e = event.getEntity()
  if (e == null || !e.getTags().contains('tw_sentinel')) return
  event.setConversionTimer(600)
  event.setCanceled(true)
})
