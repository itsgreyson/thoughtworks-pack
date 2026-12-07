execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~72 ~ ~24 run place structure ae2:meteorite
execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~-56 ~ ~64 run place structure ae2:meteorite
execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~-16 ~ ~-80 run place structure ae2:meteorite
execute as @e[type=minecraft:marker,tag=tw_fell] at @s run playsound minecraft:entity.generic.explode master @a[distance=..200] ~ ~ ~ 4 0.5
execute as @e[type=minecraft:marker,tag=tw_fell] at @s run playsound minecraft:entity.dragon_fireball.explode master @a[distance=..200] ~ ~ ~ 4 0.6
execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~72 ~ ~24 run particle minecraft:explosion_emitter ~ ~ ~ 3 2 3 0 5 force
execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~-56 ~ ~64 run particle minecraft:explosion_emitter ~ ~ ~ 3 2 3 0 5 force
execute as @e[type=minecraft:marker,tag=tw_fell] at @s positioned ~-16 ~ ~-80 run particle minecraft:explosion_emitter ~ ~ ~ 3 2 3 0 5 force
execute as @e[type=minecraft:marker,tag=tw_fell] at @s run tellraw @a[distance=..160] {"translate":"greymatter.event.ch5_meteor.chat","fallback":"Three trails of fire come down nearby. Whatever fell was built. Find the craters.","color":"gold"}
kill @e[type=minecraft:marker,tag=tw_fell]
