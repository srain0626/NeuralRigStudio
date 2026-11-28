---
name: "NeuralRig Studio — Silver-Mist & Obsidian UI System"
description: "Minimalist tactile studio UI pairing Silver-Mist daylight canvases, recessed Obsidian OLED stages, Liquid Glass floating controls, and Tangerine signal illumination."
colors:
  mist-canvas: "#d5dcd9"
  mist-card: "#f4f6f5"
  mist-popover: "#f7f9f8"
  mist-secondary: "#e2e8e5"
  mist-muted: "#c7d0cc"
  mist-ink: "#0b0e10"
  mist-ink-muted: "#51595b"
  mist-accent-surface: "#dde3e0"
  obsidian-canvas: "#0a0f12"
  obsidian-card: "#11171b"
  obsidian-popover: "#141b20"
  obsidian-secondary: "#182025"
  obsidian-muted: "#141b1f"
  obsidian-ink: "#f5f7f6"
  obsidian-ink-muted: "#8a9599"
  obsidian-accent-surface: "#1e282e"
  oled-stage: "#0d1113"
  oled-elevated: "#14191c"
  oled-deep: "#070a0d"
  oled-hud: "#07090b"
  oled-ink-muted: "#828d91"
  tangerine-signal: "#ff6b24"
  tangerine-warm: "#ff8c42"
  signal-ok-light: "#15803d"
  signal-ok-oled: "#34d399"
  signal-live-start: "#10b981"
  signal-live-end: "#059669"
  signal-danger-light: "#dc2626"
  signal-danger-dark: "#ef4444"
typography:
  display:
    fontFamily: "\"Paperlogy\", \"Space Grotesk Variable\", \"SUIT Variable\", -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "\"Paperlogy\", \"Space Grotesk Variable\", \"SUIT Variable\", -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "\"Paperlogy\", \"Space Grotesk Variable\", \"SUIT Variable\", -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"SUIT Variable\", \"Space Grotesk Variable\", -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"IBM Plex Mono\", \"SUIT Variable\", ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  cad: "2px"
  xs: "4px"
  badge: "6px"
  button: "8px"
  row: "10px"
  menu: "12px"
  tile: "14px"
  card: "16px"
  sheet: "18px"
  stage: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  dock-clearance: "78px"
components:
  button-signal:
    backgroundColor: "{colors.tangerine-signal}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "6px 14px"
    height: "32px"
  button-signal-hover:
    backgroundColor: "{colors.tangerine-warm}"
    textColor: "#ffffff"
  button-primary:
    backgroundColor: "{colors.mist-ink}"
    textColor: "{colors.mist-canvas}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "6px 14px"
    height: "32px"
  button-keycap:
    backgroundColor: "{colors.mist-card}"
    textColor: "{colors.mist-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "6px 12px"
    height: "28px"
  button-oled:
    backgroundColor: "{colors.oled-elevated}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "6px 12px"
    height: "32px"
  card-surface:
    backgroundColor: "{colors.mist-card}"
    textColor: "{colors.mist-ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.mist-canvas}"
    textColor: "{colors.mist-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xs}"
    padding: "4px 10px"
    height: "32px"
  badge-oled:
    backgroundColor: "{colors.oled-stage}"
    textColor: "{colors.obsidian-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "2px 8px"
  liquid-dock-btn:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.mist-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
  liquid-dock-btn-active:
    backgroundColor: "{colors.tangerine-signal}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "36px"
---

# Design System: NeuralRig Studio

## Overview

**Creative North Star: "The Tactile Studio Atelier"**

NeuralRig Studio의 UI/UX는 정밀 하드웨어 오디오 스튜디오의 물성과 Toss 스타일의 극단적인 점진적 공개(Progressive Disclosure)를 하나로 결합한 디자인 시스템입니다. 평상시 화면에는 현재 프리셋, 씬(A–H), 그리고 중앙의 다크 옵시디언(OLED) 시그널 체인 스테이지만 노출하고, 파라미터 인스펙터·루퍼·오디오 설정·전체 도구는 사용자가 클릭하거나 호출할 때만 하단 플로팅 시트, 상향 팝오버, 커맨드 팔레트(`Ctrl+K` / `/`)로 부드럽게 떠오릅니다.

