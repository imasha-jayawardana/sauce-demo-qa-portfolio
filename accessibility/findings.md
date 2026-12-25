# Accessibility Findings

Tested with Lighthouse 13.6.0 (desktop emulation) in Chrome 159, 24 Dec 2026, in an Incognito window.

Automated tools detect only a subset of accessibility problems, so these results are not a full audit. Severity ratings are my own judgment.

## Scores

| Page | Lighthouse accessibility score |
|---|---|
| Cart (empty) | 75 |
| Cart (with item) | 68 |
| Home | 75 |
| Product (Grey jacket) | 70 |

## Findings

| # | Finding | Example elements | Impact | Severity |
|---|---|---|---|---|
| 1 | Form field has no label | Quantity input in the cart | A screen reader cannot say what the field is for | Medium |
| 2 | Links have no discernible name | Social icon links (e.g. Facebook) | Announced only as "link", so users can't tell where they go | Low |
| 3 | Insufficient colour contrast | Breadcrumb "Cart", UPDATE button, footer legal text | Hard to read for low-vision users (footer text on home and cart pages) | Medium |
| 4 | Zoom is restricted | Viewport `<meta>` tag | Users cannot pinch-zoom on mobile (seen on home, product, and cart pages) | Medium |
| 5 | Touch targets too small or too close | Search icon, search field, footer links | Hard to tap accurately on a phone (seen on all three pages) | Low |
| 6 | No main landmark | Page structure | Screen reader users cannot jump to the main content (seen on all three pages) | Low |
| 7 | Dropdown has no label | Product option selector on the product page | A screen reader can't say what the dropdown is for | Low |

## Summary

Four issues (zoom restriction, small touch targets, missing main landmark, and low contrast in the footer) appear across the pages tested, which suggests they come from the shared site theme and not from individual pages. The labelling issues are page-specific: the quantity field on the cart and the option dropdown on the product page.

## Evidence

**Score, cart with item**
![Lighthouse score 68, cart with item](../screenshots/A11Y-cart-item-score.png)

**Score, empty cart**
![Lighthouse score 75, empty cart](../screenshots/A11Y-cart-empty-score.png.png)

**Form label and link names**
![Quantity field without a label and social links without names](../screenshots/A11Y-cart-labels-and-link-names.png)

**Social icon links in the page code**

![Social icon links in the Elements panel](../screenshots/A11Y-cart-social-icon-links.png.png)

**Colour contrast**
![Low contrast on breadcrumb, UPDATE button and footer text](../screenshots/A11Y-cart-contrast.png)

**Zoom restriction**

![Viewport meta tag restricts zoom](../screenshots/A11Y-cart-zoom-restricted.png.png)

**Touch targets**

![Touch targets too small](../screenshots/A11Y-cart-touch-targets.png.png)

**Landmark and contrast**

![No main landmark](../screenshots/A11Y-cart-landmark-and-contrast.png.png)

**Score, product page**
![Lighthouse score 70, product page](../screenshots/A11Y-product-score.png)

**Dropdown without a label (product page)**

![Select element without an associated label](../screenshots/A11Y-product-select-label.png)

**Score, home page**
![Lighthouse score 75, home page](../screenshots/A11Y-home-score.png)

## What passes

On the product page, Lighthouse reported that images have `alt` attributes, the page has a `<title>`, the `<html>` element has a valid `lang` attribute, and input buttons have discernible text.

## Limitations

- Lighthouse showed a warning that stored data (IndexedDB) might affect the run, even in Incognito, so scores are approximate.
- Lighthouse lists items that need manual checking (for example keyboard navigation and focus order). I have not tested those.
- This is a third-party demo theme, so these are observations, not fixes I can make.
- - The home and product page runs had one item in the cart, while the first cart run was empty, so the scores are not perfectly like-for-like.
