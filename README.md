# Thoughtworks

A kitchen-sink, full-expert modpack for Minecraft 1.21.1 (NeoForge). Grow sixteen cortexes in the Cortex Forge, travel to four planets, and build The Thought Engine.

This repo is the packwiz source. Players don't need to clone it: pick one of the two install options below.

## Joining the server
The server is whitelisted, but you don't need to ask first. Just try to join: Greyson gets a Discord ping with your username and can approve you from there. Once he does, join again.

Server address: **`tw.greyson.cc`**

Recommended either way: give the game 8–10 GB of RAM. Shaders are optional and off by default: turn them on in Options → Video Settings → Shader Packs, then pick a Profile (Potato to Ultra) that fits your PC.

Shaders: Complementary Reimagined and Complementary Unbound by Complementary Development (EminGT), off by default.

## Option A: CurseForge app
1. Download the latest pack zip: **[Thoughtworks-CurseForge.zip](https://github.com/itsgreyson/thoughtworks-pack/releases/latest/download/Thoughtworks-CurseForge.zip)** (about 85 MB). This link always gives the newest build.
2. In the CurseForge app, open Minecraft, then click **Create Custom Profile** (top right), click **import** in that window, and choose the zip.
3. Wait for the app to download the mods, then press **Play**.
4. RAM: CurseForge **Settings → Minecraft → Java Settings → Allocated Memory**.
5. **Multiplayer** already lists **Thoughtworks**. Double-click it.

### Updating (CurseForge)
The CurseForge app can't update an imported pack in place, so when Greyson says there's an update:
1. Download the zip again from the same link and import it the same way. You get a new profile; its version (shown on the profile, e.g. `0.1.0+build.7`) tells you which build you have.
2. To keep your keybinds and settings, right-click the **old** profile → **Open Folder**, copy `options.txt`, and paste it into the new profile's folder (replace the file). Do the same with `journeymap` or other folders you care about.
3. Delete the old profile. Your world lives on the server, so you lose nothing.

Note: the new profile's server list only has Thoughtworks; re-add any other servers you use.

## Option B: Prism Launcher (updates itself)
1. Install [Prism Launcher](https://prismlauncher.org/).
2. Download [`prism/Thoughtworks-Prism.zip`](https://github.com/itsgreyson/thoughtworks-pack/raw/main/prism/Thoughtworks-Prism.zip), then in Prism: **Add Instance → Import → choose the zip**.
3. Launch. The first start downloads the whole pack (a few minutes); later starts download updates automatically, so there's nothing else to do when the pack changes.
4. RAM: Prism → **Edit → Settings → Java**.
5. Join **`tw.greyson.cc`** from Multiplayer. If you installed before the server got its public address, your list may only show the old home-network entry: click **Add Server** and enter `tw.greyson.cc`.

## For maintainers
- Bootstrap URL (packwiz): `https://raw.githubusercontent.com/itsgreyson/thoughtworks-pack/main/pack.toml`
- Every push to `main` builds the CurseForge zip with GitHub Actions (`.github/workflows/curseforge-zip.yml`) and publishes it as a release; the last 5 builds are kept.
