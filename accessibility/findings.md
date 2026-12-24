# Accessibility Findings

Tested with Lighthouse 13.6.0 (desktop emulation) in Chrome 159, 24 Dec 2026.
Automated tools detect only a subset of accessibility problems, so these results are not a full audit.

| Page | Score |
|---|---|
| Home | [score] |
| Product (Grey jacket) | [score] |
| Cart (empty) | 75 |
| Cart (with item) | 68 |

## Findings

| # | Finding | Example | Impact | Severity |
|---|---|---|---|---|
| 1 | Zoom restricted in the viewport meta tag | `<meta name="viewport">` | Low-vision users can't pinch-zoom on mobile | Medium |
| 2 | Touch targets too small or too close | Search icon, search field, footer links | Hard to tap accurately on a phone | Low |
| 3 | No main landmark | Page structure | Screen reader users can't jump to main content | Low |
| 4 | Insufficient colour contrast | Breadcrumb link "Cart" | Text is hard to read | Medium |
| [5+] | [add from the other pages] | | | |

![Zoom restricted](../screenshots/A11Y-cart-zoom-restricted.png.png)
![Touch targets](../screenshots/A11Y-cart-touch-targets.png.png)
![Landmark and contrast](../screenshots/A11Y-cart-landmark-and-contrast.png.png)

## Not covered
Lighthouse lists items that need manual checking (for example keyboard navigation and focus order). I haven't tested those yet.

## Note
This is a third-party demo theme, so these are observations, not fixes I can make.