이 시스템은 차가운 은빛 세이지 회색 캔버스(`Silver-Mist`)와 깊은 흑요석 밤 캔버스(`Obsidian Night`)를 양극단 테마로 가지며, 밝은 작업 공간 한가운데에도 하드웨어 장비처럼 깊이 패여 들어간 다크 OLED 스테이지를 배치하여 시각적 앵커를 형성합니다. 모든 버튼과 인디케이터는 물리적 LED가 점등되듯 `260ms–320ms`의 부드러운 이징(`cubic-bezier(0.22, 1, 0.36, 1)`)으로 반응하며, 장식용 이모지나 산만한 설명문 대신 `?` 호버 툴팁(`HelpHint`)과 고정폭 숫자(`tabular-nums`)로 정보 밀도를 통제합니다.

**Key Characteristics:**
- **점진적 공개(Progressive Disclosure):** 첫 화면에서 복잡한 컨트롤을 숨기고, 하단 중앙 3버튼 **Liquid Glass Floating Dock**(`오디오 시작` · `녹음` · `메뉴`)과 컨텍스트 메뉴로 모든 보조 기능을 수납합니다.
- **이중 명도 + 함몰형 OLED 무대:** 밝은 `Silver-Mist` 캔버스(`#d5dcd9`) 위에서도 핵심 작업 영역은 다크 옵시디언 스테이지(`#0d1113`)로 격리해 시선과 대비를 집중시킵니다.
- **부드러운 표면 점등(Soft Illumination):** 상태 전환 시 즉각 점멸하지 않고 광원 오라와 섀도우가 부드럽게 켜지며, 누를 때 `scale(0.965)`의 물리적 타건감을 제공합니다.
- **리스트 넘침 zero 원칙:** 모든 목록·셀렉트·배지·스크롤 영역은 긴 문자열을 절대 레이아웃 바깥으로 흘리지 않고 말줄임(`...`)으로 절단합니다.

## Colors

전체 팔레트는 절제된 무채색 세이지-미스트/옵시디언 표면 위에 단 하나의 활성 신호색인 탠저린 오렌지(`#ff6b24`)와 최소한의 텔레메트리 시맨틱 컬러만 허용합니다.

### Primary
- **Tangerine Signal** (`#ff6b24`): 오디오 엔진 활성, 선택된 슬롯 링, 액티브 인디케이터, 주요 CTA(`variant="signal"`), 하단 녹음 독 활성 그라데이션 등 사용자의 주의와 에너지 흐름이 집중되는 유일한 브랜드 포인트 컬러입니다.
- **Amber Warm** (`#ff8c42`): 호버/그라데이션 2차 광원, 드라이브 카테고리 악센트, 소프트 경고(`--signal-warn`)에 사용합니다.

### Secondary
- **Engine Emerald Live** (`#10b981` → `#059669` / OLED `#34d399` / Light `#15803d`): 실시간 오디오 엔진 가동 중(`data-audio="live"`), 튜너 정음(±5 cents), 정상/통과(`Badge variant="ok"`) 상태에만 제한적으로 사용합니다.
- **Studio Alert Red** (Light `#dc2626` / Dark `#ef4444`): 파괴적 작업(슬롯 제거, 사용자 프리셋 삭제) 및 오류 상태에 사용합니다.
- **Equipment Category Coding**: 하드웨어 모듈 타일 좌측/상단 스트립과 아이콘 틴트에만 쓰이는 기능적 분류 색상입니다(`--cat-amp: #ff6b24`, `--cat-cab: #4353ff`/`#6366f1`, `--cat-delay: #0e8a7d`/`#2dd4bf`, `--cat-reverb: #2b8a6e`/`#34d399`, `--cat-mod: #15803d`/`#4ade80`, `--cat-eq: #2563eb`/`#60a5fa`, `--cat-pitch: #c83e7b`/`#f472b6`).

