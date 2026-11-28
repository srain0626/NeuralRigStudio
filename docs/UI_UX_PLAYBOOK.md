# NeuralRig Studio UI/UX 재사용 플레이북

> 다른 **React 19 + Tailwind CSS v4 + Radix UI** 프로젝트(데스크톱 WebView2/Electron/Tauri 또는 웹 SaaS 대시보드)로 NeuralRig Studio의 **Silver-Mist & Obsidian UI/UX 아키텍처**를 그대로 이식·재활용하기 위한 실전 엔지니어링 가이드입니다.
>
> - 규범적 디자인 토큰 및 시각 스펙: [DESIGN.md](../DESIGN.md)
> - 기계 판독용 사이드카(CSS 스니펫 포함): [.impeccable/design.json](../.impeccable/design.json)

---

## 1. 시스템 개요 및 빠른 도입 체크리스트

### 언제 이 UI/UX 시스템을 재활용할 것인가?
- **기능은 복잡하지만 첫인상은 극도로 단순해야 하는 앱:** 오디오/영상 워크스테이션, 개발자 도구, AI 에이전트 콘솔, IoT 하드웨어 컨트롤러처럼 설정 항목이 수십 개에 달하지만 기본 화면에서는 핵심 캔버스만 보여주고 싶을 때 가장 효과적입니다.
- **이중 작업 환경(밝은 주간 오피스 vs 야간 스튜디오):** `Silver-Mist`(`#d5dcd9`)와 `Obsidian Night`(`#0a0f12`) 두 테마가 동일한 단일 악센트(`#ff6b24`)와 함몰형 OLED 무대(`#0d1113`)를 공유하므로, 한 세트의 컴포넌트만으로 양극단 환경을 모두 지원합니다.

### 권장 스택 (`web-ui/package.json` 기준)
- **Framework / CSS:** React 19, Tailwind CSS v4 (`@import "tailwindcss";` + `@theme inline`), `class-variance-authority`, `clsx`, `tailwind-merge`
- **Primitives & Icons:** `@radix-ui/react-dialog`, `react-popover`, `react-tooltip`, `react-context-menu`, `react-scroll-area`, `react-select`, `react-slider`, `cmdk`, `lucide-react`, `sonner`
- **Typography:** `Paperlogy` (300/400), `SUIT Variable` (100–900), `IBM Plex Mono`

### 새 프로젝트 6단계 이식 체크리스트
1. **폰트 & CSS 토큰 복사:** `2장`의 `@font-face`, `@theme inline`, `[data-theme="mist"]` / `[data-theme="obsidian"]`, 모션/리퀴드 독 유틸리티를 루트 CSS에 붙여넣습니다.
2. **테마·i18n 프로바이더 연결:** `3장`의 `StudioThemeProvider`(무플래시 전환 가드 포함)와 `I18nProvider`(`tx(ko, en)`)로 앱 루트를 감쌉니다.
3. **Radix 래퍼 가드 복제:** `ScrollArea`, `Select`, `CommandItem`, `Badge`, `Tooltip`/`HelpHint`의 오버플로우·중첩 버튼 방지 클래스를 그대로 가져옵니다.
4. **3-레이어 셸 구성:** 상단 무경계 바(`h-14`) + 중앙 히어로 캔버스 + 하단 중앙 **Liquid Glass Floating Dock**(`fixed bottom-5`)을 배치합니다.
5. **보조 UI 수납:** 상세 파라미터는 도크 위(`bottom-[80px]`) 플로팅 시트로, 전체 메뉴·설정은 상향 팝오버와 `Ctrl+K` 커맨드 팔레트로 숨깁니다.
6. **온보딩 & HUD 연결:** 신규 기능 안내는 SVG 마스크 스포트라이트 투어로, 저조도 전념 작업 모드는 `#07090b` 풀스크린 HUD로 분리합니다.

---

## 2. 복사해서 바로 쓰는 Design Token & Motion CSS

출처: [`web-ui/src/index.css`](../web-ui/src/index.css)

