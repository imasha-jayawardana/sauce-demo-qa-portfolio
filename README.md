# Sauce Demo QA Portfolio

![Playwright Tests](https://github.com/imasha-jayawardana/sauce-demo-qa-portfolio/actions/workflows/tests.yml/badge.svg)

QA testing of the [Sauce Demo](https://sauce-demo.myshopify.com/) Shopify store, a public demo e-commerce site. This repo shows how I plan, execute, and report on testing, from manual test cases to automated checks.

> This is a third-party demo site. All testing is light and non-intrusive: no load testing, no security scanning, and no real payment details.

## About me

I'm a second-year Information Technology undergraduate with a strong interest in software quality engineering. I'm building hands-on experience in manual and automated testing through academic and personal projects, with the goal of becoming industry-ready. I'm also interested in project management and business analysis, and I enjoy combining technical skills with an understanding of business needs to help teams deliver better software. I'm currently seeking a QA internship.

## Scope

**In scope**
- Search
- Product catalog and product pages
- Shopping cart
- Navigation and links

**Out of scope**
- Account registration and login (avoided creating accounts on a third-party demo site)
- Real payment processing
- Performance and load testing
- Security testing

**Planned**
- Wish list and "refer a friend" widgets
- Cross-browser and responsive layout
- Basic accessibility

## Test approach

I started with exploratory testing to learn the site and understand how a typical customer moves through it, from browsing the catalog to the cart. Based on that, I chose search and cart as the core flows to cover first, since customers rely on them most, and wrote 30 test cases across both, including edge cases such as empty input, special characters, and unusual quantities. I logged defects as GitHub Issues with reproduction steps, screenshots, and a severity rating, and revised my own test cases when I found that my expectations were wrong. I left out registration and login to avoid creating accounts on a third-party demo site. I automated stable search and cart checks with Playwright, running in GitHub Actions on every push, and ran Lighthouse accessibility audits on the cart page. Next, I plan to add cross-browser and responsive checks.

## What's in this repo

| Folder | Contents |
|---|---|
| `test-cases/` | Written test cases for each feature area |
| `bug-reports/` | Detailed reports for defects I found |
| `automation/` | Automated tests (Playwright) |
| `accessibility/` | Lighthouse / axe results and notes |
| `screenshots/` | Evidence for bugs and test runs |

## Tools

- **Manual testing:** Google Sheets
- **Automation:** Playwright
- **CI:** GitHub Actions
- **Bug tracking:** GitHub Issues
- **Accessibility:** Lighthouse, axe DevTools
- **Browsers tested:** Chrome (manual and Lighthouse), Chromium (Playwright)

## Results summary

| Area | Test cases | Passed | Failed | Bugs logged |
|---|---|---|---|---|
| Search | 14 | 13 | 1 | 1 |
| Cart | 16 | 15 | 1 | 1 |
| **Total** | 30 | 28 | 2 | 2 |

## Automated tests

Playwright tests run in GitHub Actions on every push (Chromium). Test IDs match the manual cases in the Google Sheet.

| Test ID | What it checks |
|---|---|
| SRCH-02 | Searching "jacket" returns both jackets |
| SRCH-04 | A search with no match shows a "no results" message |
| CART-01 | Adding a product shows it in the cart (name and price) |
| CART-11 | Item is still in the cart after a page refresh |

Cart tests open `/cart` directly instead of using the header cart button, which is unreliable (see issue #2). Locators filter for visible elements because the cart page contains hidden mobile copies of some text.

Source: [`automation/`](automation/). These tests run against a live third-party site, so a failure can mean the site changed or was down, not only that something is broken.

## Accessibility

Lighthouse audits on the cart page (empty and with an item) found six recurring issues, including an unlabeled quantity field, low colour contrast, restricted zoom, and small touch targets. Scores were 75 and 68. See [`accessibility/findings.md`](accessibility/findings.md).

## Highlighted bugs

1. [Searching symbols-only input returns all products instead of a "no results" message (#1)](https://github.com/imasha-jayawardana/sauce-demo-qa-portfolio/issues/1)
2. [Cart does not open on first click of header cart button after adding a product (#2)](https://github.com/imasha-jayawardana/sauce-demo-qa-portfolio/issues/2)

## Running the automated tests

```bash
cd automation
npm ci
npx playwright install
npx playwright test
```

## What I'd do with more time

More automated tests (cart), cross-browser checks, accessibility audits, API testing.

## Contact

Imasha Jayawardana · [LinkedIn URL](https://www.linkedin.com/in/imasha-jayawardana/) · imashajayawardana44@gmail.com
