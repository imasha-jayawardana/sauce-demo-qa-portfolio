# Sauce Demo QA Portfolio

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
- Wish list and "refer a friend" widgets
- Cross-browser and responsive layout
- Basic accessibility

**Out of scope**
- Account registration and login (avoided creating accounts on a third-party demo site)
- Real payment processing
- Performance and load testing
- Security testing

## Test approach

I started with exploratory testing to learn the site and understand how a typical customer moves through it, from browsing the catalog to the cart and account pages. Based on that, I identified the core user flows (search, cart, registration and login) and wrote test cases for each, covering both expected behavior and edge cases such as empty inputs, invalid data, and unusual quantities. I prioritized testing by risk, giving the most attention to features customers rely on most and to third-party widgets like the wish list, which are more likely to contain defects. I logged each defect as a GitHub Issue with clear reproduction steps, then automated the most stable and repeatable flows using Playwright and ran them through GitHub Actions. Finally, I checked layout across browsers and screen sizes and ran basic accessibility audits.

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
- **Browsers tested:** Chrome, Edge

## Results summary

| Area | Test cases | Passed | Failed | Bugs logged |
|---|---|---|---|---|
| Search | 14 | 13 | 1 | 1 |
| Cart | 16 | 15 | 1 | 1 |
| Login / Registration | 0 | 0 | 0 | 0 |
| **Total** | 0 | 0 | 0 | 0 |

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

- [Expand automation coverage]
- [Add API testing with Postman]
- [Add visual regression testing]
- [Test with real assistive technology]

## Contact

Imasha Jayawardana · [LinkedIn URL](https://www.linkedin.com/in/imasha-jayawardana/) · imashajayawardana44@gmail.com