### 2.1 오프라인 폰트 번들링 vs 웹 CDN
데스크톱 앱(WebView2/Tauri/Electron)에서는 오프라인에서도 폰트가 즉시 뜨도록 `public/fonts/`에 `.woff2`를 동봉하는 것이 원칙이며, 웹/마케팅(`cloud/src/app/globals.css`)에서는 CDN URL과 `font-display: swap`을 사용합니다.

```css
@import "tailwindcss";

/* Desktop App (Offline Bundled: public/fonts/) */
@font-face {
  font-family: "Paperlogy";
  font-weight: 300;
  font-style: normal;
  font-display: swap;
  src: url("/fonts/Paperlogy-3Light.woff2") format("woff2");
}
@font-face {
  font-family: "Paperlogy";
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  src: url("/fonts/Paperlogy-4Regular.woff2") format("woff2");
}
@font-face {
  font-family: "SUIT Variable";
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
  src: url("/fonts/SUIT-Variable.woff2") format("woff2-variations");
}
```

### 2.2 Tailwind v4 `@theme inline` 및 이중 테마 변수

```css
@theme inline {
  --font-display: "Paperlogy", "Space Grotesk Variable", "SUIT Variable", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-sans: "SUIT Variable", "Space Grotesk Variable", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "SUIT Variable", ui-monospace, SFMono-Regular, monospace;

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  /* Recessed OLED Stage & Telemetry Semantics */
  --color-oled: var(--surface-oled);
  --color-oled-elevated: var(--surface-oled-elevated);
  --color-oled-foreground: var(--ink-oled);
  --color-oled-muted: var(--ink-oled-muted);
  --color-oled-border: var(--border-oled);
  --color-signal-hot: var(--signal-hot);
  --color-signal-ok: var(--signal-ok);
  --color-signal-warn: var(--signal-warn);

  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 2px);
}

/* 1. SILVER-MIST (Daylight Default) */
:root,
[data-theme="mist"] {
  --radius: 0.625rem;
  --background: #d5dcd9;
  --foreground: #0b0e10;
  --card: #f4f6f5;
  --card-foreground: #0b0e10;
  --popover: #f7f9f8;
  --popover-foreground: #0b0e10;
  --primary: #ff6b24;
  --primary-foreground: #ffffff;
  --secondary: #e2e8e5;
  --secondary-foreground: #0b0e10;
  --muted: #c7d0cc;
  --muted-foreground: #51595b;
  --accent: #dde3e0;
  --accent-foreground: #0b0e10;
  --destructive: #dc2626;
  --destructive-foreground: #ffffff;
  --border: rgba(11, 14, 16, 0.11);
  --input: rgba(11, 14, 16, 0.15);
  --ring: #ff6b24;
  --cad-line: rgba(11, 14, 16, 0.22);

  --surface-oled: #0d1113;
  --surface-oled-elevated: #14191c;
  --ink-oled: #f5f7f6;
  --ink-oled-muted: #828d91;
  --border-oled: rgba(255, 255, 255, 0.11);

  --signal-hot: #ff6b24;
  --signal-ok: #15803d;
  --signal-warn: #ff8c42;
}

/* 2. OBSIDIAN NIGHT (Low-Light Studio) */
[data-theme="obsidian"] {
  --radius: 0.625rem;
  --background: #0a0f12;
  --foreground: #f5f7f6;
  --card: #11171b;
  --card-foreground: #f5f7f6;
  --popover: #141b20;
  --popover-foreground: #f5f7f6;
  --primary: #ff6b24;
  --primary-foreground: #ffffff;
  --secondary: #182025;
  --secondary-foreground: #f5f7f6;
  --muted: #141b1f;
  --muted-foreground: #8a9599;
  --accent: #1e282e;
  --accent-foreground: #f5f7f6;
  --destructive: #ef4444;
  --destructive-foreground: #ffffff;
  --border: rgba(255, 255, 255, 0.10);
  --input: rgba(255, 255, 255, 0.14);
  --ring: #ff6b24;
  --cad-line: rgba(255, 255, 255, 0.18);

  --surface-oled: #070a0d;
  --surface-oled-elevated: #10161a;
  --ink-oled: #f5f7f6;
  --ink-oled-muted: #7f8b90;
  --border-oled: rgba(255, 255, 255, 0.11);

  --signal-hot: #ff6b24;
  --signal-ok: #34d399;
  --signal-warn: #ff8c42;
}
```

