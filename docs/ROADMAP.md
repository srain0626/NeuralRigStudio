# NeuralRig Studio Engineering Roadmap (v1.1 – v4.0)

This roadmap tracks shipped architecture milestones and planned engineering work across core DSP, DAW plugin targets (VST3 / CLAP), packaging, desktop practice tools, and cloud services.

All runtime changes remain bound to the non-negotiable real-time audio contract: **`0 B` managed heap allocation** and zero locks on every audio callback thread, verified by `RigBench.exe`, `Vst3HostVerify.exe`, and `ClapHostVerify.exe`.

---

## Shipped Baseline (v1.1 – v3.1.0)

| Version | Milestone | Key Deliverables |
|:---|:---|:---|
| **v1.1** | Modular Core & Live Control | Split `NeuralRig.Core`, global BPM + tap tempo, MIDI CC/PC Learn, model alias + original name resolution, windowed-sinc resampler. |
| **v1.2** | Multi-NAM & Cab Studio | 3 concurrent independent `.nam` slots (`WaveNet` / `LSTM` / `ConvNet`), zero-latency 16K-tap uniformly partitioned FFT convolver, dual-mic Virtual Cab Room. |
| **v1.3** | Polyphonic Pitch & Pool Expansion | `PolyPitchEngine` (`1024`-pt STFT phase vocoder: Virtual Capo, Whammy, Octaver), 4-slot dynamic amp/cab/delay/reverb pools inside the `2x8` matrix. |
| **v1.5** | Recording, Re-amping & Looper | `DualStreamRecorder` (`Dry DI + Stereo Wet` WAV), one-click live DI re-amping, BPM-synced stereo looper. |
| **v2.0** | Ecosystem, MNA SPICE & Plugin Kernel | SHA-256 `.nrig` bundle archive, `NeuralRig.Plugin` (160 DAW parameters), schematic/datasheet MNA SPICE solver (`.OP`/`.AC`/`.TRAN`, max 36 nodes/stage). |
| **v3.0** | Cloud Backend, `npx` MCP & OTA | `cloud/` Next.js 15 + Supabase RLS backend, Google OAuth loopback PKCE + guest mode, `SPICE GEAR HUB`, `LogSanitizer` 400-line ring bug reporting, optional/forced OTA, `npx neuralrig-mcp` wrapper. |
| **v3.0.1** | Minimalist Workspace UI | Silver-Mist / Obsidian Night studio layout, bottom dock (`Audio · Record · Menu`), `?` hover tooltips, strict list ellipsis truncation. |
| **v3.1.0** | Native VST3 GUI & Dual I/O Metering | `.NET 10 NativeAOT` C-ABI (`NeuralRig.NativeCore.dll`) + C++20 COM `IPlugView`/WebView2 shell, always-visible `-24..+24 dB` I/O gain strip, logarithmic `-60..0 dBFS` stereo meters, click-to-clear `IN PEAK` / `OUT PEAK` latches, `I/O Lock` across preset changes. |
| **v3.2.0** | Zero-Friction DAW & Native CLAP v1.2 | `0` NativeAOT `IL2026`/`IL3050` warnings, `VST3` `kEvent` MIDI bus + `IMidiMapping` + PDC + tail + PPQ transport LFO sync, native Win32/WebView2 `CLAP v1.2`, unified per-user `Setup.exe` & OTA updates for Desktop + VST3 + CLAP. |
| **v3.3.0** | Daily Practice & Stage Readiness | One-click `-6 dBFS` Auto Input Calibration (`AUTO`), `OutputLimiterMode` (`SoftKnee` / `Brickwall` -0.3 dBFS / `AutoLevel` -14 LUFS), Bass (`amp_svt`, `amp_b7k`, `amp_bass_di`, `cab_bass810`, `cab_bass410`) & Acoustic (`amp_acoustic` anti-FB notch + `cab_ac_dread`/`om`/`nylon`) rigs (`3A`–`3D`), 50-step Undo/Redo, A/B compare, Slot Copy/Paste, MR Deck A-B loop + 2048-pt Hann OLA Speed/Pitch + Click Metronome, Stage HUD + Setlist manager. |

---

## Upcoming Releases

