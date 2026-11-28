# NeuralRig Studio Codebase Symbol Index

> Read small line ranges via `StartLine`/`EndLine` based on the table below instead of scanning whole files.

## C# Core DSP (`src/NeuralRig.Core/Audio/`)
| Component | Path | Key Types / Entry Points |
|:---|:---|:---|
| Master roadmap | `docs/ROADMAP.md` | v1.1–v3.3.0 shipped baseline & v3.4–v4.0 plan |
| Core tone host | `src/NeuralRig.Core/Audio/ToneProcessor.cs` | `ToneProcessor`, `OutputLimiterMode`, `InputCalibrationSnapshot`, `MetronomeSnapshot`, `SoftKneeCeiling`, `MixMetronomeRt` |
| 2x8 Matrix engine | `src/NeuralRig.Core/Audio/SignalChainEngine.cs` & `.Blocks.cs` | `SignalChainEngine`, `UpdateChain`, `BlockOp` (incl. `AmpBassSvt`/`B7k`/`Di`, `AmpAcousticPre`), `ProcessCustomSpice` |
| Chain & preset DTOs | `src/NeuralRig.Core/Audio/SignalChainDtos.cs` | `SignalChainConfigDto` (`SlotCount=16`), `ChainSlotDto`, `SceneSnapshotDto` |
| App persistence | `src/NeuralRig.Core/Audio/AppSettings.cs` | `AppSettings` (audio, `OutputLimiterMode`, `SetlistPresetIds`, presets, guitar profiles, `CloudApiBaseUrl`) |
| MNA SPICE runtime | `src/NeuralRig.Core/Audio/Spice/RealtimeSpiceCircuit.cs` | `RealtimeSpiceCircuit.Compile`, `ProcessBlock4x`, `SpiceStageRuntime` (`MaxNodes=36`) |
| SPICE analyzer | `src/NeuralRig.Core/Audio/Spice/SpiceAnalyzer.cs` | `SpiceAnalyzer.AnalyzeCircuit`, `AnalyzeCabinet`, `SpiceSimulationReport` |
| SPICE DTO & parser | `src/NeuralRig.Core/Audio/Spice/SpiceNetlistDto.cs` & `SpiceModels.cs` | `SpiceCircuitDto`, `CustomCabAcousticDto`, `SpiceValueParser`, `SpiceModelLibrary` |
| WhiteBox tube amp | `src/NeuralRig.Core/Audio/WhiteBoxAmpEngine.cs` | `WhiteBoxAmpEngine`, 4x HIIR coeffs, 12AX7 Koren preamp, KCL FMV tone stack |
| Cab IR & convolver | `src/NeuralRig.Core/Audio/CabinetIrBank.cs` & `PartitionedConvolver.cs` | `CabinetIrBank` (`13` models incl. Bass 8x10/4x10 & Acoustic Dread/OM/Nylon), `PartitionedIr` (`MaxTaps=16384`), `StereoPartitionedConvolver` |
| Benchmarks | `src/NeuralRig.Core/Audio/RigBenchmarkSuite.cs` | `RigBenchmarkSuite.Run` (Hardware similarity, 64/128/256fr latency, 16-slot stress) |

