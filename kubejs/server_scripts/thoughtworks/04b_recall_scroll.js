// Ch4 quest "The Way Home": the player must hold a RECALL scroll (Iron's Spells), not just any scroll.
// FTB Quests / FTB Filter System can only match a scroll's spell_container component exactly (level, flags and all),
// and the Scroll Forge result varies by ink, so we read the spell instead and grant a hidden advancement
// (thoughtworks:quest/recall_scroll, trigger "impossible") that the quest's advancement task watches.
// KubeJS 7 / Rhino: var only, no const/let.

var RS_ADV = 'thoughtworks:quest/recall_scroll'
var RS_SPELL = 'irons_spellbooks:recall'

function rsIsRecall(stack) {
  try {
    var $SC = Java.loadClass('io.redspace.ironsspellbooks.api.spells.ISpellContainer')
    if (!$SC.isSpellContainer(stack)) return false
    var slots = $SC.get(stack).getActiveSpells()
    for (var i = 0; i < slots.size(); i++) {
      if (String(slots.get(i).getSpell().getSpellResource()) == RS_SPELL) return true
    }
  } catch (err) { /* Iron's Spells missing or API changed: never block the player */ }
  return false
}

PlayerEvents.inventoryChanged('irons_spellbooks:scroll', function (event) {
  if (!rsIsRecall(event.item)) return
  event.server.runCommandSilent('advancement grant ' + event.player.username + ' only ' + RS_ADV)
})