### Neutral
- **Silver-Mist Daylight (`data-theme="mist"`, 기본값):** 캔버스 `#d5dcd9`, 카드 `#f4f6f5`, 팝오버 `#f7f9f8`, 보조 면 `#e2e8e5`, 음소거 면 `#c7d0cc`, 주 잉크 `#0b0e10`, 보조 잉크 `#51595b`, 헤어라인 보더 `rgba(11, 14, 16, 0.11)`.
- **Obsidian Night (`data-theme="obsidian"`):** 캔버스 `#0a0f12`, 카드 `#11171b`, 팝오버 `#141b20`, 보조 면 `#182025`, 주 잉크 `#f5f7f6`, 보조 잉크 `#8a9599`, 헤어라인 보더 `rgba(255, 255, 255, 0.10)`.
- **Recessed OLED Stage (`surface-oled`):** Mist에서는 `#0d1113`(상승면 `#14191c`), Obsidian에서는 `#070a0d`(상승면 `#10161a`), 스테이지 전용 텍스트 `#f5f7f6` / 뮤트 `#828d91`를 사용하며, 공연용 Stage HUD는 `#07090b` 풀스크린 암실 배경을 사용합니다.

**The One Signal Rule.** 한 화면에서 탠저린 신호색(`#ff6b24`)은 현재 활성 포커스, 선택된 블록, 또는 핵심 CTA 등 전체 시야 면적의 10% 이하로만 점등해 시그널의 희소성과 판독성을 유지합니다.

**The Recessed Stage Rule.** 밝은 `Silver-Mist` 테마에서도 시그널 체인·오실로스코프·요약 팟(Pod) 같은 핵심 계측 작업대는 반드시 다크 OLED 표면(`#0d1113`)으로 감싸 빛 반사가 없는 콘솔 계기판처럼 대비를 고정합니다.

## Typography

**Display Font:** `Paperlogy` (Weight `300` Light / `400` Regular, fallback `Space Grotesk Variable`, `SUIT Variable`)
**Body Font:** `SUIT Variable` (Weight `100–900` 가변, 한글 자간 및 직선성 최적화)
**Label/Mono Font:** `IBM Plex Mono` (`tabular-nums`, fallback `ui-monospace`)

**Character:** 기하학적으로 넓게 뻗는 `Paperlogy 300 Light` 디스플레이 제목이 미니멀한 여백 속에서 고급 오디오 장비의 각인처럼 자리 잡고, `SUIT Variable`이 한글/영문 UI 본문을 균일하게 받치며, `IBM Plex Mono`가 모든 수치(dB, ms, BPM, Hz)의 폭을 고정합니다. 데스크톱 웹뷰(WebView2 등)에서도 인터넷 없이 렌더링되도록 `/fonts/*.woff2` 오프라인 번들링을 표준으로 삼습니다.

### Hierarchy
- **Display** (`300`, `25px–28px`, line-height `1.2`, tracking `-0.025em`): 상단 프리셋 제목(`presetName`), 메인 뷰 `<h1>`, 마케팅 히어로 타이틀(`clamp(2.75rem, 4.85vw, 4.45rem)`).
- **Headline** (`300`, `17px–24px`, line-height `1.25`, tracking `-0.02em`): 스포트라이트 투어 제목, 모달 헤더, 스테이지 HUD 곡 제목(`3xl–5xl`).
- **Title** (`300–500`, `14px–16px`, line-height `1.35`, tracking `-0.02em`): 다이얼로그/시트/카드 헤더(`DialogTitle`, `SheetTitle`, `CardTitle`).
- **Body** (`400–500`, `12px–13.5px`, line-height `1.5`, `word-break: keep-all`): 일반 UI 라벨, 버튼 텍스트(`12px`), 목록 행(`12px`), `?` 툴팁 설명(`11.5px`).
- **Label** (`600`, `10px–11px`, tracking `0.08em–0.14em`, uppercase, Mono): `.nr-whisper` 위스퍼 섹션 헤더(`10px`), 프리셋 ID(`1A`), 배지(`10px`), 단축키 `<kbd>` 칩(`10px`).

**The Tabular Readout Rule.** dB, 레이턴시(ms), BPM, 게인(dB), 주파수(Hz) 등 실시간으로 변하는 모든 숫자는 반드시 `font-mono tabular-nums`를 적용해 값이 변할 때 레이아웃이 좌우로 흔들리지 않게 합니다.

**The Keep-All Discipline.** 모든 한글 UI 본문은 전역 `word-break: keep-all`을 적용해 어절 중간이 끊기는 현상을 막고, 대신 좁은 컨테이너(목록 행·셀렉트·배지)에는 `min-w-0` + `truncate`를 강제해 한 줄 말줄임(`...`)으로 깔끔하게 정리합니다.

## Layout

**Spatial Blueprint:** 전체 앱 뷰포트는 `h-full overflow-hidden`의 고정 100vh 단일 창 구조를 유지하며(마케팅 랜딩 페이지는 예외), 다음 5개의 수직 레이어로 화면을 구성합니다.