### 2.3 전역 버튼 점등 모션, 무플래시 가드, 앰비언트/OLED/Liquid Glass CSS

```css
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html,
  body,
  #root {
    height: 100%;
    overflow: hidden;
  }
  body {
    @apply bg-background text-foreground font-sans antialiased select-none;
    word-break: keep-all;
    text-rendering: optimizeLegibility;
  }
  ::selection {
    background: var(--primary);
    color: #ffffff;
  }
  button:not(:disabled) {
    transition:
      background-color 280ms cubic-bezier(0.22, 1, 0.36, 1),
      color 260ms cubic-bezier(0.22, 1, 0.36, 1),
      border-color 280ms cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1),
      transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
      opacity 220ms ease;
  }
  button:not(:disabled):active {
    transform: scale(0.965);
    transition-duration: 100ms;
  }
}

/* 테마 전환 시 요소별 transition 속도 차이로 생기는 깜빡임 차단 */
html[data-theme-switching],
html[data-theme-switching] * {
  transition: none !important;
}

.nr-ambient-aura {
  position: fixed;
  top: -18%;
  left: -8%;
  width: 64vw;
  height: 70vh;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(
    ellipse at 28% 30%,
    rgba(255, 114, 38, 0.42) 0%,
    rgba(248, 152, 86, 0.18) 38%,
    rgba(213, 220, 217, 0) 72%
  );
  filter: blur(12px);
}

[data-theme="obsidian"] .nr-ambient-aura {
  background: radial-gradient(
    ellipse at 24% 28%,
    rgba(255, 114, 38, 0.24) 0%,
    rgba(24, 72, 80, 0.16) 44%,
    rgba(10, 15, 18, 0) 74%
  );
}

.nr-obsidian-stage {
  background:
    radial-gradient(circle at 18% 0%, rgba(255, 118, 42, 0.22) 0%, rgba(13, 17, 19, 0) 56%),
    var(--surface-oled);
  box-shadow: 0 26px 56px rgba(11, 14, 16, 0.18);
}

.nr-obsidian-pod {
  background:
    radial-gradient(circle at 12% 8%, rgba(255, 118, 42, 0.24) 0%, rgba(16, 21, 24, 0.96) 54%),
    var(--surface-oled);
  box-shadow: 0 20px 44px rgba(11, 14, 16, 0.22);
}

.nr-whisper {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-foreground);
}

/* Liquid Glass Floating Dock */
.nr-liquid-dock {
  border-radius: 9999px;
  backdrop-filter: blur(26px) saturate(190%);
  -webkit-backdrop-filter: blur(26px) saturate(190%);
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.74) 0%,
    rgba(244, 247, 246, 0.44) 52%,
    rgba(255, 255, 255, 0.62) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.82);
  box-shadow:
    inset 0 1px 0.5px rgba(255, 255, 255, 0.95),
    inset 0 -1px 1px rgba(11, 14, 16, 0.06),
    0 16px 40px rgba(11, 14, 16, 0.15),
    0 2px 8px rgba(11, 14, 16, 0.06);
}

[data-theme="obsidian"] .nr-liquid-dock {
  background: linear-gradient(
    145deg,
    rgba(255, 255, 255, 0.15) 0%,
    rgba(18, 25, 30, 0.62) 52%,
    rgba(255, 255, 255, 0.09) 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow:
    inset 0 1px 0.5px rgba(255, 255, 255, 0.32),
    inset 0 -1px 1px rgba(0, 0, 0, 0.45),
    0 18px 44px rgba(0, 0, 0, 0.55);
}

.nr-liquid-btn {
  border-radius: 9999px;
  border: 1px solid transparent;
  transition:
    background 280ms cubic-bezier(0.22, 1, 0.36, 1),
    background-color 280ms cubic-bezier(0.22, 1, 0.36, 1),
    color 260ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 280ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1),
    transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.nr-liquid-btn:hover {
  background-color: rgba(255, 255, 255, 0.55);
  transform: translateY(-1px);
}
[data-theme="obsidian"] .nr-liquid-btn:hover {
  background-color: rgba(255, 255, 255, 0.12);
}
.nr-liquid-btn:active {
  transform: scale(0.96);
  transition-duration: 100ms;
}

.nr-liquid-btn[data-active="true"] {
  background: rgba(11, 14, 16, 0.90);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.16);
  box-shadow: 0 8px 22px rgba(11, 14, 16, 0.25), inset 0 1px 0.5px rgba(255, 255, 255, 0.28);
}
[data-theme="obsidian"] .nr-liquid-btn[data-active="true"] {
  background: rgba(255, 255, 255, 0.92);
  color: #0a0f12;
  border-color: rgba(255, 255, 255, 0.4);
  box-shadow: 0 8px 24px rgba(255, 255, 255, 0.22);
}

.nr-liquid-btn[data-recording="true"] {
  background: linear-gradient(135deg, #ff6b24 0%, #ff8547 100%);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.32);
  box-shadow: 0 8px 26px rgba(255, 107, 36, 0.46), inset 0 1px 0.5px rgba(255, 255, 255, 0.48);
}

@keyframes nrPopoverIn {
  from { opacity: 0; transform: translateY(6px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.nr-popover-anim {
  animation: nrPopoverIn 240ms cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes nrFloatUpIn {
  from { opacity: 0; transform: translateY(14px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.nr-float-up {
  animation: nrFloatUpIn 300ms cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 3. 테마 & 이중언어(i18n) 인프라 템플릿

### 3.1 무플래시 테마 전환 (`StudioThemeProvider`)
출처: [`web-ui/src/lib/theme.tsx`](../web-ui/src/lib/theme.tsx)

테마를 바꿀 때 버튼·카드·텍스트가 각기 다른 속도로 변하면서 색이 잠깐 어긋나는 현상을 막기 위해 `useLayoutEffect`에서 `data-theme-switching="1"`을 먼저 설정하고, 강제 리플로우(`void root.offsetWidth`) 뒤 다음 `requestAnimationFrame`에서 제거합니다. 데스크톱 호스트(WebView2 / Electron / Tauri)에서는 `dwmBgHex`, `dwmBorderHex`, `dwmTextHex`를 함께 전달해 OS 창 프레임/타이틀바 색상을 맞춥니다.

```tsx
useLayoutEffect(() => {
  const root = document.documentElement
  root.setAttribute("data-theme-switching", "1")
  root.setAttribute("data-theme", theme.id)
  root.classList.toggle("dark", theme.isDark)
  void root.offsetWidth // 동기 리플로우로 즉시 변수 계산 강제
  const frame = requestAnimationFrame(() => {
    root.removeAttribute("data-theme-switching")
  })
  // 선택 사항: 네이티브 창 프레임(DWM) 색상 동기화 브리지 호출
  return () => {
    cancelAnimationFrame(frame)
    root.removeAttribute("data-theme-switching")
  }
}, [theme])
```

### 3.2 경량 한/영 이중언어 (`useI18n`)
출처: [`web-ui/src/lib/i18n.tsx`](../web-ui/src/lib/i18n.tsx)

거대한 i18n JSON 번들 대신 컴포넌트 내부에서 맥락을 바로 읽을 수 있도록 `tx(ko, en)` 헬퍼를 사용합니다. 언어 변경 시 `document.documentElement.lang`과 `localStorage`를 즉시 동기화합니다.

```tsx
const { locale, toggleLocale, tx } = useI18n()
// 사용 예: <span>{tx("오디오 시작", "Start Audio")}</span>
```

---

## 4. 핵심 UX 아키텍처 패턴 6선 (재사용 레시피)

### Pattern A. Toss-Style 점진적 공개 셸 + 하단 Liquid Glass Dock
출처: [`web-ui/src/App.tsx`](../web-ui/src/App.tsx), [`web-ui/src/components/CortexStudio.tsx`](../web-ui/src/components/CortexStudio.tsx)

1. **기본 화면 최소화:** 중앙 히어로 컨테이너(`flex-1 min-h-0 flex flex-col justify-center max-w-[1300px] mx-auto px-6 gap-6`)에는 핵심 헤더(제목 셀렉터 + 상태 스위치)와 핵심 작업 무대(`nr-obsidian-stage`)만 둡니다.
2. **하단 리퀴드 독(`fixed bottom-5 left-1/2 -translate-x-1/2 z-40`):** 가장 빈번한 2개 실행 버튼 + 모든 나머지를 수납하는 `Menu` 팝오버 버튼(총 3개)만 띄웁니다.
3. **도크 간섭 없는 하단 시트(`bottom-[80px]`):**
   - 인스펙터/데크 시트가 열리면 메인 작업 영역 하단 패딩을 `pb-16` → `pb-72`로 넓혀(300ms transition) 중앙 작업대가 가려지지 않게 위로 밀어 올립니다.
   - 플로팅 시트는 `fixed inset-x-0 bottom-[80px] z-30 mx-auto w-[min(960px,calc(100vw-48px))] rounded-[18px] nr-float-up`을 사용해 독 위 `8px–12px` 여백을 남기고 뜹니다.
4. **Menu 팝오버 계층화(`w-80 rounded-[18px] p-3`):**
   - 최상단: 계정/클라우드 상태 카드 (1행)
   - 2단: 테마 / 언어 2열 세그먼트 칩 (`grid-cols-2 gap-1.5`)
   - 3단: 자주 쓰는 도구 2x2 그리드 (`grid-cols-2 gap-1.5`, 오른쪽 끝에는 LIVE/단축키 배지)
   - 4단: 보조 뷰/관리 화면 이동 목록 (`space-y-0.5`, 각 항목 `w-full min-w-0 overflow-hidden`)
   - 최하단: 로그 / 버그 제보 / 버전·OTA 확인 3분할 푸터

### Pattern B. `?` `HelpHint` 호버 툴팁 & `sr-only` 접근성 규칙
출처: [`web-ui/src/components/ui/tooltip.tsx`](../web-ui/src/components/ui/tooltip.tsx), [`web-ui/src/components/ui/command.tsx`](../web-ui/src/components/ui/command.tsx)

소제목 옆이나 설명 문장 대신 `HelpHint`를 배치하여 평소 UI를 극도로 깔끔하게 유지하면서 사용자가 궁금한 항목에만 마우스를 올려 설명을 읽게 합니다.

- **핵심 버그 회피 패턴:** `<Card>` 전체 버튼이나 클릭 가능한 헤더 안에 `?` 트리거를 넣을 때 `<button>`을 쓰면 HTML 중첩 `<button>` 오류와 부모 클릭 오작동이 발생합니다. 반드시 `<span role="button" tabIndex={0}>`에 `onClick`/`onPointerDown` `stopPropagation()`을 걸어야 합니다.
- **Radix Dialog/Sheet 필수 가드:** 모든 `DialogContent`, `SheetContent`, `CommandDialog` 안에는 화면에 안 보이더라도 `<DialogHeader className="sr-only"><DialogTitle>...</DialogTitle><DialogDescription>...</DialogDescription></DialogHeader>`를 반드시 넣어 스크린리더 및 콘솔 경고를 방지합니다.

```tsx
<span
  role="button"
  tabIndex={0}
  data-slot="help-hint"
  onClick={(e) => { e.preventDefault(); e.stopPropagation() }}
  onPointerDown={(e) => e.stopPropagation()}
  className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-muted-foreground/35 bg-muted-foreground/12 font-mono text-[10px] font-semibold leading-none text-muted-foreground hover:border-primary/60 hover:bg-primary/15 hover:text-primary cursor-help select-none align-middle"
