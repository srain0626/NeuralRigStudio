import React, { useMemo, useState } from "react"
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ListMusic,
  Plus,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SCENE_LABELS } from "@/data/cortexCatalog"
import { useI18n } from "@/lib/i18n"
import type {
  MetronomeStateDto,
  SignalChainConfigDto,
  TunerSnapshotDto,
} from "@/types/rig"

interface StageHudModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  chain: SignalChainConfigDto
  allPresets: SignalChainConfigDto[]
  setlistPresetIds: string[]
  onSaveSetlist: (presetIds: string[]) => void
  onLoadPreset: (preset: SignalChainConfigDto) => void
  onStepPreset: (delta: number) => void
  onSelectScene: (sceneIdx: number) => void
  onTapTempo: () => void
  tuner: TunerSnapshotDto
  tunerMute: boolean
  onToggleTunerMute: () => void
  meterL: number
  meterR: number
  clip: boolean
  inMeterL: number
  inMeterR: number
  inClip: boolean
  metronome: MetronomeStateDto
  onSetMetronome: (patch: {
    enabled?: boolean
    volume?: number
    beatsPerBar?: number
    subdiv?: number
  }) => void
  abCompareActive: boolean
  abCompareSlot: "A" | "B"
  onToggleAbCompare: () => void
  outputLimiterMode: number
  onCycleLimiterMode: () => void
}

function linearToPct(amp: number): number {
  if (!Number.isFinite(amp) || amp <= 1e-5) return 0
  const db = Math.max(-60, 20 * Math.log10(amp))
  return Math.max(0, Math.min(100, ((db + 60) / 60) * 100))
}