1. **Borderless Top Bar (`h-14 px-6 shrink-0`):** 좌측에는 SVG 파형 브랜드 마크 + 워드마크(`16px`, 서브 뷰일 때만 `← 스튜디오로 돌아가기` 필 버튼), 우측에는 조건부 상태 필(DAW VST3/CLAP BPM Sync, `MIDI LEARN…` 활성 표시)만 배치합니다.
2. **Ambient Aura Layer (`.nr-ambient-aura`):** 좌상단(`top: -18%; left: -8%; width: 64vw; height: 70vh`)에 고정된 부드러운 탠저린 방사형 그라데이션이 배경 전체에 은은한 온도감을 부여합니다(단, `pointer-events: none`, `z-index: 0`).
3. **Hero Centerpiece Workspace (`max-w-[1300px] mx-auto px-6`):** `flex-1 min-h-0 flex flex-col justify-center gap-6`로 프리셋/씬 바 + 2x8 다크 옵시디언 시그널 스테이지를 화면 수직 중앙에 띄웁니다. 하단 인스펙터나 루퍼 시트가 열리면 `pb-16`에서 `pb-72`로 패딩을 트랜지션해 시트가 스테이지를 가리지 않게 위로 밀어 올립니다.
4. **Bottom-Center Liquid Glass Floating Dock (`fixed bottom-5 left-1/2 -translate-x-1/2 z-40`):** `p-1.5 gap-1.5` 캡슐 바 안에 3개의 핵심 트리거(`오디오 시작/실시간 ms` | `녹음 (L)` | `메뉴` 팝오버)만 상시 부유시킵니다. 보조 메뉴(`Menu`)는 독 위(`side="top" sideOffset={12}`)로 열리는 `w-80` 팝오버 안에 계정 동기화 카드, 테마/언어 토글, 2x2 빠른 도구 그리드, 워크스페이스/진단 링크를 계층화합니다.
5. **Dock-Clearing Floating Bottom Sheets (`fixed inset-x-0 bottom-[80px] z-30 mx-auto w-[min(960px,calc(100vw-48px))]`):** 장비 파라미터 인스펙터 및 루퍼/녹음기 데크는 하단 리퀴드 독과 최소 `8px–12px` 간격을 두고 `bottom-[78px]`–`bottom-[80px]` 위에 `nr-float-up` 모션으로 떠오릅니다.
6. **Fullscreen Stage Performance HUD (`fixed inset-0 z-50 bg-[#07090b]`):** `Shift+S`로 진입하는 무대 공연용 12-컬럼(5:7) 암실 레이아웃으로, 거대 튜너·I/O 미터·A/B·리미터·세트리스트 드로어를 원거리 시인성에 맞춰 제공합니다.

## Elevation & Depth

이 시스템은 **Tonal Layering(면 색차 계층)**과 **Soft Ambient Shadow + Micro Rim-Highlight**를 함께 사용하는 하이브리드 깊이 체계를 따릅니다. 기본 정지 상태의 요소는 극도로 절제된 그림자를 유지하고, 부유 레이어·활성 LED·호버 상태에서만 깊이와 발광이 살아납니다.

### Shadow & Material Vocabulary
- **Card Surface Lift**: `0 14px 36px rgba(11, 14, 16, 0.08)` (`Card`), 리스트 패널 `0 18px 42px rgba(11, 14, 16, 0.08)`
- **Recessed OLED Stage**: `0 26px 56px rgba(11, 14, 16, 0.18)` + 상단 좌측 탠저린 앰비언트 글로우(`radial-gradient(circle at 18% 0%, rgba(255, 118, 42, 0.22) 0%, transparent 56%)`)
- **Floating Sheet / Popover**: `0 24px 64px rgba(11, 14, 16, 0.22)` (`backdrop-blur-md`), Dialog/Sheet `0 32px 76px rgba(11, 14, 16, 0.28)` + 오버레이 `bg-black/45 backdrop-blur-[3px]`
- **Liquid Glass Dock (`.nr-liquid-dock`)**: `backdrop-filter: blur(26px) saturate(190%)`, Mist 상단 반사 림 `inset 0 1px 0.5px rgba(255, 255, 255, 0.95)`, 외부 낙하 그림자 `0 16px 40px rgba(11, 14, 16, 0.15), 0 2px 8px rgba(11, 14, 16, 0.06)` (Obsidian에서는 `0 18px 44px rgba(0, 0, 0, 0.55)`)
- **Signal Halo (Active Tangerine)**: `0 6px 20px rgba(255, 107, 36, 0.34)` → 호버 `0 10px 26px rgba(255, 107, 36, 0.44)` (`button-signal`), 녹음 점등 `0 8px 26px rgba(255, 107, 36, 0.46)`

