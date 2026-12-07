execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:flame ~ ~40 ~ 2 12 2 0.02 400 force @a
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:lava ~ ~40 ~ 2 10 2 0 60 force @a
execute at @e[type=minecraft:marker,tag=tw_site] run particle minecraft:large_smoke ~ ~60 ~ 2 16 2 0.01 200 force @a
schedule function thoughtworks:events/ch5_meteor_impact 30t append