>
  ?
</span>
```

### Pattern C. 리스트 넘침 & 말줄임(`...`) 방어 아머
출처: [`web-ui/src/components/ui/scroll-area.tsx`](../web-ui/src/components/ui/scroll-area.tsx), [`web-ui/src/components/ui/select.tsx`](../web-ui/src/components/ui/select.tsx), [`web-ui/src/components/ui/command.tsx`](../web-ui/src/components/ui/command.tsx), [`web-ui/src/components/ui/badge.tsx`](../web-ui/src/components/ui/badge.tsx)

긴 프리셋/파일/사용자 이름이 목록 바깥을 뚫고 나오는 현상을 원천 차단하기 위해 UI 프리미티브 레벨에서 5가지 가드를 고정했습니다.

1. **Radix `ScrollArea` Viewport 함정 해결:** Radix Viewport는 내부에 `display: table` `div`를 자동 생성해 자식의 `truncate`를 무시하게 만듭니다. 뷰포트 클래스에 반드시 `[&>div]:!block [&>div]:w-full [&>div]:min-w-0`을 추가합니다.
2. **목록 행(`div`/`button`) 패턴:**
   - 바깥 행: `w-full min-w-0 overflow-hidden flex items-center justify-between gap-2`
   - 좌측 텍스트 래퍼: `flex items-center gap-2 min-w-0 flex-1`
   - 실제 긴 제목 span: `truncate min-w-0`
   - 우측 고정 아이콘/삭제 버튼/배지: `shrink-0`
3. **`Select`:** `SelectTrigger`에 `min-w-0 overflow-hidden [&>span]:truncate [&>span]:min-w-0`, `SelectContent`에 `max-w-[min(calc(100vw-2rem),26rem)] overflow-x-hidden`, `SelectItem`에 `min-w-0 max-w-full overflow-hidden [&>span:last-child]:block [&>span:last-child]:min-w-0 [&>span:last-child]:truncate`를 넣습니다.
4. **`CommandItem` (`cmdk`):** `w-full min-w-0 max-w-full overflow-hidden` 고정.
5. **`Badge`:** `max-w-full overflow-hidden whitespace-nowrap shrink-0` 적용.

### Pattern D. 우클릭 컨텍스트 메뉴 + D&D + 전역 단축키 체계
출처: [`web-ui/src/components/CortexGrid.tsx`](../web-ui/src/components/CortexGrid.tsx), [`web-ui/src/App.tsx`](../web-ui/src/App.tsx)

- **카드 위 동작 분리:** 카드 클릭(편집 시트 열기), 더블클릭(바이패스/초기화), 드래그 앤 드롭(위치 스왑 및 외부 파일 드롭 장착), 우클릭 `ContextMenu`(장비 교체·복사 `Ctrl+C`·붙여넣기 `Ctrl+V`·MIDI Learn·초기화·삭제)로 기능을 계층화해 카드 위에 작은 버튼을 덕지덕지 붙이지 않습니다.
- **전역 단축키 설계:** `<input>`/`<textarea>`/`isContentEditable` 포커스 여부를 먼저 체크한 뒤 `/`, `Ctrl+K`(빠른 검색), `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y`(Undo/Redo), `Ctrl+C` / `Ctrl+V`(블록 복사·붙여넣기), `Shift+S`(HUD 토글), `Esc`(HUD/오버레이 닫기)를 바인딩합니다.

### Pattern E. SVG 마스크 스포트라이트 온보딩 투어
출처: [`web-ui/src/components/OnboardingTutorialModal.tsx`](../web-ui/src/components/OnboardingTutorialModal.tsx)

모달 박스로 앱을 가리는 대신 실제 UI를 반투명 암막 뒤에 두고 설명할 대상(`[data-tour="..."]`)만 밝게 도려내는 코치마크 패턴입니다.

- **SVG Cutout Mask:** 전체 화면 SVG `<mask>` 안에 흰색 배경 사각형 + 대상 DOM의 `getBoundingClientRect()`에 단계별 여백(`pad`)과 모서리 반경(`rx`)을 더한 **검은 `<rect>`**를 배치해 해당 영역만 완전히 투명하게 뚫습니다.
- **오렌지 포커스 링:** 같은 좌표 위에 `pointer-events-none border-2 border-primary shadow-[0_0_0_4px_rgba(255,107,36,0.20),0_12px_36px_rgba(255,107,36,0.30)]` 프레임을 겹칩니다.
- **충돌 회피 배치(`computeCoachmarkPos`):** `preferredSide` → 반대편 → `bottom/top/right/left` 순으로 6개 후보 좌표를 계산해 뷰포트(`16px` 마진) 내에 완전히 들어가고 `rectsOverlapArea === 0`인 첫 위치를 선택합니다. 창 리사이즈와 `ResizeObserver`로 카드 높이 변화까지 추적합니다.

### Pattern F. 함몰형 다크 OLED 콘솔 & 풀스크린 무대 HUD
출처: [`web-ui/src/components/CortexGrid.tsx`](../web-ui/src/components/CortexGrid.tsx), [`web-ui/src/components/StageHudModal.tsx`](../web-ui/src/components/StageHudModal.tsx)

- **상시 노출 I/O 텔레메트리 바:** 핵심 콘솔 상단에는 가장 중요한 실시간 미터(`-60 ~ 0 dBFS` 로그 스케일 3색 구간: 에메랄드 `< -12 dB`, 앰버 `-12 ~ -3 dB`, 탠저린 `>= -3 dB`/클립), 마우스 휠 미세 조절(±0.5 dB), 숫자 더블클릭 리셋(0.0 dB), 클립 래치 초기화를 한 줄에 모읍니다.
- **Stage Performance HUD (`#07090b`):** 저조도 무대나 전체화면 전념 작업을 위해 `Shift+S`로 즉시 전환되는 고대비(5:7 12-컬럼) HUD를 제공하며, 큰 터치/원거리 버튼(`h-14 w-14 rounded-2xl`)과 대형 튜너·세트리스트 사이드 드로어를 갖춥니다.