```mermaid
flowchart LR
    V33["v3.3.0 (Shipped)<br/>Auto Input Trim · Brickwall/AutoLevel<br/>Bass & Acoustic · Undo/A-B · Stage HUD"]
    V34["v3.4<br/>Visual SPICE Mod Shop<br/>Spectral Tone Match EQ<br/>In-App AI & NAM Capture Prep"]
    V35["v3.5<br/>Full .nrig + IR Community Hub<br/>10s Auto DI Previews<br/>Public Catalog & neuralrig://"]
    V40["v4.0<br/>macOS Universal2 AU/VST3<br/>Linux PipeWire/CLAP/VST3"]

    V33 --> V34 --> V35 --> V40
```

### v3.2.0 & v3.3.0 (Shipped) — DAW Completion, Bass/Acoustic Pack & Stage Readiness
- **Zero-Friction DAW & AOT Hygiene (`v3.2.0`)**: Source-generated JSON (`0` `IL2026`/`IL3050`), full VST3 MIDI/PDC/Tail/PPQ sync, native C++20 CLAP v1.2 host shell, unified `Setup.exe` + silent per-user OTA across Standalone + VST3 + CLAP.
- **Practice, Gain Staging & Bass/Acoustic Expansion (`v3.3.0`)**:
  - `StartInputCalibration` measures raw pre-trim peak over a 2.5s window and targets `-6 dBFS`; `OutputLimiterMode` adds gated `-0.3 dBFS` Brickwall and `-14 LUFS` Auto-Level modes (`0 B` RT alloc).
  - Expanded `CabinetIrBank` (`13` built-in IRs) and `SignalChainEngine` with `amp_svt`, `amp_b7k` (220 Hz crossover + CMOS drive), `amp_bass_di`, `amp_acoustic` (55 Hz HPF + Q=4.5 notch + phase invert), and Bank `3A`–`3D` factory presets.
  - Added 50-step Undo/Redo, A/B compare, slot copy/paste, dual-grain OLA Speed/Pitch + A-B loop on the MR deck, built-in `MixMetronomeRt`, and fullscreen `StageHudModal` with persistent Setlist ordering.

### v3.4 — Visual SPICE Mod Shop, Tone Match & In-App AI
**Target Scope:**
- **Interactive SPICE Schematic Viewer & Mod Shop**:
  - Render `SpiceCircuitDto` topology as an interactive SVG schematic inspector allowing one-click component swaps (e.g., `1N914` vs `LED` vs `1N34A Ge` diodes, coupling caps, cathode bypass values) backed by live `.AC` magnitude + `.TRAN` harmonic plots from `SpiceAnalyzer` and instant hot-reload at `0 B` RT allocation.
- **Spectral Tone Match EQ Block**:
  - Capture target tonal curve from a reference audio stem vs. player DI recording and synthesize a minimum-phase FIR matching IR executed by the existing `PartitionedConvolver` (`0 B` RT allocation).
- **In-App Conversational Tone Engineer & NAM Capture Prep**:
  - Integrated AI chain-tuning drawer extending `AntigravityToneArchitect` (plus optional BYOK LLM providers) and a guided re-amp sweep capture exporter compatible with standard NAM training pipelines.

### v3.5 — ToneCloud Community Ecosystem & Growth Flywheel
**Target Scope:**
- **Full Preset (`.nrig`) & User Cab IR Hub**: Extend `hub_gears` schema to index complete signal chain bundles (`.nrig`), user cab IRs, and modded SPICE pedals, paired with automated 10-second reference-DI audio previews generated before upload.
- **Public SSR Catalog & Deep Linking**: Search-indexed `https://neuralrigstudio.seltum.xyz/hub` browsing page with `neuralrig://install/<id>` custom URI handler for one-click desktop/plugin import.

### v4.0 — Cross-Platform Native Targets
**Target Scope:**
- Decouple the WinForms/Win32 host shells to add **macOS Universal2** (`CoreAudio`, `WKWebView`, AUv2/VST3/CLAP) and **Linux** (`PipeWire`/`JACK`, `WebKitGTK`, CLAP/VST3), sharing `NeuralRig.Core`, `NeuralRig.Plugin`, and `web-ui/`.
