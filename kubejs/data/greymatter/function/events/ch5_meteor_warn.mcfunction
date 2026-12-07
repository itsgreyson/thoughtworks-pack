execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run tellraw @a[distance=..128] {"translate":"greymatter.forge.voice.meteor_2","fallback":"Look up.","color":"dark_aqua","italic":true}
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run title @a[distance=..128] times 10 60 20
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run title @a[distance=..128] subtitle {"translate":"greymatter.forge.voice.meteor_subtitle","fallback":"Something is falling","color":"gray"}
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run title @a[distance=..128] title {"text":""}