export const StageHudModal: React.FC<StageHudModalProps> = ({
  open,
  onOpenChange,
  chain,
  allPresets,
  setlistPresetIds,
  onSaveSetlist,
  onLoadPreset,
  onStepPreset,
  onSelectScene,
  onTapTempo,
  tuner,
  tunerMute,
  onToggleTunerMute,
  meterL,
  meterR,
  clip,
  inMeterL,
  inMeterR,
  inClip,
  metronome,
  onSetMetronome,
  abCompareActive,
  abCompareSlot,
  onToggleAbCompare,
  outputLimiterMode,
  onCycleLimiterMode,
}) => {
  const { tx } = useI18n()
  const [setlistDrawerOpen, setSetlistDrawerOpen] = useState(false)

  const setlistPresets = useMemo(() => {
    const byId = new Map(allPresets.map((p) => [p.presetId, p]))
    return setlistPresetIds
      .map((id) => byId.get(id))
      .filter((p): p is SignalChainConfigDto => Boolean(p))
  }, [allPresets, setlistPresetIds])

  const activeSetlistIdx = setlistPresets.findIndex((p) => p.presetId === chain.presetId)

  if (!open) return null

  const hasNote = tuner.active && tuner.noteName && tuner.noteName !== "--"
  const cents = hasNote ? Math.max(-50, Math.min(50, tuner.cents)) : 0
  const inTune = hasNote && Math.abs(cents) <= 5
  const inPct = linearToPct(Math.max(inMeterL, inMeterR))
  const outPct = linearToPct(Math.max(meterL, meterR))
  const limiterLabel =
    outputLimiterMode === 1 ? "LIMIT" : outputLimiterMode === 2 ? "AUTO-LVL" : "SOFT"

  const stepSetlist = (delta: number) => {
    if (setlistPresets.length === 0) {
      onStepPreset(delta)
      return
    }
    const base = activeSetlistIdx >= 0 ? activeSetlistIdx : 0
    const next = (base + delta + setlistPresets.length) % setlistPresets.length
    onLoadPreset(setlistPresets[next])
  }

  const addCurrentToSetlist = () => {
    if (setlistPresetIds.includes(chain.presetId)) return
    onSaveSetlist([...setlistPresetIds, chain.presetId])
  }

  const moveSetlistItem = (idx: number, delta: number) => {
    const nextIdx = idx + delta
    if (nextIdx < 0 || nextIdx >= setlistPresetIds.length) return
    const next = [...setlistPresetIds]
    const tmp = next[idx]
    next[idx] = next[nextIdx]
    next[nextIdx] = tmp
    onSaveSetlist(next)
  }

  const removeSetlistItem = (idx: number) => {
    onSaveSetlist(setlistPresetIds.filter((_, i) => i !== idx))
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={tx("스테이지 퍼포먼스 HUD", "Stage Performance HUD")}
      className="fixed inset-0 z-50 bg-[#07090b] text-[#f5f7f6] flex flex-col p-6 md:p-8 select-none overflow-hidden"
    >
      {/* Top Bar: Preset Title + Tempo/Limiter/AB/Setlist/Close */}
      <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-5">
        <div className="flex items-center gap-3 min-w-0">
          <Button
            size="lg"
            variant="oled"
            onClick={() => stepSetlist(-1)}
            className="h-14 w-14 rounded-2xl border-white/20"
            aria-label={tx("이전 곡/프리셋", "Previous Song / Preset")}
          >
            <ChevronLeft className="size-7" />
          </Button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-primary">
              <span>{chain.presetId}</span>
              {setlistPresets.length > 0 && activeSetlistIdx >= 0 && (
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                  SET {activeSetlistIdx + 1}/{setlistPresets.length}
                </span>
              )}
              <span className="text-white/40">·</span>
              <span className="text-white/70">SCENE {SCENE_LABELS[chain.activeScene] || "A"}</span>
            </div>
            <h2 className="font-display font-light text-3xl md:text-5xl tracking-[-0.03em] truncate">
              {chain.presetName}
            </h2>
          </div>
          <Button
            size="lg"
            variant="oled"
            onClick={() => stepSetlist(1)}
            className="h-14 w-14 rounded-2xl border-white/20"
            aria-label={tx("다음 곡/프리셋", "Next Song / Preset")}
          >
            <ChevronRight className="size-7" />
          </Button>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onCycleLimiterMode}
            className={`h-11 px-4 rounded-xl border font-mono text-xs font-semibold tracking-wider cursor-pointer transition-colors ${
              outputLimiterMode === 1
                ? "border-signal-warn bg-signal-warn/20 text-signal-warn"
                : outputLimiterMode === 2
                  ? "border-emerald-400 bg-emerald-400/20 text-emerald-300"
                  : "border-white/18 bg-white/[0.06] text-white/80 hover:bg-white/10"
            }`}
          >
            OUT: {limiterLabel}
          </button>

          <button
            type="button"
            onClick={onToggleAbCompare}
            className={`h-11 px-4 rounded-xl border font-mono text-xs font-semibold tracking-wider cursor-pointer transition-colors ${
              abCompareActive
                ? "border-primary bg-primary text-white shadow-[0_0_20px_rgba(255,107,36,0.45)]"
                : "border-white/18 bg-white/[0.06] text-white/80 hover:bg-white/10"
            }`}
          >
            A/B: {abCompareActive ? abCompareSlot : "LIVE"}
          </button>

          <button
            type="button"
            onClick={() => setSetlistDrawerOpen((v) => !v)}
            className={`h-11 px-4 rounded-xl border font-mono text-xs font-semibold tracking-wider inline-flex items-center gap-2 cursor-pointer transition-colors ${
              setlistDrawerOpen
                ? "border-primary bg-primary/20 text-primary"
                : "border-white/18 bg-white/[0.06] text-white/85 hover:bg-white/10"
            }`}
          >
            <ListMusic className="size-4" />
            <span>SETLIST ({setlistPresets.length})</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="h-11 px-4 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 font-mono text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <X className="size-4" />
            <span>ESC</span>
          </button>
        </div>
      </div>

      {/* Main High-Contrast Grid */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-6 py-6">
        {/* Giant Tuner + I/O Meters + Metronome Pulse */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-3xl border border-white/12 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-white/50">
              STAGE TUNER · 440Hz
            </span>
            <button
              type="button"
              onClick={onToggleTunerMute}
              className={`h-9 px-3.5 rounded-full border font-mono text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                tunerMute
                  ? "border-signal-hot bg-signal-hot/25 text-signal-hot"
                  : "border-white/15 bg-white/[0.06] text-white/75 hover:bg-white/10"
              }`}
            >
              {tunerMute ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
              <span>{tunerMute ? tx("튜너 뮤트 ON", "TUNER MUTE") : tx("바이패스 음량", "AUDIBLE")}</span>
            </button>
          </div>

          <div className="flex flex-col items-center justify-center py-4">
            <div
              className={`font-display font-light text-8xl md:text-9xl leading-none tracking-tight tabular-nums transition-colors ${
                inTune ? "text-emerald-400" : hasNote ? "text-white" : "text-white/20"
              }`}
            >
              {hasNote ? `${tuner.noteName}${tuner.octave}` : "--"}
            </div>
            <div className="mt-3 font-mono text-lg tabular-nums text-white/70">
              {hasNote
                ? `${cents >= 0 ? "+" : ""}${cents.toFixed(1)} cents · ${tuner.freqHz.toFixed(1)} Hz`
                : tx("줄을 튕기면 자동 인식", "Pluck a string to tune")}
            </div>
            {/* High-Contrast Center Needle Bar */}
            <div className="mt-5 w-full max-w-sm h-4 rounded-full bg-white/10 relative overflow-hidden border border-white/15">
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-emerald-400/70" />
              {hasNote && (
                <div
                  className={`absolute top-0.5 bottom-0.5 w-3 -ml-1.5 rounded-full transition-all duration-75 ${
                    inTune ? "bg-emerald-400 shadow-[0_0_16px_#34d399]" : "bg-primary"
                  }`}
                  style={{ left: `${((cents + 50) / 100) * 100}%` }}
                />
              )}
            </div>
          </div>

          {/* Live Meters & Tempo / Click Strip */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs text-white/60">
                  <span>INPUT</span>
                  <span className={inClip ? "text-signal-hot font-bold" : ""}>
                    {inClip ? "PEAK!" : `${chain.inputGainDb >= 0 ? "+" : ""}${chain.inputGainDb.toFixed(1)} dB`}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-75 ${
                      inClip ? "bg-signal-hot" : "bg-emerald-400"
                    }`}
                    style={{ width: `${inPct}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs text-white/60">
                  <span>OUTPUT</span>
                  <span className={clip ? "text-signal-hot font-bold" : ""}>
                    {clip ? "PEAK!" : `${chain.outputGainDb >= 0 ? "+" : ""}${chain.outputGainDb.toFixed(1)} dB`}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-75 ${
                      clip ? "bg-signal-hot" : "bg-primary"
                    }`}
                    style={{ width: `${outPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={onTapTempo}
                className="h-12 px-5 rounded-2xl border border-white/20 bg-white/[0.06] hover:bg-white/12 font-mono text-base font-bold tabular-nums cursor-pointer"
              >
                TAP · {Math.round(chain.tempoBpm ?? 120)} BPM
              </button>

              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: metronome.beatsPerBar || 4 }, (_, i) => {
                    const isActiveBeat = metronome.enabled && (metronome.currentBeat ?? 0) === i
                    return (
                      <span
                        key={i}
                        className={`size-3.5 rounded-full transition-all duration-75 ${
                          isActiveBeat
                            ? i === 0
                              ? "bg-primary scale-125 shadow-[0_0_14px_#ff6b24]"
                              : "bg-emerald-400 scale-115 shadow-[0_0_12px_#34d399]"
                            : "bg-white/15"
                        }`}
                      />
                    )
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => onSetMetronome({ enabled: !metronome.enabled })}
                  className={`h-11 px-4 rounded-xl border font-mono text-xs font-semibold cursor-pointer ${
                    metronome.enabled
                      ? "border-primary bg-primary text-white"
                      : "border-white/20 bg-white/[0.06] text-white/80 hover:bg-white/10"
                  }`}
                >
                  CLICK {metronome.enabled ? "ON" : "OFF"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: 8 Giant Stomp Scene Tiles or Setlist Manager */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-3xl border border-white/12 bg-white/[0.03] p-6 min-h-0">
          {setlistDrawerOpen ? (
            <div className="flex-1 min-h-0 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="font-mono text-xs tracking-[0.14em] uppercase text-white/60">
                  {tx("라이브 셋리스트 순서 편집", "LIVE SETLIST ORDER")}
                </div>
                <Button
                  size="sm"
                  variant="signal"
                  onClick={addCurrentToSetlist}
                  disabled={setlistPresetIds.includes(chain.presetId)}
                >
                  <Plus className="size-4" />
                  {tx(`현재 프리셋(${chain.presetId}) 추가`, `Add ${chain.presetId}`)}
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {setlistPresets.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-white/40 font-mono text-sm">
                    {tx(
                      "셋리스트가 비어 있습니다. 상단 버튼을 눌러 현재 곡 프리셋을 추가하세요.",
                      "Setlist is empty. Add the current preset above."
                    )}
                  </div>
                ) : (
                  setlistPresets.map((p, idx) => {
                    const isCurrent = p.presetId === chain.presetId
                    return (
                      <div
                        key={`${p.presetId}-${idx}`}
                        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border transition-colors ${
                          isCurrent
                            ? "border-primary bg-primary/15"
                            : "border-white/12 bg-white/[0.04] hover:bg-white/[0.08]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onLoadPreset(p)}
                          className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <span className="font-mono text-sm font-bold text-primary w-8 shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/10 shrink-0">
                            {p.presetId}
                          </span>
                          <span className="text-lg font-medium truncate">{p.presetName}</span>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            size="icon-sm"
                            variant="oled"
                            disabled={idx === 0}
                            onClick={() => moveSetlistItem(idx, -1)}
                          >
                            <ArrowUp className="size-4" />
                          </Button>
                          <Button
                            size="icon-sm"
                            variant="oled"
                            disabled={idx === setlistPresets.length - 1}
                            onClick={() => moveSetlistItem(idx, 1)}
                          >
                            <ArrowDown className="size-4" />
                          </Button>
                          <Button
                            size="icon-sm"
                            variant="oled"
                            onClick={() => removeSetlistItem(idx)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-white/50">
                  {tx("풋스위치 씬 1–8 (터치 / 키보드 1–8)", "STOMP SCENES A–H (KEYS 1–8)")}
                </span>
                {setlistPresets.length > 0 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto max-w-[380px]">
                    {setlistPresets.map((p, idx) => (
                      <button
                        key={p.presetId}
                        type="button"
                        onClick={() => onLoadPreset(p)}
                        className={`px-2.5 py-1 rounded-full font-mono text-[11px] shrink-0 cursor-pointer ${
                          p.presetId === chain.presetId
                            ? "bg-primary text-white font-bold"
                            : "bg-white/10 text-white/70 hover:bg-white/20"
                        }`}
                      >
                        {idx + 1}. {p.presetId}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {SCENE_LABELS.map((label, idx) => {
                  const active = chain.activeScene === idx
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => onSelectScene(idx)}
                      className={`rounded-2xl border p-5 flex flex-col items-start justify-between text-left transition-all cursor-pointer ${
                        active
                          ? "border-primary bg-primary text-white shadow-[0_16px_38px_rgba(255,107,36,0.42)] scale-[1.02]"
                          : "border-white/15 bg-white/[0.05] text-white/85 hover:bg-white/12"
                      }`}
                    >
                      <div className="w-full flex items-center justify-between font-mono text-xs opacity-75">
                        <span>KEY {idx + 1}</span>
                        <span
                          className={`size-2.5 rounded-full ${
                            active ? "bg-white" : "bg-white/25"
                          }`}
                        />
                      </div>
                      <div>
                        <div className="font-display text-4xl font-light tracking-tight">
                          SCENE {label}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
