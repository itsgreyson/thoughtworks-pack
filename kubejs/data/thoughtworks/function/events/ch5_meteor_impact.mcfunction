# Field Guide "Meteors" entry (lore book thread)
execute at @e[type=minecraft:marker,tag=tw_meteor,limit=1] run advancement grant @a[distance=..256] only thoughtworks:event/ch5_meteor
execute at @e[type=minecraft:marker,tag=tw_site] run place structure ae2:meteorite
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:explosion_emitter ~ ~ ~ 3 2 3 0 5 force @a
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:campfire_signal_smoke ~ ~2 ~ 3 1 3 0.01 80 force @a
execute at @e[type=minecraft:marker,tag=tw_meteor] as @a[distance=..256] at @s run playsound minecraft:entity.generic.explode master @s ~ ~ ~ 1 0.5
execute at @e[type=minecraft:marker,tag=tw_meteor] as @a[distance=..256] at @s run playsound minecraft:entity.dragon_fireball.explode master @s ~ ~ ~ 0.8 0.6
execute at @e[type=minecraft:marker,tag=tw_meteor] run tellraw @a[distance=..256] {"translate":"thoughtworks.event.ch5_meteor.chat","fallback":"Three trails of fire come down nearby. Whatever fell was built. Find the craters.","color":"gold"}
scoreboard objectives add tw_meteor_x dummy
scoreboard objectives add tw_meteor_z dummy
execute as @e[type=minecraft:marker,tag=tw_site] store result score @s tw_meteor_x run data get entity @s Pos[0]
execute as @e[type=minecraft:marker,tag=tw_site] store result score @s tw_meteor_z run data get entity @s Pos[2]
execute as @e[type=minecraft:marker,tag=tw_site] at @e[type=minecraft:marker,tag=tw_meteor,limit=1] run tellraw @a[distance=..256] ["",{"text":"  Crater near x ","color":"gray"},{"score":{"name":"@s","objective":"tw_meteor_x"},"color":"yellow"},{"text":", z ","color":"gray"},{"score":{"name":"@s","objective":"tw_meteor_z"},"color":"yellow"}]
kill @e[type=minecraft:marker,tag=tw_site]
kill @e[type=minecraft:marker,tag=tw_meteor]
