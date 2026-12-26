# GTL Enhanced 4.0.1 — Hotfix Configuration
PT-BR / English / 中文. Base: release `gtl-enhanced-4.0`, assets published 24/12/2026. Minecraft 1.20.1, Forge 47.4.16.

The published 4.0 fails mod construction because HK3GTL 1.4.10 requires `ConfigValue$SetValueCallback` and six members of Configuration 2.x missing in Configuration 3.1.1. This was reproduced on the original dedicated server. The hotfix replaces only the incompatible external JAR with Configuration 2.2.1 (official CurseForge file 4710266), updates archive metadata, and preserves all other mods, recipes, quests, configuration and the world height. The 2.2.1 API satisfies direct references of all eight consumers inspected.

Tests on Java 21, Xmx6 GiB:
- Original 4.0: FAIL (HK3GTL CONSTRUCT, no world generated).
- 4.0.1 PT-BR server: PASS new Skyblock, explicit save + stop, reopen same save, new normal world; all saved; clean process exit and HK3GTL content audit PASS.
- All five variant archives: CRC and exact unchanged entries verified; client GUI, multiplayer login, and full progression not tested. Nonfatal recipe and reflection warnings remain; not a guarantee of all bugs fixed.

Existing installations: back up worlds and configs, close the game, move `configuration-forge-3.1.1-1.20.1.jar` outside mods and install only [Configuration 2.2.1](https://www.curseforge.com/minecraft/mc-mods/configuration/files/4710266) (SHA-256 `689b9f7a06928ac6a8da2b6976acf8ad3a52487eb55869101daa3dd8ee6fada8`). Do not keep both external versions. For a fresh installation import the appropriate new 4.0.1 asset.

## Reproduce
Put source 4.0 archives in a working directory under the names shown by the `SOURCES` dict in `tools/build_enhanced_4_0_1_hotfix.py`. Download the Configuration 2.2.1 Forge 1.20.1 file from its official project. The build checks every source SHA and every unchanged archive entry; outputs fresh archives, SHA256SUMS and validation. No existing archive is overwritten.
```sh
python3 tools/build_enhanced_4_0_1_hotfix.py --source-dir /path/to/originals --jar /path/to/configuration-forge-1.20.1-2.2.1.jar --out /path/to/hotfix
```
Set the explicit `--server-ptbr-validated` flag only after reproducing the successful dedicated tests. See `tools/gtl-enhanced-4.0.1-validation.json` for this release's validated hashes and actual results.
