# QA Project Showcase Pages

## User-facing changes
- Update the Automation Testing World description with the supplied professional copy and make its portfolio cards open a dedicated showcase.
- Add category showcases for Automation, API, Performance, and SQL/Database Testing, with a clear Back to QA Lab link.
- Keep existing projects and links; use only repository URLs and details verified from Xavier's public GitHub work. Performance Testing will show a Coming Soon placeholder because no public project was found.
- Preserve the dark/green portfolio theme, responsive layout, and subtle motion.

## Implementation
- Use one data-driven `/projects/:category` page so category showcases share consistent cards and navigation.
- Update the homepage and All Projects cards to route to the matching category while preserving the existing manual-testing project link and grid/list toggle.
- Build Selenium and Appium cards from their public README and test files; use the verified Postman and SQL repositories for those categories. Do not claim database-test scenarios or performance results that are not documented.
- Add focused tests for the verified project URLs and the no-link Performance placeholder.

## Verification
- Run the focused tests and check the preview build diagnostics.
- Exercise category navigation and GitHub links, and verify showcase layout at desktop and mobile widths.
