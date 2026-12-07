// DEV ONLY (removed for releases): dump registry ids for the quest/recipe validator.
// Writes kubejs/export_gm/registry.json at server start
function gmExport() {
  let gmBR = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  let gmIds = reg => { let out = []; reg.keySet().forEach(k => out.push(String(k))); out.sort(); return out }
  try {
    let data = {
      items: gmIds(gmBR.ITEM), blocks: gmIds(gmBR.BLOCK), fluids: gmIds(gmBR.FLUID), entities: gmIds(gmBR.ENTITY_TYPE),
      recipe_types: gmIds(gmBR.RECIPE_SERIALIZER),
    }
    JsonIO.write('kubejs/export_gm/registry.json', data)
    console.info(`[thoughtworks] registry export: ${data.items.length} items, ${data.recipe_types.length} recipe serializers`)
  } catch (err) {
    console.error('[thoughtworks] registry export failed: ' + err)
  }
}
ServerEvents.loaded(event => gmExport())
