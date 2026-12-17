// Food audit 2026-12-10: Reliquary Glowing Bread gave 20 hunger + 40 saturation (a full bar from 3 bread), invalidating every meal.
// Capped to cooked-steak level. Needs a full restart (startup script).
ItemEvents.modification(event => {
  event.modify('reliquary:glowing_bread', item => {
    item.modifyFood(food => { food.nutrition(8); food.saturation(0.8) })
  })
})
