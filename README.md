# Meter Running

**Kit just spent her last 80 credits on a taxi that won’t fly.**

Across the water, someone needs a lift to West Quay. Get the cab off the ground, earn a few tips and see how far a secondhand taxi can take you in this single-player space adventure.

[**Watch the trailer · 0:53**](Meter-Running-Trailer.mp4) · [English captions](Meter-Running-Trailer.vtt) · [**Download for Windows**](#download-for-windows-x64) · [Controls](#controls)

[![Watch the Meter Running trailer. Kit flies her cab over Meridian’s rainy waterfront.](assets/meter-running-splash.png)](Meter-Running-Trailer.mp4)

## Download for Windows x64

Meter Running is free to play. A current Vulkan-capable graphics driver is recommended.

[**Download Meter Running · 681 MiB ZIP**](https://github.com/jacobds/MeterRunning-Site/releases/download/windows-preview-2/Meter-Running-Windows-x64-Preview-2.zip) · [Release notes](https://github.com/jacobds/MeterRunning-Site/releases/tag/windows-preview-2)

<details>
<summary>Verify the download with SHA-256</summary>

The executable is unsigned. Open PowerShell in the download folder, run this command and compare the result with the hash below.

```powershell
Get-FileHash .\Meter-Running-Windows-x64-Preview-2.zip -Algorithm SHA256
```

`E1E8E63E57669848A1E92B6B8B7107B5D0B81F18D7F004BE7BC97BA776BAE56E`

</details>

## Three systems, one cab

| [![Waterfalls and ferries below Meridian City](assets/meridian.jpg)](assets/meridian.jpg) | [![The Treetop Exchange landing pad in Canopy Basin](assets/verdant.jpg)](assets/verdant.jpg) | [![Lantern Bazaar’s walkways inside Riftmarket](assets/far-lantern.jpg)](assets/far-lantern.jpg) |
| --- | --- | --- |
| **Meridian** | **Verdant** | **Far Lantern** |
| Meet riders at the docks. Earn tips for smooth landings and scenic detours, then fit an orbital kit and climb to Anchor Ring. | Fly harvest crews between the orbital orchards of Greenbelt Ring and the treetop landing pads of Canopy Basin. | Follow the lights into Riftmarket’s cavern, take an inspector across the ice of Frostline or pick up a crew above Stormwake. |

## Start playing

1. Right-click `Meter-Running-Windows-x64-Preview-2.zip` and choose **Extract All**. Keep the files and folders together.
2. Open `Meter Running.exe` and choose **New game**. At Breakwater Docks, press `E` near a rider or the fare board and look for the West Quay fare.
3. Walk up the ramp and press `G` at the pilot’s chair. Press `Space` to lift off, `W` to build speed and `X` to brake. Press `G` near the marked pad to land.

To save, press `F1`, then `S`. **Continue** resumes at your last dock.

## Controls

| Action | Keyboard and mouse |
| --- | --- |
| Move on foot | `W` `A` `S` `D` |
| Walk or run / jump | `Shift` / `Space` |
| Talk, take a fare or use a board | `E` |
| Take or leave the pilot’s seat / land | `G` |
| Steer in flight | Drag with the right mouse button or use the arrow keys |
| Thrust / reverse / strafe | `W` / `S` / `A` and `D` |
| Lift off or climb / descend | `Space` / `Ctrl` |
| Boost / brake | `Shift` / `X` |
| Switch between chase and cockpit views | `V` |
| Flight chart / flight log | `M` / `J` |
| Pause and show controls | `F1` |

[Report a bug or share feedback](https://github.com/jacobds/MeterRunning-Site/issues). Include the route, what you tried and what happened.

## Credits

All game programming was done with **[OpenAI Codex](https://openai.com/codex/)**.

- **Art and models** · Character studies and flight scenery used AI-assisted artwork. The 3D workflow used [Blender](https://www.blender.org/) and [Microsoft TRELLIS.2](https://github.com/microsoft/TRELLIS.2).
- **Sound** · Character voices use [hexgrad’s Kokoro v1.0](https://huggingface.co/hexgrad/Kokoro-82M) via [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx). Python synthesized the game effects. The trailer features AI-generated narration and music.
- **Animation and engine** · Built with [Godot Engine 4.8](https://godotengine.org/license/) and the [Quaternius Universal Animation Library 1](https://quaternius.com/packs/universalanimationlibrary.html) ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). See `Credits.txt` and `Notices` in the ZIP.
