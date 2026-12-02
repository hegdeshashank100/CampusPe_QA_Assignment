# Accessibility Audit Report

- **Target:** `https://preprod-5927.campuspe.com/` (`/`, `/jobs/`, `/explore`)
- **Audit Date:** 2026-12-02
- **Scope:** Automated DOM semantics, keyboard `Tab` focus traversal, accessible names, heading hierarchy, form labels, and image `alt` attributes.

## Summary Matrix

| Check | `/` | `/jobs/` | `/explore` |
| :--- | :---: | :---: | :---: |
| `<html lang>` attribute | `"en"` | `"en"` | `"en-IN"` |
| Single `<h1>` per page | Yes (`1`) | Yes (`1`) | Yes (`1`) |
| Skipped heading levels | **Yes (`h1 -> h4`)** | None | None |
| Images missing `alt` attribute | `0` | `0` | `0` |
| Unlabeled form inputs | `0` | `0` | `0` |
| Buttons without accessible name | `0` | `0` | `0` |
| Links without accessible name | **2** | `0` | `0` |
| Skip-to-content link present | No | No | No |
| Keyboard `Tab` focus outline (`outlineStyle`) | `auto` (visible) | `auto` (visible) | `auto` (visible) |

## Specific Accessibility Findings & Recommendations
1. **Unnamed Anchor Links on `/` (WCAG 2.4.4 / 4.1.2):** Two `<a>` elements (in the landing page download/social area) have empty text and no `aria-label`. Add descriptive `aria-label` attributes (e.g., `"CampusPe on X/Twitter"`, `"CampusPe on Facebook"`).
2. **Skipped Heading Level on `/` (WCAG 1.3.1):** Hero card headings jump from `<h1>` (`Connect 10X Faster.`) directly to `<h4>` (`WhatsApp Alert`, `Resume Builder`). Use `<h2>`/`<h3>` semantically or style `<h2>` visually.
3. **Non-Semantic Tab Elements (`BUG-006`):** Opportunity Feed category pills use `<span>` instead of `<button>` / `role="tab"`, making them unreachable by keyboard `Tab` and invisible to screen readers as interactive controls.
4. **Missing Skip Navigation Link:** Adding a visually-hidden `"Skip to main content"` anchor helps keyboard users bypass the top navbar.
5. **Positive Findings:** All form inputs across modals and `/jobs/` include `<label>` or `aria-label`, icon-only buttons (`Search`, `Close`, `Show password`, `Open menu`) expose clear `aria-label` attributes, and keyboard focus moves sequentially through header controls with visible focus rings.
