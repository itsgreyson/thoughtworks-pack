# Chapter 5 spectacle: the Forge feels something entering its space, then three pieces of wreckage
# (AE2 meteorites, the only meteorites in the pack) streak down and crash near the Forge.
# Run positioned at the Forge:  execute positioned <x y z> run function greymatter:events/ch5_meteor_shower
# Core runs it from the stage recipe's "on_complete" field; ops can run it by hand to test.
# Each meteorite's Mysterious Cube drops all 4 inscriber presses (AE2 loot table); presses copy in the Inscriber.
summon minecraft:marker ~ ~ ~ {Tags:["tw_meteor"]}
playsound minecraft:block.beacon.deactivate master @a[distance=..128] ~ ~ ~ 2 0.5
playsound minecraft:ambient.cave master @a[distance=..128] ~ ~ ~ 2 0.6
tellraw @a[distance=..128] {"translate":"greymatter.forge.voice.meteor_1","fallback":"Something is falling through the sky I used to hold. Metal. Shaped by hands. Not mine.","color":"dark_aqua","italic":true}
schedule function greymatter:events/ch5_meteor_warn 3s append
schedule function greymatter:events/ch5_meteor_fall 8s append
