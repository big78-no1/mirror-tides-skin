window.__ModuleLoader__.load({
  id: '@local/mirror-tides-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SOURCE = 'mirror-tides-skin';
    const BODY_ATTR = 'data-dsh-mirror-tides';
    const DUSK_URL = new URL('skin-assets/mirror-tides/dusk-v4.webp', document.baseURI).href;
    const TIDE_URL = new URL('skin-assets/mirror-tides/tide-v4.webp', document.baseURI).href;

    // Two temperaments sharing one set of DSH design tokens.
    // Each tuple is [light mode (tide, cool), dark mode (dusk, warm)].
    const TOKENS = {
      '--dsw-alias-bg-base': ['#e1f1ff', '#231b1b'],
      '--dsw-alias-bg-layer-1': ['#f0f8ff', '#30241f'],
      '--dsw-alias-bg-layer-2': ['#d6eaff', '#3e2e26'],
      '--dsw-alias-bg-layer-3': ['#c4e0fd', '#4b3930'],
      '--dsw-alias-bg-overlay': ['#f3faff', '#382a24'],
      '--dsw-alias-border-l1': ['rgba(24, 88, 152, 0.16)', 'rgba(255, 190, 150, 0.12)'],
      '--dsw-alias-border-l2': ['rgba(24, 88, 152, 0.30)', 'rgba(255, 190, 150, 0.26)'],
      '--dsw-alias-brand-primary': ['#1a70c4', '#ffb07e'],
      '--dsw-alias-brand-text': ['#10395c', '#fff1e3'],
      '--dsw-alias-label-primary': ['#12324f', '#fff3e8'],
      '--dsw-alias-label-secondary': ['#355d82', '#edd6c7'],
      '--dsw-alias-label-tertiary': ['#3f6489', '#d9beae'],
      '--dsw-alias-label-caption': ['#45698e', '#c7aa99'],
      '--dsw-alias-label-primary-bluish': ['#1869b5', '#ffc79f'],
      '--dsw-alias-label-primary-dimmed': ['#2b5479', '#f1d7c4'],
      '--dsw-alias-label-deep-diving': ['#1765a8', '#ffb284'],
      '--dsw-alias-label-deep-diving-shimmer': [
        'color-mix(in srgb, #4c9de0 32%, #dcefff)',
        'color-mix(in srgb, #ffb078 38%, #30241f)',
      ],
      '--dsw-alias-state-error-primary': ['#b13d4e', '#e99384'],
      '--dsw-alias-state-idle-primary': ['#7590b5', '#b3a196'],
      '--dsw-alias-state-success-primary': ['#237c7c', '#9ac9a9'],
      '--dsw-alias-state-warn-primary': ['#94611a', '#f4c58e'],
      '--dsw-alias-state-business-primary': ['#1a70c4', '#ffb07e'],
      '--dsw-alias-state-business-tertiary': ['#c5e3ff', '#5a3c2d'],
      '--dsw-alias-link': ['#0e63b4', '#ffc09a'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#1a70c4', '#ffb07e'],
      '--dsw-alias-appearance-selected-fill': ['#bfe0ff', '#573d30'],
      '--dsw-alias-appearance-selected-border': ['#1a70c4', '#f6aa7f'],
      '--dsw-alias-bg-module-platform': ['#cfe7ff', '#372a24'],
      '--dsw-alias-interactive-bg-hover': ['rgba(24, 104, 190, 0.09)', 'rgba(250, 168, 112, 0.10)'],
      '--dsw-alias-interactive-bg-active': ['rgba(24, 104, 190, 0.16)', 'rgba(250, 168, 112, 0.17)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#c4e1fd', '#4a372e'],
      '--dsw-alias-button-info-fill': ['#1a72c7', '#a55d38'],
      '--dsw-alias-button-info-hover': ['#145ca8', '#b96b42'],
      '--dsw-alias-button-ghost-active-fill': ['#bfe0ff', '#573d30'],
      '--dsw-alias-button-ghost-active-hover': ['#acd6ff', '#664838'],
      '--dsw-alias-button-ghost-active-border': ['#1a70c4', '#f6aa7f'],
      '--dsw-alias-button-elevated-fill': ['#eff9ff', '#403027'],
      '--dsw-alias-button-floating-fill': ['#ecf7ff', '#43322a'],
      '--dsw-alias-button-floating-hover': ['#d3eaff', '#523d32'],
      '--dsw-alias-button-primary-hover': ['#145ca8', '#ffc497'],
      '--dsw-alias-button-primary-dimmed': ['#b3d6f5', '#6d4f40'],
      '--dsw-alias-menu-icon': ['#2f5e8c', '#e9cdbb'],
      '--dsw-alias-card-fill': ['#eef7ff', '#34271f'],
      '--dsw-alias-card-fill-hover': ['#dcefff', '#403027'],
      '--dsw-alias-markdown-placeholder': ['#e1f1ff', '#362820'],
      '--dsw-alias-markdown-code-block': ['#eff9ff', '#221815'],
      '--dsw-alias-markdown-code-block-banner': ['#cfe8ff', '#2f221c'],
      '--dsw-alias-markdown-inline-code': ['#c9e5ff', '#39291f'],
      '--dsw-alias-markdown-citation': ['#d6ebff', '#3e2d24'],
      '--dsw-alias-markdown-tag': ['#c7e4ff', '#47342a'],
      '--dsw-alias-scrollbar-bg-l1': ['#b8d8f7', '#574437'],
      '--dsw-alias-scrollbar-bg-l2': ['#a9cff2', '#4a392f'],
      '--dsw-alias-scrollbar-hover-l1': ['#8bbcdf', '#6f5948'],
      '--dsw-alias-scrollbar-hover-l2': ['#7aafd5', '#624e3f'],
      '--dsw-alias-toast-bg': ['#163c63', '#453026'],
      '--dsw-alias-toast-label': ['#f2faff', '#fff3e8'],
      '--dsw-alias-toast-action': ['#9bdcff', '#ffc28f'],
      '--dsw-alias-tooltip-bg': ['#163a60', '#423026'],
      '--dsw-alias-tooltip-label': ['#f2faff', '#fff4ea'],
      '--dsw-alias-chart-messages': ['#1a70c4', '#ffb07e'],
      '--dsw-alias-chart-tools': ['#6b70c8', '#ddb57a'],
      '--dsw-alias-chart-system': ['#7595b5', '#bba997'],
      '--dsw-alias-trajectory-accent': ['#1a70c4', '#ffb07e'],
      '--dsw-specific-bubble': ['#a3d3ff', '#8a5338'],
      '--dsw-specific-bubble-highlight': ['#7fbdfb', '#9c6243'],
      '--dsw-specific-input-major': ['#eff9ff', '#32241e'],
      '--dsw-specific-selector': ['#cbe6ff', '#423026'],
      '--dsw-specific-sidebar-fill': ['#cfe6ff', '#2b211f'],
      '--dsw-specific-sidebar-nav-item-active': ['#b4d9ff', '#51382c'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#1a70c4', '#f6a878'],
      '--dsw-specific-tip': ['#d3eaff', '#403026'],
      '--dsw-specific-menu': ['rgba(244, 250, 255, 0.96)', 'rgba(47, 34, 28, 0.95)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(213, 235, 255, 0.96)', 'rgba(47, 34, 28, 0.97)'],
    };

    const tokenOverrides = {};
    for (const [name, pair] of Object.entries(TOKENS)) {
      tokenOverrides[name] = { light: pair[0], dark: pair[1] };
    }

    const CSS = `
/* ====================================================================
   镜海双生 · Mirror Tides
   Light  → the cool tide half (blue-haired mermaid) glows.
   Dark   → the dusk half (orange-haired girl) radiates warmth.
   ==================================================================== */
body[${BODY_ATTR}] {
  --mirror-wallpaper: url("${TIDE_URL}");
  --mirror-base: #dceeff;
  --mirror-header-fade: rgba(226, 244, 255, 0.90);
  --mirror-side-veil: rgba(228, 246, 255, 0.68);
  --mirror-side-veil-mid: rgba(228, 246, 255, 0.36);
  --mirror-column-wash: linear-gradient(180deg, rgba(222, 243, 255, 0.14) 0%, rgba(222, 243, 255, 0.06) 42%, rgba(191, 228, 255, 0.20) 100%);
  --mirror-footer-fade: rgba(196, 231, 255, 0.32);
  --mirror-card-bg: linear-gradient(145deg, rgba(244, 251, 255, 0.94), rgba(187, 224, 255, 0.91));
  --mirror-card-border: rgba(28, 108, 184, 0.42);
  --mirror-card-border-focus: rgba(20, 92, 170, 0.82);
  --mirror-card-shadow: 0 18px 44px rgba(24, 83, 145, 0.22), 0 2px 8px rgba(24, 83, 145, 0.10), inset 0 1px rgba(255, 255, 255, 0.84);
  --mirror-focus-ring: rgba(38, 120, 199, 0.22);
  --mirror-bubble-bg: linear-gradient(135deg, #b9deff, #84c2ff);
  --mirror-bubble-border: rgba(31, 104, 178, 0.38);
  --mirror-bubble-shadow: 0 8px 20px rgba(34, 96, 153, 0.18), inset 0 1px rgba(255, 255, 255, 0.72);
  --mirror-bubble-text: #0e3150;
  --mirror-seat-fade: rgba(199, 230, 255, 0.36);
  --mirror-sidebar-glow-1: rgba(104, 193, 255, 0.36);
  --mirror-sidebar-glow-2: rgba(112, 132, 232, 0.20);
  --mirror-sidebar-spark: rgba(255, 255, 255, 0.88);
  --mirror-sidebar-edge: rgba(36, 106, 176, 0.24);
}

body[${BODY_ATTR}][data-ds-dark-theme] {
  --mirror-wallpaper: url("${DUSK_URL}");
  --mirror-base: #231b1b;
  --mirror-header-fade: rgba(34, 26, 24, 0.88);
  --mirror-side-veil: rgba(34, 26, 24, 0.58);
  --mirror-side-veil-mid: rgba(34, 26, 24, 0.30);
  --mirror-column-wash: linear-gradient(180deg, rgba(30, 22, 21, 0.16) 0%, rgba(30, 22, 21, 0.09) 46%, rgba(28, 20, 19, 0.16) 100%);
  --mirror-footer-fade: rgba(30, 22, 21, 0.26);
  --mirror-card-bg: linear-gradient(145deg, rgba(98, 64, 45, 0.86), rgba(51, 34, 29, 0.90));
  --mirror-card-border: rgba(255, 183, 138, 0.42);
  --mirror-card-border-focus: rgba(255, 194, 148, 0.78);
  --mirror-card-shadow: 0 16px 42px rgba(12, 7, 5, 0.34), 0 2px 8px rgba(12, 7, 5, 0.16), inset 0 1px rgba(255, 230, 205, 0.12);
  --mirror-focus-ring: rgba(246, 166, 118, 0.24);
  --mirror-bubble-bg: linear-gradient(135deg, rgba(148, 78, 46, 0.88), rgba(88, 48, 36, 0.92));
  --mirror-bubble-border: rgba(255, 190, 150, 0.38);
  --mirror-bubble-shadow: 0 8px 20px rgba(12, 7, 5, 0.26), inset 0 1px rgba(255, 230, 210, 0.15);
  --mirror-bubble-text: #fff5ea;
  --mirror-seat-fade: rgba(30, 22, 20, 0.26);
  --mirror-sidebar-glow-1: rgba(241, 150, 103, 0.08);
  --mirror-sidebar-glow-2: rgba(236, 158, 112, 0.06);
  --mirror-sidebar-spark: rgba(255, 224, 200, 0.52);
  --mirror-sidebar-edge: rgba(255, 185, 150, 0.18);
}

/* Conversation column: full-bleed artwork. The upper-left wash is a soft
   readability veil under transcript text; the top and bottom washes melt the
   header/composer into the image instead of cutting it with hard bars. */
body[${BODY_ATTR}] [class*='centerCol']:not(:has(> [data-global-panel])) {
  background-color: var(--mirror-base);
  background-image:
    linear-gradient(180deg, var(--mirror-header-fade) 0px, transparent 144px),
    linear-gradient(90deg, var(--mirror-side-veil) 0%, var(--mirror-side-veil-mid) 34%, transparent 62%),
    var(--mirror-column-wash),
    linear-gradient(0deg, var(--mirror-footer-fade) 0px, transparent 198px),
    var(--mirror-wallpaper);
  background-repeat: no-repeat;
  background-size: auto, auto, auto, auto, cover;
  background-position: center, center, center, center, center 43%;
}

/* Let the column's painting show through the conversation root; panels,
   settings, dialogs and every non-chat column keep their opaque palette. */
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='hero'],
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='active'],
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='settling'] {
  background-color: transparent !important;
}

/* Sidebar: clear sea-blue in light mode; in dark mode it becomes a faint,
   frosted echo of the wallpaper so the left rail melts into the dusk/tide
   backdrop instead of sitting on it as an opaque chocolate slab. */
body[${BODY_ATTR}] [class*='sidebarCol'] {
  background-color: var(--dsw-specific-sidebar-fill);
  background-image:
    radial-gradient(110% 32% at 100% 0%, var(--mirror-sidebar-glow-1) 0%, transparent 74%),
    radial-gradient(90% 32% at 0% 100%, var(--mirror-sidebar-glow-2) 0%, transparent 76%),
    radial-gradient(circle at 87% 9%, var(--mirror-sidebar-spark) 0 1.2px, transparent 2.2px),
    radial-gradient(circle at 94% 12%, var(--mirror-sidebar-spark) 0 0.9px, transparent 1.7px);
  background-repeat: no-repeat;
  border-right-color: var(--mirror-sidebar-edge);
}

body[${BODY_ATTR}][data-ds-dark-theme] [class*='sidebarCol'] {
  background-color: #4e3830;
  background-image:
    linear-gradient(180deg, #4f3a32 0%, #4e3830 48%, #4d382f 100%),
    radial-gradient(110% 32% at 100% 0%, var(--mirror-sidebar-glow-1) 0%, transparent 74%),
    radial-gradient(90% 32% at 0% 100%, var(--mirror-sidebar-glow-2) 0%, transparent 76%),
    radial-gradient(circle at 87% 9%, var(--mirror-sidebar-spark) 0 1.2px, transparent 2.2px),
    radial-gradient(circle at 94% 12%, var(--mirror-sidebar-spark) 0 0.9px, transparent 1.7px);
  background-repeat: no-repeat;
}

/* The shell paints its own opaque quiet-bars layer above the column. Let the
   frosted column show through it in dark mode (light mode stays sea-glass). */
body[${BODY_ATTR}][data-ds-dark-theme] [class*='sidebarCol'] [class*='quietBars'] {
  background-color: transparent !important;
}

/* Composer: a piece of coloured sea-glass that sharpens when focused. */
body[${BODY_ATTR}] [data-composer-card] {
  background: var(--mirror-card-bg) !important;
  border: 1px solid var(--mirror-card-border) !important;
  box-shadow: var(--mirror-card-shadow) !important;
  -webkit-backdrop-filter: blur(18px) saturate(1.06);
  backdrop-filter: blur(18px) saturate(1.06);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

body[${BODY_ATTR}] [data-composer-card]:focus-within {
  border-color: var(--mirror-card-border-focus) !important;
  box-shadow: 0 0 0 3px var(--mirror-focus-ring), var(--mirror-card-shadow) !important;
}

/* The host normally fades the transcript into an opaque base band at the
   composer seat. Keep only a short translucent breath so the artwork carries
   on beneath the composer and the status strip, edge to edge. */
body[${BODY_ATTR}] [data-conversation-region='composer'] {
  background: linear-gradient(180deg, transparent 0px, var(--mirror-seat-fade) 36px, transparent 100%) !important;
  -webkit-backdrop-filter: blur(3px) saturate(1.04);
  backdrop-filter: blur(3px) saturate(1.04);
}

/* User bubbles: apricot-coral dusk glass in dark mode; pale tide-glass blue
   in light mode. The tucked lower corner stays on the speaker's side. */
body[${BODY_ATTR}] [data-message-bubble] {
  background: var(--mirror-bubble-bg) !important;
  color: var(--mirror-bubble-text) !important;
  border: 1px solid var(--mirror-bubble-border) !important;
  border-radius: 20px 20px 7px 20px !important;
  box-shadow: var(--mirror-bubble-shadow) !important;
  -webkit-backdrop-filter: blur(10px) saturate(1.08);
  backdrop-filter: blur(10px) saturate(1.08);
}

@media (max-width: 1040px) {
  body[${BODY_ATTR}] [class*='centerCol']:not(:has(> [data-global-panel])) {
    background-position: center, center, center, center, 46% center;
  }
}

@media (prefers-reduced-motion: reduce) {
  body[${BODY_ATTR}] [data-composer-card] {
    transition: none;
  }
}
`;

    /**
     * Presentation-only skin:
     *  - an effect-owned token layer supplies both palettes;
     *  - this tiny occupant owns the scoped stylesheet and body marker, so
     *    removing the bundle leaves no styling or attributes behind.
     */
    function MirrorTidesSkin() {
      React.useEffect(() => {
        const body = document.body;
        const hadAttribute = body.hasAttribute(BODY_ATTR);
        const previousValue = body.getAttribute(BODY_ATTR);
        body.setAttribute(BODY_ATTR, '');
        return () => {
          if (hadAttribute) body.setAttribute(BODY_ATTR, previousValue === null ? '' : previousValue);
          else body.removeAttribute(BODY_ATTR);
        };
      }, []);

      return h('style', { 'data-mirror-tides-style': '' }, CSS);
    }

    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        ctx.effect(() => ctx.theme.overrideTokens(SOURCE, tokenOverrides), 'mirror-tides: dual-world palette');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: SOURCE,
          order: 90,
        }, MirrorTidesSkin));
      },
    };
  },
});