---

## 5. 애니메이션 충돌 방지 & 품질 가드레일

1. **중앙 고정 요소의 CSS `transform` 덮어쓰기 함정 (매우 중요):**
   - `fixed bottom-[80px] left-1/2 -translate-x-1/2` 같은 요소에 `nr-float-up`(`@keyframes`가 `transform: translateY(14px) scale(0.985)` → `translateY(0) scale(1)` 적용)을 **같은 DOM 노드**에 걸면, 애니메이션 키프레임의 `transform`이 Tailwind의 `-translate-x-1/2`를 덮어써 시트가 **오른쪽으로 50% 치우쳐 잘리는 현상**이 발생합니다.
   - **해결책:** NeuralRig Studio처럼 **`inset-x-0 mx-auto w-[min(960px,calc(100vw-48px))]`**로 수평 중앙 정렬해 `transform`을 비워두거나, CSS `translate: -50% 0` 속성 또는 바깥 래퍼(위치) / 안쪽 래퍼(애니메이션) 이중 구조를 사용하세요.
2. **전역 버튼 타건감(`scale(0.965)`) 예외 처리:**
   - 모든 `button:not(:disabled):active`에 `scale(0.965)`가 걸리므로, 위치 보정에 `transform`을 쓰는 커스텀 `<button>`(예: 중앙 정렬 토글)에는 `-translate-x-1/2` 대신 `inset-x-0 mx-auto`를 쓰거나 `:active` 스타일을 명시적으로 재정의하세요.
