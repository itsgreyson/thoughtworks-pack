# Trails are forced particles (seen up to 512 blocks); the sites are too far for real projectiles to render.
# Three steps 1.5 s apart, each lower, read as the trail coming down.
execute at @e[type=minecraft:marker,tag=tw_meteor] as @a[distance=..256] at @s run playsound minecraft:entity.lightning_bolt.thunder master @s ~ ~ ~ 1 0.5
execute at @e[type=minecraft:marker,tag=tw_meteor] as @a[distance=..256] at @s run playsound minecraft:item.elytra.flying master @s ~ ~ ~ 0.6 0.6
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:flame ~ ~130 ~ 2 12 2 0.02 400 force @a
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:large_smoke ~ ~140 ~ 2 14 2 0.01 200 force @a
schedule function thoughtworks:events/ch5_meteor_fall_2 30t append
