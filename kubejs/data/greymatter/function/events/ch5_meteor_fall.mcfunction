# Three burning trails, each aimed at its crash site (sites: +72 +24, -56 +64, -16 -80 from the Forge).
# ExplosionPower 0: the fireball bursts with sound and flash but breaks and burns nothing; the crater comes from the meteorite.
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run playsound minecraft:entity.lightning_bolt.thunder master @a[distance=..160] ~ ~ ~ 3 0.5
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run playsound minecraft:item.elytra.flying master @a[distance=..160] ~ ~ ~ 2 0.6
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run summon minecraft:fireball ~42 ~110 ~4 {ExplosionPower:0b,Motion:[0.3d,-0.8d,0.2d],power:[0.0d,-0.1d,0.0d]}
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run summon minecraft:fireball ~-26 ~110 ~34 {ExplosionPower:0b,Motion:[-0.3d,-0.8d,0.3d],power:[0.0d,-0.1d,0.0d]}
execute as @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] at @s run summon minecraft:fireball ~-6 ~110 ~-50 {ExplosionPower:0b,Motion:[-0.1d,-0.8d,-0.3d],power:[0.0d,-0.1d,0.0d]}
tag @e[type=minecraft:marker,tag=tw_meteor,tag=!tw_fell] add tw_fell
schedule function greymatter:events/ch5_meteor_impact 5s append