3. **무채색과 발광의 균형:**
   - 비활성 상태의 버튼과 목록은 `rgba(..., 0.11)` 보더로 조용히 두고, `data-active="true"`, `data-recording="true"`, `data-audio="live"` 상태 속성이 켜질 때만 `nr-liquid-btn` 그라데이션과 섀도우가 점등되게 설계하세요.
4. **브라우저 기본 `title` 및 이모지 금지:**
   - OS 기본 노란색/흰색 툴팁(`title=""`)과 OS별 제각각인 이모지는 디자인 밀도를 즉시 깨뜨리므로 금지합니다.

---

## 6. Marketing / Landing Surface 확장 가이드 (`cloud/`)

출처: [`cloud/src/app/globals.css`](../cloud/src/app/globals.css)

동일한 시각 DNA를 제품 마케팅/소개 웹(Persuade 모드)으로 확장할 때는 앱 UI(`web-ui/`)와 다음 3가지만 다르게 변주합니다.

| 항목 | 데스크톱/웹 앱 UI (`web-ui/`) | 마케팅/랜딩 페이지 (`cloud/`) |
|:---|:---|:---|
| 모서리 반경 | `8px` 버튼 · `16px` 카드 · `9999px` 독 | **`2px` 각진 CAD 버튼**(`.nr-solid-btn`) · `2px` 옵시디언 박스 |
| 배경·선 장식 | 좌상단 고정 `.nr-ambient-aura` | 상단 히어로 탠저린 워시 + **45° 챔퍼드 SVG CAD 수평선**(`.nr-cad-horizon`) |
| 스크롤 구조 | `100vh overflow-hidden` 고정 창 | `330vh` 스티키 스크롤 모핑(`.nr-sticky-track`) + `.nr-outro-chamfer` `clip-path` 컷아웃 푸터 |
| 폰트 로드 | 오프라인 `/fonts/*.woff2` 번들 | CDN `Paperlogy` + `SUIT Variable` + `display: clamp(2.75rem, 4.85vw, 4.45rem)` |

