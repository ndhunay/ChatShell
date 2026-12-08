/**
 * selectors.js — Centralized selector definitions for ChatGPT DOM targeting.
 *
 * All selectors and detection heuristics live here so they can be updated in
 * one place when the ChatGPT UI changes.
 *
 * ADDING NEW SELECTORS:
 * 1. Add a new key to SELECTORS with a descriptive name.
 * 2. Provide `cssSelectors` (array of CSS selectors tried in order),
 *    `ariaMatch` (role + labelPattern, optional scopeSelector; matches native
 *    elements too, e.g. role 'button' also checks <button>), and/or
 *    `textMatch` (text + scopeSelector for a text-based fallback; chat links
 *    are never matched, so a chat titled "Images" can't be hidden).
 * 3. Use `findElement()` from dom-utils.js with the new key.
 */

// eslint-disable-next-line no-var
var SELECTORS = {

  // ── Header / top nav ─────────────────────────────────────────────────────

  /**
   * Model picker. Since the late-2026 redesign it sits inside the composer
   * (label "Select ChatGPT model", visible text is the effort level, e.g. "High").
   * No text fallback: the word "ChatGPT" also labels the sidebar home link.
   */
  modelSelector: {
    cssSelectors: [
      'button[aria-label="Select ChatGPT model"]',
      'form button[aria-label*="model" i]',
      'header button[aria-label*="model" i]',
      '[data-testid="model-switcher-dropdown-button"]',
      '[data-testid="model-selector"]'
    ],
    ariaMatch: {
      role: 'button',
      labelPattern: /\bmodel\b/i,
      scopeSelector: 'form, header'
    }
  },

  // ── Main content ─────────────────────────────────────────────────────────

  chatArea: {
    cssSelectors: [
      '[role="presentation"]',
      'main .flex.flex-col',
      'main'
    ]
  },

  // ── Sidebar / left nav ───────────────────────────────────────────────────

  sidebar: {
    cssSelectors: [
      'nav[aria-label="Chat history"]',
      'nav',
      '[class*="sidebar"]'
    ]
  },

  /**
   * Sidebar nav items — used by sidebar-hide rules.
   *
   * Each sidebar item selector uses a layered approach:
   *   1. Stable CSS selectors (data-testid, href patterns)
   *   2. ARIA-based matching
   *   3. Text-based fallback scoped strictly to the sidebar nav
   *
   * IMPORTANT: text matching for sidebar items is scoped to `nav` elements only,
   * never the full page, to avoid hiding chat content or unrelated UI.
   */
  // Since the redesign these live in the icon rail (nav[aria-label="App navigation"])
  // as buttons with data-sidebar-destination. Old link selectors are kept as
  // fallbacks for accounts still on the previous layout.
  sidebarImages: {
    cssSelectors: [
      'nav [data-sidebar-destination="builtin:images"]',
      'nav a[href^="/images"]',
      'nav a[href^="/library"]'
    ],
    textMatch: {
      text: 'Images',
      scopeSelector: 'nav[aria-label="App navigation"]',
      maxAncestorDepth: 4,
      maxHeight: 60
    }
  },

  sidebarPlugins: {
    cssSelectors: [
      'nav [data-sidebar-destination="builtin:customize"]',
      'nav a[href^="/apps"]'
    ],
    textMatch: {
      text: 'Plugins',
      scopeSelector: 'nav[aria-label="App navigation"]',
      maxAncestorDepth: 4,
      maxHeight: 60
    }
  },

  sidebarExplore: {
    cssSelectors: [
      'nav a[href^="/gpts"]'
    ],
    textMatch: {
      text: 'Explore',
      scopeSelector: 'nav[aria-label="App navigation"]',
      maxAncestorDepth: 4,
      maxHeight: 60
    }
  },

  /**
   * Footer disclaimer — the "ChatGPT can make mistakes..." text below the composer.
   * Scoped to the main content area, not the sidebar.
   */
  footerDisclaimer: {
    cssSelectors: [
      'main .text-token-text-secondary.text-xs',
      'main .text-xs.text-token-text-secondary',
      'main div.text-center.text-xs',
      'main form ~ div.text-xs'
    ],
    textMatch: {
      text: 'ChatGPT can make mistakes',
      scopeSelector: 'main',
      maxAncestorDepth: 3,
      maxHeight: 50,
      partial: true
    }
  },

  // ── Composer ──────────────────────────────────────────────────────────────

  composer: {
    cssSelectors: [
      'form div[contenteditable="true"][aria-label="Ask ChatGPT"]',
      'div[contenteditable="true"][aria-label="Ask ChatGPT"]',
      '#prompt-textarea',
      'form div[contenteditable="true"]',
      'form textarea'
    ]
  },

  // ── Messages ─────────────────────────────────────────────────────────────

  assistantMessages: {
    cssSelectors: [
      '[data-chatgpt-assistant-response]',
      '[data-message-author-role="assistant"]'
    ]
  },

  conversationListItems: {
    cssSelectors: [
      'nav a[href^="/c/"]',
      'nav ol li a',
      'nav li a'
    ]
  }
};