**The Quiet Rest Rule.** 정지 상태의 카드와 입력창은 그림자 없이 헤어라인 보더(`rgba(11, 14, 16, 0.11)` / `rgba(255, 255, 255, 0.10)`)로 경계를 긋고, 부유 독·팝오버·호버 상태에만 입체 그림자를 부여합니다.

**The Soft Illumination Rule.** 모든 버튼·독 알약·모듈 타일의 상태 전환은 즉시 바뀌지 않고 `260ms–320ms cubic-bezier(0.22, 1, 0.36, 1)`로 광원과 그림자가 번지듯 점등되며, 클릭 시에는 `100ms`의 `scale(0.965)` 탄성으로 손끝 피드백을 돌려줍니다.

## Shapes

기능 위계와 물리적 역할에 따라 엄격한 11단계 모서리 반경(`rounded`) 스케일을 사용합니다.

- **CAD Editorial (`2px`, `--radius-sm`)**: 마케팅 랜딩(`cloud/`)의 솔리드/고스트 버튼과 옵시디언 쇼케이스 박스, 45° 챔퍼드(`clip-path: polygon(...)`) 수평선·푸터 컷아웃 등 건축 도면 감성을 강조할 때 사용합니다.
- **Form Controls (`4px`, `--radius-md`)**: 인풋(`Input`), 셀렉트 트리거(`SelectTrigger`), 메뉴 아이템(`rounded-sm`).
- **Badges & Close Buttons (`6px`)**: `Badge`, 다이얼로그 닫기 아이콘 버튼.
- **Standard Buttons (`8px`)**: 모든 `Button` 기본 반경.
- **Interactive List Rows & Tooltips (`10px`)**: 프리셋/모델 리스트 아이템, 메뉴 내부 2x2 빠른 도구 타일, 다크 OLED `TooltipContent`.
- **Context & Sub-Panels (`12px`)**: 우클릭 `ContextMenuContent`, 계정 동기화 카드, 코치마크 팁 박스.
- **Hardware Grid Tiles (`14px`)**: 2x8 시그널 체인 내 개별 이펙터/앰프 슬롯 블록 및 빈 `+` 소켓.
- **Primary Containers (`16px`)**: `Card`, `DialogContent`, `PopoverContent`, 비주얼라이저 캔버스, `nr-obsidian-pod`.
- **Floating Drawers (`18px`)**: 도크 상단 메뉴 팝오버, 하단 플로팅 인스펙터/루퍼 시트.
- **Console Stage (`24px`)**: 메인 중앙 2x8 `nr-obsidian-stage` 외곽 쉘.
- **Full Capsules (`9999px`)**: `.nr-liquid-dock`, `.nr-liquid-btn`, 세그먼트 필, 상태 토글 칩(`AUTO`, `I/O Lock`, `SOFT/LIMIT/AUTO-LVL`).

## Components

### Buttons
- **Shape:** 표준 앱 UI는 `8px` 반경(`rounded-[8px]`), 독 버튼·아이콘 스텝퍼·모드 칩은 `9999px` 알약형, 마케팅 랜딩은 `2px` 각진 CAD 버튼.
- **Variants (`button.tsx` 9종):**
  - `signal`: 탠저린 `#ff6b24` 배경 + 화이트 텍스트 + 상단 `inset 0 1px 0 rgba(255,255,255,0.28)` + 오렌지 글로우, 호버 시 `-1px` 리프트.
  - `default`: 잉크 블랙(`#0b0e10` / Dark `#f5f7f6`) 배경 + 반전 텍스트.
  - `keycap`: 카드 면 배경 + 헤어라인 보더 + `font-mono` (하드웨어 키캡 감성).
  - `oled`: 다크 상승면(`#14191c`) + 화이트 알파 보더 + `font-mono` (다크 스테이지/HUD 내부 전용).
  - `outline` / `secondary` / `ghost` / `destructive` / `link`: 보조 제어 및 파괴적 작업.
