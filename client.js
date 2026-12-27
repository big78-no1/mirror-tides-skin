window.__ModuleLoader__.load({
  id: '@local/mirror-tides-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SOURCE = 'mirror-tides-skin';
    const BODY_ATTR = 'data-dsh-mirror-tides';
    const DUSK_URL = new URL('skin-assets/mirror-tides/dusk-v6.webp', document.baseURI).href;
    const TIDE_URL = new URL('skin-assets/mirror-tides/tide-v4.webp', document.baseURI).href;

    // Two temperaments sharing one set of DSH design tokens.
    // Each tuple is [light mode (cool tide blue), dark mode (twilight mauve)].
    const TOKENS = {
      '--dsw-alias-bg-base': ['#e1f1ff', '#211a29'],
      '--dsw-alias-bg-layer-1': ['#f0f8ff', '#2e2435'],
      '--dsw-alias-bg-layer-2': ['#d6eaff', '#3c2d40'],
      '--dsw-alias-bg-layer-3': ['#c4e0fd', '#4b3648'],
      '--dsw-alias-bg-overlay': ['#f3faff', '#382b3d'],
      '--dsw-alias-border-l1': ['rgba(24, 88, 152, 0.16)', 'rgba(250, 198, 216, 0.14)'],
      '--dsw-alias-border-l2': ['rgba(24, 88, 152, 0.30)', 'rgba(250, 198, 216, 0.28)'],
      '--dsw-alias-brand-primary': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-brand-text': ['#10395c', '#fff0ec'],
      '--dsw-alias-label-primary': ['#12324f', '#fff0ec'],
      '--dsw-alias-label-secondary': ['#355d82', '#f0d6dd'],
      '--dsw-alias-label-tertiary': ['#3f6489', '#d9bfcb'],
      '--dsw-alias-label-caption': ['#45698e', '#ccb3c2'],
      '--dsw-alias-label-primary-bluish': ['#1869b5', '#ffc1c5'],
      '--dsw-alias-label-primary-dimmed': ['#2b5479', '#f1d6de'],
      '--dsw-alias-label-deep-diving': ['#1765a8', '#ffb3c0'],
      '--dsw-alias-label-deep-diving-shimmer': [
        'color-mix(in srgb, #4c9de0 32%, #dcefff)',
        'color-mix(in srgb, #ffb3c8 38%, #33283a)',
      ],
      '--dsw-alias-state-error-primary': ['#b13d4e', '#f39b9e'],
      '--dsw-alias-state-idle-primary': ['#7590b5', '#c0aab8'],
      '--dsw-alias-state-success-primary': ['#237c7c', '#9dd3b5'],
      '--dsw-alias-state-warn-primary': ['#94611a', '#f4cfa0'],
      '--dsw-alias-state-business-primary': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-state-business-tertiary': ['#c5e3ff', '#5b3e51'],
      '--dsw-alias-link': ['#0e63b4', '#ffbec6'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-appearance-selected-fill': ['#bfe0ff', '#5f3f51'],
      '--dsw-alias-appearance-selected-border': ['#1a70c4', '#f5b6bd'],
      '--dsw-alias-bg-module-platform': ['#cfe7ff', '#3c2b3c'],
      '--dsw-alias-interactive-bg-hover': ['rgba(24, 104, 190, 0.09)', 'rgba(255, 179, 190, 0.10)'],
      '--dsw-alias-interactive-bg-active': ['rgba(24, 104, 190, 0.16)', 'rgba(255, 179, 190, 0.18)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#c4e1fd', '#4d3948'],
      '--dsw-alias-button-info-fill': ['#1a72c7', '#9c5570'],
      '--dsw-alias-button-info-hover': ['#145ca8', '#8d4c66'],
      '--dsw-alias-button-ghost-active-fill': ['#bfe0ff', '#583c4c'],
      '--dsw-alias-button-ghost-active-hover': ['#acd6ff', '#674755'],
      '--dsw-alias-button-ghost-active-border': ['#1a70c4', '#f5b6bd'],
      '--dsw-alias-button-elevated-fill': ['#eff9ff', '#413042'],
      '--dsw-alias-button-floating-fill': ['#ecf7ff', '#433044'],
      '--dsw-alias-button-floating-hover': ['#d3eaff', '#553b4e'],
      '--dsw-alias-button-primary-hover': ['#145ca8', '#ffd2cb'],
      '--dsw-alias-button-primary-dimmed': ['#b3d6f5', '#775166'],
      '--dsw-alias-menu-icon': ['#2f5e8c', '#efd1da'],
      '--dsw-alias-card-fill': ['#eef7ff', '#312535'],
      '--dsw-alias-card-fill-hover': ['#dcefff', '#3f2c3c'],
      '--dsw-alias-markdown-placeholder': ['#e1f1ff', '#322536'],
      '--dsw-alias-markdown-code-block': ['#eff9ff', '#1c1524'],
      '--dsw-alias-markdown-code-block-banner': ['#cfe8ff', '#2b1e2a'],
      '--dsw-alias-markdown-inline-code': ['#c9e5ff', '#332333'],
      '--dsw-alias-markdown-citation': ['#d6ebff', '#392936'],
      '--dsw-alias-markdown-tag': ['#c7e4ff', '#48303f'],
      '--dsw-alias-scrollbar-bg-l1': ['#b8d8f7', '#573f4f'],
      '--dsw-alias-scrollbar-bg-l2': ['#a9cff2', '#493343'],
      '--dsw-alias-scrollbar-hover-l1': ['#8bbcdf', '#77576a'],
      '--dsw-alias-scrollbar-hover-l2': ['#7aafd5', '#684a5e'],
      '--dsw-alias-toast-bg': ['#163c63', '#402b3b'],
      '--dsw-alias-toast-label': ['#f2faff', '#fff0ec'],
      '--dsw-alias-toast-action': ['#9bdcff', '#ffc5c9'],
      '--dsw-alias-tooltip-bg': ['#163a60', '#392938'],
      '--dsw-alias-tooltip-label': ['#f2faff', '#fff3ef'],
      '--dsw-alias-chart-messages': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-chart-tools': ['#6b70c8', '#ddc095'],
      '--dsw-alias-chart-system': ['#7595b5', '#c4a9b6'],
      '--dsw-alias-trajectory-accent': ['#1a70c4', '#ffb3ac'],
      '--dsw-specific-bubble': ['#a3d3ff', '#9b5677'],
      '--dsw-specific-bubble-highlight': ['#7fbdfb', '#b46d90'],
      '--dsw-specific-input-major': ['#eff9ff', '#322233'],
      '--dsw-specific-selector': ['#cbe6ff', '#432c3d'],
      '--dsw-specific-sidebar-fill': ['#cfe6ff', '#5a3e4e'],
      '--dsw-specific-sidebar-nav-item-active': ['#b4d9ff', '#6a4a5d'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#1a70c4', '#ffb8c0'],
      '--dsw-specific-tip': ['#d3eaff', '#392f51'],
      '--dsw-specific-menu': ['rgba(244, 250, 255, 0.96)', 'rgba(45, 39, 67, 0.95)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(213, 235, 255, 0.96)', 'rgba(49, 35, 49, 0.97)'],
    };

    const tokenOverrides = {};
    for (const [name, pair] of Object.entries(TOKENS)) {
      tokenOverrides[name] = { light: pair[0], dark: pair[1] };
    }

    const CSS = `
/* ====================================================================
   镜海双生 · Mirror Tides
   Light  → the cool tide half (blue-haired mermaid) glows.
   Dark   → the pastel dusk half glows and the interface turns twilight mauve.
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
  --mirror-content-veil: linear-gradient(0deg, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0));
}

body[${BODY_ATTR}][data-ds-dark-theme] {
  --mirror-wallpaper: url("${DUSK_URL}");
  --mirror-base: #211a29;
  --mirror-header-fade: rgba(45, 23, 38, 0.80);
  --mirror-side-veil: rgba(38, 21, 33, 0.44);
  --mirror-side-veil-mid: rgba(38, 21, 33, 0.22);
  --mirror-column-wash: linear-gradient(180deg, rgba(42, 22, 35, 0.10) 0%, rgba(42, 22, 35, 0.05) 46%, rgba(30, 20, 38, 0.16) 100%);
  --mirror-footer-fade: rgba(34, 21, 36, 0.28);
  --mirror-card-bg: linear-gradient(145deg, rgba(130, 74, 98, 0.91), rgba(74, 42, 66, 0.94));
  --mirror-card-border: rgba(255, 198, 208, 0.48);
  --mirror-card-border-focus: rgba(255, 221, 211, 0.84);
  --mirror-card-shadow: 0 16px 42px rgba(18, 7, 16, 0.38), 0 2px 8px rgba(18, 7, 16, 0.18), inset 0 1px rgba(255, 229, 234, 0.16);
  --mirror-focus-ring: rgba(244, 155, 178, 0.26);
  --mirror-bubble-bg: linear-gradient(135deg, rgba(165, 92, 121, 0.90), rgba(98, 54, 86, 0.93));
  --mirror-bubble-border: rgba(255, 199, 218, 0.42);
  --mirror-bubble-shadow: 0 8px 20px rgba(22, 8, 19, 0.30), inset 0 1px rgba(255, 231, 238, 0.18);
  --mirror-bubble-text: #fff2ee;
  --mirror-seat-fade: rgba(35, 20, 34, 0.28);
  --mirror-sidebar-glow-1: rgba(255, 190, 205, 0.085);
  --mirror-sidebar-glow-2: rgba(230, 150, 170, 0.075);
  --mirror-sidebar-spark: rgba(255, 231, 241, 0.55);
  --mirror-sidebar-edge: rgba(248, 198, 213, 0.18);
}

/* While a conversation is open, the luminous pastel sky needs a quiet
   twilight scrim behind the transcript so cream text stays comfortable.
   The empty/new-session hero skips this veil and shows the full wallpaper. */
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol']:has([data-phase='active']),
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol']:has([data-phase='settling']) {
  --mirror-content-veil: linear-gradient(180deg, rgba(45, 22, 35, 0.48) 0%, rgba(45, 22, 35, 0.46) 52%, rgba(36, 22, 38, 0.34) 100%);
}

body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol'] [data-phase='active'],
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol'] [data-phase='settling'] {
  text-shadow: 0 1px 2px rgba(26, 8, 20, 0.86), 0 0 10px rgba(26, 8, 20, 0.48);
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
    var(--mirror-content-veil),
    var(--mirror-wallpaper);
  background-repeat: no-repeat;
  background-size: auto, auto, auto, auto, auto, cover;
  background-position: center, center, center, center, center, center 43%;
}

/* Let the column's painting show through the conversation root; panels,
   settings, dialogs and every non-chat column keep their opaque palette. */
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='hero'],
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='active'],
body[${BODY_ATTR}] [class*='centerCol'] [data-phase='settling'] {
  background-color: transparent !important;
}

/* Sidebar: clear sea-blue in light mode. In dark mode it takes one uniform
   dusty rose-mauve sampled from the new artwork's blush sky and flowers
   (#c9acb4 family), deepened just enough to keep the cream labels crisp. */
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
  background-color: #5a3e4e;
  background-image:
    linear-gradient(180deg, #5d4051 0%, #5a3e4e 48%, #543a48 100%),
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

/* User bubbles: berry-plum twilight glass in dark mode; pale tide-glass blue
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
    background-position: center, center, center, center, center, 46% center;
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