---

## 7. 새 프로젝트 커스터마이징 & QA 체크리스트

### 브랜드 컬러 교체(White-Labeling) 방법
1. `[data-theme="mist"]`와 `[data-theme="obsidian"]`에서 `--primary`, `--ring`, `--signal-hot`, `.nr-liquid-btn[data-recording="true"]`, `.nr-ambient-aura`의 RGB(`255, 107, 36`)만 새 브랜드 포인트 색으로 교체합니다.
2. Silver-Mist(`#d5dcd9` / `#f4f6f5`)와 Obsidian(`#0a0f12` / `#11171b`)의 명도 대비 구조와 `#0d1113` OLED 무대는 그대로 유지해도 어떤 기술·크리에이터·금융 SaaS 제품과도 잘 어울립니다.

### 배포 전 UI/UX 검증 체크리스트
- [ ] `Silver-Mist` ↔ `Obsidian Night` 전환 시 `transition` 잔상 없이 1프레임 내 즉시 스왑되는가?
- [ ] 초기 화면에서 핵심 워크스페이스와 하단 Liquid Glass Dock만 보이며 스크롤바가 불필요하게 생기지 않는가?
- [ ] 하단 플로팅 시트가 열렸을 때 도크와 최소 8px 이상 떨어져 있고 좌우 중앙 정렬이 깨지지 않는가?
- [ ] 긴 한국어/영문 문자열(40자 이상)을 목록·`Select`·`ScrollArea`·`Menu`에 넣었을 때 레이아웃 탈출 없이 `...`으로 잘리는가?
- [ ] 모든 소제목/설명 `?` 아이콘이 호버 시 OLED 툴팁으로 열리고, 클릭해도 부모 카드 이벤트가 오발동하지 않는가?
- [ ] `Dialog` / `Sheet`에 `DialogTitle`과 `DialogDescription`이 존재하며 `Esc` 키로 닫히는가?
- [ ] `prefers-reduced-motion: reduce` 활성화 시 불필요한 움직임이 즉시 꺼지는가?