- **Motion:** 전역 `button:not(:disabled)`에 `260ms–320ms cubic-bezier(0.22, 1, 0.36, 1)` 배경/테두리/그림자/변형 트랜지션과 `:active { transform: scale(0.965); transition-duration: 100ms; }` 적용.

### Liquid Glass Floating Dock (`nr-liquid-dock` + `nr-liquid-btn`)
- **Structure:** 화면 하단 `bottom-5` 중앙 고정 캡슐(`9999px`)에 세로 헤어라인 구분선(`w-px h-4 bg-foreground/12`)으로 3개 제어(`Start Audio` · `Record (L)` · `Menu`)를 분리 배치합니다.
- **States:**
  - `data-audio="idle"`: Mist에서는 차콜 그라데이션 블랙 필 + 오렌지 재생 삼각형, Obsidian에서는 고대비 화이트 필.
  - `data-audio="live"`: 에메랄드 그라데이션(`#10b981` → `#059669`) + 정지 사각형 + 실시간 `ms` 레이턴시 표시.
  - `data-recording="true"`: 루퍼/녹음/리앰핑 활성 시 탠저린 그라데이션(`#ff6b24` → `#ff8547`) + 발광 흰색 펄스 도트.
  - `data-active="true"`: 열려 있는 시트/메뉴 버튼에 고대비 반전 캡슐 점등.

### Recessed OLED Stage & 2x8 Hardware Signal Grid (`CortexGrid.tsx`)
- **Top I/O Telemetry Strip:** 스테이지 상단 구분선 위에 상시 노출되는 듀얼 피크 미터(`IN` / `OUT` L/R 로그 스케일 바 `-60 to 0 dBFS`), 마우스 휠 및 더블클릭 0dB 리셋을 지원하는 `-24 ~ +24 dB` 트림 슬라이더, `AUTO` 원클릭 헤드룸 보정(`-6 dBFS`), `I/O Lock` 프리셋 간 게인 고정, `SOFT / LIMIT / AUTO-LVL` 3단 리미터 순환 칩을 배치합니다.
- **Tiles (`h-[86px] max-w-[126px] rounded-[14px]`):** 빈 슬롯은 점선 테두리 + `+` 아이콘, 장착 슬롯은 카테고리 색 코딩 + 1차 파라미터 헤어라인 게이지 바 + 우클릭 `ContextMenu`(교체, 바이패스, 복사/붙여넣기, MIDI Learn, 초기화, 제거) + 드래그 앤 드롭 스왑을 제공합니다.

### Cards / Containers & Floating Sheets
- **Corner Style:** 일반 카드 `16px`, 하단 플로팅 인스펙터/루퍼 시트 `18px`, 툴바 세그먼트 필 `9999px`.
- **Animation:** 상·하향 팝오버는 `.nr-popover-anim`(`240ms cubic-bezier(0.16, 1, 0.3, 1)`), 하단 시트는 `.nr-float-up`(`300ms cubic-bezier(0.16, 1, 0.3, 1)`).

### Inputs / Selects / Command Palette
- **Style:** `h-8`, `4px` 모서리(`rounded-sm`), `text-xs`, 포커스 시 `border-primary` + `ring-2 ring-ring/30`.
- **Truncation Built-In:** `SelectTrigger`는 `[&>span]:truncate [&>span]:min-w-0`, `SelectItem`은 `[&>span:last-child]:block [&>span:last-child]:min-w-0 [&>span:last-child]:truncate`, `SelectContent`는 `max-w-[min(calc(100vw-2rem),26rem)]`을 기본 탑재합니다. `CommandDialog`(`/` 또는 `Ctrl+K`)에는 스크린리더용 `sr-only` 헤더를 포함합니다.

### Tooltips (`Hint`, `HelpHint`) & Context Menus
- **HelpHint (`?` 16px 원형 배지):** 모든 소제목/카드 헤더/필드 라벨 옆의 보조 설명은 화면에 상시 풀지 않고 `size-4 rounded-full font-mono text-[10px]` `?` 트리거로 접어 두어 `80ms` 호버 시 다크 OLED 툴팁(`bg-oled max-w-[260px] rounded-[10px]`)으로 표시합니다. 클릭 가능한 헤더/버튼 내부에 중첩될 때도 HTML 규격 위반이나 부모 클릭 전파가 일어나지 않도록 `<span role="button" tabIndex={0}>` + `stopPropagation()`으로 구현합니다.
- **Hint:** 아이콘 버튼과 단축키가 있는 액션에는 `<Hint content="..." kbd="L" />`로 단축키 `<kbd>` 칩을 함께 노출합니다.

