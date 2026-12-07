# Chapter 5 spectacle: the Forge feels something entering its space, then three pieces of wreckage
# (AE2 meteorites, the only meteorites in the pack) streak down and crash 200-400 blocks away.
# Run positioned at the Forge: core runs it from the stage recipe's "on_complete"; ops can run it by hand to test.
# Sites come from core (/thoughtworks meteor sites): never water/lava/ice, cliffs, claims, bases, Forges or players.
# Each meteorite's Mysterious Cube drops all 4 inscriber presses (AE2 loot table); presses copy in the Inscriber.
summon minecraft:marker ~ ~ ~ {Tags:["tw_meteor"]}
thoughtworks meteor sites ~ ~ ~ 3
execute as @a[distance=..256] at @s run playsound minecraft:block.beacon.deactivate master @s ~ ~ ~ 1 0.5
execute as @a[distance=..256] at @s run playsound minecraft:ambient.cave master @s ~ ~ ~ 1 0.6
tellraw @a[distance=..256] {"translate":"thoughtworks.forge.voice.meteor_1","fallback":"Something is falling through the sky I used to hold. Metal. Shaped by hands. Not mine.","color":"dark_aqua","italic":true}
schedule function thoughtworks:events/ch5_meteor_warn 3s append
schedule function thoughtworks:events/ch5_meteor_fall 8s append
