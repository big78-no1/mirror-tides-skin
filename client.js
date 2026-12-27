window.__ModuleLoader__.load({
  id: '@local/mirror-tides-skin',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const SOURCE = 'mirror-tides-skin';
    const BODY_ATTR = 'data-dsh-mirror-tides';
    const DUSK_URL = new URL('skin-assets/mirror-tides/dusk-v5.webp', document.baseURI).href;
    const TIDE_URL = new URL('skin-assets/mirror-tides/tide-v4.webp', document.baseURI).href;

    // Two temperaments sharing one set of DSH design tokens.
    // Each tuple is [light mode (cool tide blue), dark mode (twilight mauve)].
    const TOKENS = {
      '--dsw-alias-bg-base': ['#e1f1ff', '#1b1a2e'],
      '--dsw-alias-bg-layer-1': ['#f0f8ff', '#28243d'],
      '--dsw-alias-bg-layer-2': ['#d6eaff', '#342e4b'],
      '--dsw-alias-bg-layer-3': ['#c4e0fd', '#423a5b'],
      '--dsw-alias-bg-overlay': ['#f3faff', '#2f2a45'],
      '--dsw-alias-border-l1': ['rgba(24, 88, 152, 0.16)', 'rgba(244, 200, 220, 0.14)'],
      '--dsw-alias-border-l2': ['rgba(24, 88, 152, 0.30)', 'rgba(244, 200, 220, 0.28)'],
      '--dsw-alias-brand-primary': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-brand-text': ['#10395c', '#fff0ec'],
      '--dsw-alias-label-primary': ['#12324f', '#fff0ec'],
      '--dsw-alias-label-secondary': ['#355d82', '#e6cfdb'],
      '--dsw-alias-label-tertiary': ['#3f6489', '#ceb8d4'],
      '--dsw-alias-label-caption': ['#45698e', '#c0adce'],
      '--dsw-alias-label-primary-bluish': ['#1869b5', '#ffc1c5'],
      '--dsw-alias-label-primary-dimmed': ['#2b5479', '#f0d6e2'],
      '--dsw-alias-label-deep-diving': ['#1765a8', '#ffb3c0'],
      '--dsw-alias-label-deep-diving-shimmer': [
        'color-mix(in srgb, #4c9de0 32%, #dcefff)',
        'color-mix(in srgb, #ffb3c8 38%, #2f2945)',
      ],
      '--dsw-alias-state-error-primary': ['#b13d4e', '#f39b9e'],
      '--dsw-alias-state-idle-primary': ['#7590b5', '#b4a4c7'],
      '--dsw-alias-state-success-primary': ['#237c7c', '#9dd3b5'],
      '--dsw-alias-state-warn-primary': ['#94611a', '#f4cfa0'],
      '--dsw-alias-state-business-primary': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-state-business-tertiary': ['#c5e3ff', '#503e5a'],
      '--dsw-alias-link': ['#0e63b4', '#ffbec6'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-appearance-selected-fill': ['#bfe0ff', '#51405e'],
      '--dsw-alias-appearance-selected-border': ['#1a70c4', '#f5b6bd'],
      '--dsw-alias-bg-module-platform': ['#cfe7ff', '#332c49'],
      '--dsw-alias-interactive-bg-hover': ['rgba(24, 104, 190, 0.09)', 'rgba(255, 179, 190, 0.10)'],
      '--dsw-alias-interactive-bg-active': ['rgba(24, 104, 190, 0.16)', 'rgba(255, 179, 190, 0.18)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#c4e1fd', '#443a59'],
      '--dsw-alias-button-info-fill': ['#1a72c7', '#9c5570'],
      '--dsw-alias-button-info-hover': ['#145ca8', '#8d4c66'],
      '--dsw-alias-button-ghost-active-fill': ['#bfe0ff', '#4b3c5c'],
      '--dsw-alias-button-ghost-active-hover': ['#acd6ff', '#594869'],
      '--dsw-alias-button-ghost-active-border': ['#1a70c4', '#f5b6bd'],
      '--dsw-alias-button-elevated-fill': ['#eff9ff', '#3a3354'],
      '--dsw-alias-button-floating-fill': ['#ecf7ff', '#3b3355'],
      '--dsw-alias-button-floating-hover': ['#d3eaff', '#4a4064'],
      '--dsw-alias-button-primary-hover': ['#145ca8', '#ffd2cb'],
      '--dsw-alias-button-primary-dimmed': ['#b3d6f5', '#6d5877'],
      '--dsw-alias-menu-icon': ['#2f5e8c', '#e9cfdb'],
      '--dsw-alias-card-fill': ['#eef7ff', '#2a2540'],
      '--dsw-alias-card-fill-hover': ['#dcefff', '#38314e'],
      '--dsw-alias-markdown-placeholder': ['#e1f1ff', '#2b2640'],
      '--dsw-alias-markdown-code-block': ['#eff9ff', '#17172b'],
      '--dsw-alias-markdown-code-block-banner': ['#cfe8ff', '#24223a'],
      '--dsw-alias-markdown-inline-code': ['#c9e5ff', '#2d2946'],
      '--dsw-alias-markdown-citation': ['#d6ebff', '#332e4c'],
      '--dsw-alias-markdown-tag': ['#c7e4ff', '#3d3558'],
      '--dsw-alias-scrollbar-bg-l1': ['#b8d8f7', '#514866'],
      '--dsw-alias-scrollbar-bg-l2': ['#a9cff2', '#423a57'],
      '--dsw-alias-scrollbar-hover-l1': ['#8bbcdf', '#6f5f85'],
      '--dsw-alias-scrollbar-hover-l2': ['#7aafd5', '#5e5075'],
      '--dsw-alias-toast-bg': ['#163c63', '#362c4a'],
      '--dsw-alias-toast-label': ['#f2faff', '#fff0ec'],
      '--dsw-alias-toast-action': ['#9bdcff', '#ffc5c9'],
      '--dsw-alias-tooltip-bg': ['#163a60', '#2f2a47'],
      '--dsw-alias-tooltip-label': ['#f2faff', '#fff3ef'],
      '--dsw-alias-chart-messages': ['#1a70c4', '#ffb3ac'],
      '--dsw-alias-chart-tools': ['#6b70c8', '#ddc095'],
      '--dsw-alias-chart-system': ['#7595b5', '#b6a7c8'],
      '--dsw-alias-trajectory-accent': ['#1a70c4', '#ffb3ac'],
      '--dsw-specific-bubble': ['#a3d3ff', '#955a7a'],
      '--dsw-specific-bubble-highlight': ['#7fbdfb', '#ad6d8e'],
      '--dsw-specific-input-major': ['#eff9ff', '#28223d'],
      '--dsw-specific-selector': ['#cbe6ff', '#382e4c'],
      '--dsw-specific-sidebar-fill': ['#cfe6ff', '#4b3d57'],
      '--dsw-specific-sidebar-nav-item-active': ['#b4d9ff', '#5c4a6c'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#1a70c4', '#ffb8c0'],
      '--dsw-specific-tip': ['#d3eaff', '#392f51'],
      '--dsw-specific-menu': ['rgba(244, 250, 255, 0.96)', 'rgba(45, 39, 67, 0.95)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(213, 235, 255, 0.96)', 'rgba(43, 36, 62, 0.97)'],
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
  --mirror-base: #1b1a2e;
  --mirror-header-fade: rgba(27, 24, 44, 0.84);
  --mirror-side-veil: rgba(25, 22, 42, 0.52);
  --mirror-side-veil-mid: rgba(25, 22, 42, 0.26);
  --mirror-column-wash: linear-gradient(180deg, rgba(24, 21, 44, 0.14) 0%, rgba(24, 21, 44, 0.07) 46%, rgba(20, 20, 43, 0.18) 100%);
  --mirror-footer-fade: rgba(21, 21, 43, 0.30);
  --mirror-card-bg: linear-gradient(145deg, rgba(128, 88, 114, 0.86), rgba(54, 45, 78, 0.92));
  --mirror-card-border: rgba(250, 203, 197, 0.46);
  --mirror-card-border-focus: rgba(255, 224, 214, 0.82);
  --mirror-card-shadow: 0 16px 42px rgba(10, 8, 24, 0.38), 0 2px 8px rgba(10, 8, 24, 0.18), inset 0 1px rgba(255, 235, 235, 0.15);
  --mirror-focus-ring: rgba(244, 171, 186, 0.26);
  --mirror-bubble-bg: linear-gradient(135deg, rgba(157, 94, 125, 0.88), rgba(79, 59, 103, 0.92));
  --mirror-bubble-border: rgba(248, 197, 214, 0.40);
  --mirror-bubble-shadow: 0 8px 20px rgba(12, 9, 23, 0.30), inset 0 1px rgba(255, 235, 240, 0.16);
  --mirror-bubble-text: #fff2ee;
  --mirror-seat-fade: rgba(23, 21, 42, 0.30);
  --mirror-sidebar-glow-1: rgba(241, 190, 190, 0.085);
  --mirror-sidebar-glow-2: rgba(132, 124, 148, 0.08);
  --mirror-sidebar-spark: rgba(255, 233, 242, 0.55);
  --mirror-sidebar-edge: rgba(237, 203, 213, 0.18);
}

/* While a conversation is open, the luminous pastel sky needs a quiet
   twilight scrim behind the transcript so cream text stays comfortable.
   The empty/new-session hero skips this veil and shows the full wallpaper. */
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol']:has([data-phase='active']),
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol']:has([data-phase='settling']) {
  --mirror-content-veil: linear-gradient(180deg, rgba(21, 18, 40, 0.62) 0%, rgba(21, 18, 40, 0.60) 52%, rgba(21, 18, 40, 0.46) 100%);
}

body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol'] [data-phase='active'],
body[${BODY_ATTR}][data-ds-dark-theme] [class*='centerCol'] [data-phase='settling'] {
  text-shadow: 0 1px 2px rgba(11, 10, 27, 0.82), 0 0 10px rgba(11, 10, 27, 0.42);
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
   twilight-mauve tone sampled from the new artwork's lavender dusk sky
   (#847c94 family), darkened just enough to keep the cream labels crisp. */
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
  background-color: #4b3d57;
  background-image:
    linear-gradient(180deg, #4c3f59 0%, #4b3d57 48%, #493b54 100%),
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