### Spotlight Coachmark Tour (`OnboardingTutorialModal.tsx`)
- **Cutout Architecture:** `<svg><defs><mask>`의 검은 사각형 구멍(step별 `pad`/`rx` 적용)으로 배경을 반투명 암막(`Light: rgba(11,14,16,0.54)`, `Dark: rgba(4,7,9,0.72)`) 처리해 강조할 실제 DOM 요소(`[data-tour="..."]`)만 원본 선명도로 하이라이트합니다.
- **Collision-Free Callout:** `computeCoachmarkPos`가 `preferredSide` 기준 6방향 후보 위치와 뷰포트 여백(`16px`), 스팟과의 겹침 면적(`rectsOverlapArea === 0`)을 계산해 코치마크 카드가 타겟을 절대 가리지 않도록 배치합니다.

### Stage Performance HUD (`StageHudModal.tsx`)
- **Zero-Glare Live Console:** `Shift+S`로 열리는 전체화면 다크 콘솔(`#07090b`)로, 초대형 440Hz 크로매틱 튜너·I/O 미터·탭 템포 메트로놈·`A/B` 톤 비교·`OUT` 리미터·순서 편집 가능한 `SETLIST` 드로어를 제공합니다.

## Do's and Don'ts

### Do:
- **Do** 모든 테마 전환 시 `html[data-theme-switching]` + `requestAnimationFrame` 가드를 사용해 다중 요소의 CSS transition 잔상(플래시)을 제거하고, 네이티브 호스트(WebView2 등)의 타이틀바/DWM 색상도 함께 동기화하세요.
- **Do** Radix `ScrollArea` 내부 리스트에는 반드시 `[&>div]:!block [&>div]:w-full [&>div]:min-w-0`을 적용해 내부 `display: table` 래퍼 때문에 `truncate`가 무력화되는 현상을 방지하세요.
- **Do** `HelpHint`를 버튼/아코디언 헤더 안에 넣을 때 `<button>` 대신 `<span role="button" tabIndex={0}>`과 `e.stopPropagation()`을 사용하고, `DialogContent` / `SheetContent`에는 시각적으로 숨기더라도 `DialogTitle`과 `DialogDescription`(`sr-only` 포함)을 항상 선언하세요.
- **Do** 하단 중앙 고정 바처럼 `translateX(-50%)`로 정렬된 요소에 등장 애니메이션(`.nr-float-up`)을 걸 때는 `transform` 속성 충돌을 막기 위해 위치 래퍼(`inset-x-0 mx-auto` 또는 CSS `translate` 속성)와 애니메이션 타겟을 분리하세요.
- **Do** `@media (prefers-reduced-motion: reduce)`에서 모든 전환 및 키프레임 시간을 `0.01ms`로 축소해 모션 민감 사용자 접근성을 보장하세요.

### Don't:
- **Don't** UI 어디에도 브라우저 기본 `title="..."` 속성을 사용하지 마세요. 모든 툴팁은 통일된 다크 OLED 스타일의 `<Hint>` 또는 `<HelpHint>`만 사용합니다.
- **Don't** 텍스트 대신 장식용 유니코드 이모지를 넣지 마세요. 모든 아이콘은 `lucide-react`(`strokeWidth={1.6–2.0}`) 또는 커스텀 미니멀 라인 SVG로 일관되게 처리합니다.
- **Don't** 첫 화면(At Rest)에 오디오 드라이버 폼, 파라미터 노브 그리드, 로그 콘솔, 마케팅 카피를 상시 펼치지 마세요. 핵심 작업대 외의 요소는 메뉴 팝오버·플로팅 시트·커맨드 팔레트로 분리하세요.
- **Don't** 긴 프리셋 이름, 모델 이름, 사용자 이메일을 줄바꿈하거나 부모 카드 밖으로 넘치게 두지 마세요. 모든 가변 텍스트 컨테이너에 `min-w-0`과 `truncate`를 강제하세요.
