execute at @e[type=minecraft:marker,tag=tw_meteor] run tellraw @a[distance=..256] {"translate":"thoughtworks.forge.voice.meteor_2","fallback":"Look up.","color":"dark_aqua","italic":true}
execute at @e[type=minecraft:marker,tag=tw_meteor] run title @a[distance=..256] times 10 60 20
execute at @e[type=minecraft:marker,tag=tw_meteor] run title @a[distance=..256] subtitle {"translate":"thoughtworks.forge.voice.meteor_subtitle","fallback":"Something is falling","color":"gray"}
execute at @e[type=minecraft:marker,tag=tw_meteor] run title @a[distance=..256] title {"text":""}
