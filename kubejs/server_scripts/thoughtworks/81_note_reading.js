// The "Read Note NN" quests complete when the team has READ the note, not when somebody picks it up.
// Reading a note grants thoughtworks:note_NN to the team (core EngineerNoteItem). Once that quest's dependencies are
// complete, this mirrors the knowledge into advancement thoughtworks:quest/read_note_NN, which the quest task checks.
// The wait matters: the book is in "flexible" mode, so a task finished before the dependencies never completes its
// quest afterwards. A task already stuck that way is reset so FTB Quests submits it again.
var TW_NOTE_QUESTS = ['6D00000000000005', '6D02000000000014', '6D0300000000000D', '6D0400000000000E']

ServerEvents.tick(function (event) {
  if (event.server.tickCount % 20 != 0 || event.server.players.isEmpty()) return
  try {
    var Knowledge = Java.loadClass('dev.greyson.greymatter.team.Knowledge')
    var Teams = Java.loadClass('dev.greyson.greymatter.team.Teams')
    var file = Java.loadClass('dev.ftb.mods.ftbquests.quest.ServerQuestFile').INSTANCE
    if (file == null) return
    var quests = {}
    file.collect(Java.loadClass('dev.ftb.mods.ftbquests.quest.Quest')).forEach(function (quest) {
      var i = TW_NOTE_QUESTS.indexOf(String(quest.getCodeString()))
      if (i >= 0) quests[i + 1] = quest
    })
    event.server.players.forEach(function (player) {
      var team = Teams.teamOf(player)
      var data = file['getOrCreateTeamData(net.minecraft.world.entity.Entity)'](player)
      for (var n = 1; n <= TW_NOTE_QUESTS.length; n++) {
        var quest = quests[n]
        if (quest == null || data.isCompleted(quest) || !data.areDependenciesComplete(quest)) continue
        if (!Knowledge.has(event.server, team, 'thoughtworks:note_0' + n)) continue
        var task = quest.getTasksAsList().get(0)
        if (data.getProgress(task) > 0) data.resetProgress(task)
        player.unlockAdvancement('thoughtworks:quest/read_note_0' + n)
      }
    })
  } catch (err) {
    console.warn('[notes] could not check read notes: ' + err)
  }
})