## C# Core Services & Desktop Host
| Component | Path | Key Types / Entry Points |
|:---|:---|:---|
| Tone Architect & Catalog | `src/NeuralRig.Core/Services/AntigravityToneArchitect.cs` | `Catalog` (80+ devices incl. Bass/Acoustic), `TryFindDevice` (Alias + OriginalName), `GenerateViaBuiltinArchitect` |
| Custom Gear & Schema | `src/NeuralRig.Core/Services/SchematicWebResearchService.cs` | `CustomDeviceRegistry`, `GetSpiceAuthoringGuide`, `CustomDeviceSpecDto` |
| PII Scrub & Log Buffer | `src/NeuralRig.Core/Services/LogSanitizer.cs` | `Scrub`, `RecordLog` (400-line ring), `GetRecentLogsText` |
| Cloud & Community Hub | `src/NeuralRig.Core/Services/CloudPlatformService.cs` | `StartGoogleSignInAsync`, `SyncSettingsAsync`, `GetCommunityHubAsync`, `InstallCommunityGearAsync`, `SubmitBugReportAsync`, `GetAdminOverviewAsync` |
| OTA Updater | `src/NeuralRig.Core/Services/OtaUpdateService.cs` | `CurrentVersion="3.3.0"`, `EvaluateReleasePolicy`, `CheckForUpdateAsync`, `DownloadAndStageUpdateAsync` |
| Tone Hub Vault | `src/NeuralRig.Core/Services/ToneHubService.cs` | Curated WaveNet/LSTM/ConvNet/IR/.nrig catalog & HTTPS fetch |
| Audio I/O Router | `Audio/AudioRouter.cs` | `AudioRouter`, `BackingTrackState` (A-B loop + 2048-pt Hann OLA speed/pitch), `GetDriverNames`, `GetLatency` |
| WinForms & WebView2 | `MainForm.cs` & `Services/RigWebBridge.cs` | `ResolveWwwRoot`, `HandleWebMessage` (`startAutoInputCal`, `setMetronome`, `saveSetlist`), `BuildInitSnapshot`, `McpPipeName` |
| Bench CLI | `tools/RigBench/Program.cs` | Full DSP + SPICE + `RigBenchmarkSuite` + `Platform Gate` + `v3.3 Practice & Stage Gate` |

## Frontend (`web-ui/src/`), UI/UX Design System, MCP (`packages/`), Cloud (`cloud/`), Packaging (`installer/`, `tools/NeuralRigSetup/`)
| Area | Path | Purpose |
|:---|:---|:---|
| Design System Spec | `DESIGN.md`, `.impeccable/design.json` | Portable Silver-Mist & Obsidian tokens, shapes, motion, Liquid Glass & OLED rules + CSS snippets |
| UI/UX Reuse Playbook | `docs/UI_UX_PLAYBOOK.md` | Copy-paste tokens, progressive disclosure, `HelpHint`, `ScrollArea` ellipsis, tour & HUD recipes |
| Types & Catalog | `web-ui/src/types/rig.ts`, `web-ui/src/data/cortexCatalog.ts` | TS DTO mirrors, 80+ catalog metadata, `1A`–`2D` & Bass/Acoustic `3A`–`3D` presets |
| Main App Shell | `web-ui/src/App.tsx` | State wiring, Undo/Redo, A/B compare, Slot Copy/Paste, AutoCal auto-apply, `StageHudModal` |
| Studio Components | `web-ui/src/components/{StageHudModal,CortexGrid,LooperRecorderDeck,BenchmarkDialog,OnboardingTutorialModal,CustomGearGuideDialog,AuthAccountModal,BugReportDialog,OtaUpdateModal,AdminConsoleDialog,ToneHubModal}.tsx` | Stage HUD + Setlist, I/O `AUTO` cal & Limiter pills, MR A-B/Speed/Pitch & `CLICK` metronome |
| npm MCP Package | `packages/neuralrig-mcp/{bin/neuralrig-mcp.mjs,src/clients.mjs,src/stdio-proxy.mjs,test/verify-mcp.mjs}` | Cross-client installer (7 AI hosts) & stdio MCP proxy/fallback |
| Vercel Next.js Cloud | `cloud/src/app/api/**`, `cloud/supabase/migrations/001_neuralrig_cloud.sql` | 12 API routes + RLS Postgres schema |
| Windows Packaging | `installer/NeuralRigStudio.iss`, `tools/NeuralRigSetup/`, `scripts/build-release.ps1`, `.github/workflows/release.yml` | Setup.exe + standalone single-file `.exe` + CI/CD release pipeline |
