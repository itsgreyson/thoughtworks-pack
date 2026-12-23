// Nutritional 1.2.0 returns early when a vanilla milk bucket is drunk (effect cleanse only), so it never
// adds nutrients, whatever the data says. Do that step here. Startup script: needs a full restart.
var $Finish = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingEntityUseItemEvent$Finish')
var $ServerPlayer = Java.loadClass('net.minecraft.server.level.ServerPlayer')
var $NutritionalLogic = Java.loadClass('com.breakinblocks.nutritional.common.NutritionalLogic')
var $Attachments = Java.loadClass('com.breakinblocks.nutritional.data.attachment.NutritionalAttachments')
var $Network = Java.loadClass('com.breakinblocks.nutritional.net.NutritionalNetwork')
var $Evaluator = Java.loadClass('com.breakinblocks.nutritional.common.NutritionEvaluator')
var $Float = Java.loadClass('java.lang.Float')

NativeEvents.onEvent($Finish, event => {
  var player = event.entity
  if (!(player instanceof $ServerPlayer) || event.item.id != 'minecraft:milk_bucket') return
  var gain = $NutritionalLogic.calculateNutrition(event.item, player)
  if (gain.isEmpty()) return
  var type = $Attachments.PLAYER_NUTRITION.get()
  // 65 = starting_default in nutritional-server.toml, only used for a bar the player has never had.
  player.setData(type, player.getData(type).adjust(gain, nutrient => $Float.valueOf('65')))
  $Network.sendDelta(player, gain)
  $Evaluator.evaluate(player)
})
