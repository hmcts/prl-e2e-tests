# prl-e2e-tests

End-to-end test suite for HMCTS Private Law applications. The repository uses
Playwright and TypeScript to test Citizen, Manage Cases, and supporting
Private Law journeys.

## Technology

- [Playwright](https://playwright.org/) for browser automation and test running
- TypeScript with strict workspace conventions
- Axe Core through `@hmcts/playwright-common` for accessibility checks
- Playwright HTML reports and traces/screenshots for test diagnostics
- Yarn 4.19.0 and Node.js
- Docker for a consistent visual-test environment

The current Node.js requirements are:

- `package.json`: Node.js `>=20.11.1`
- `.nvmrc`: Node.js `24.23.0`

Use Node.js 24.23.0 when possible. This repository uses ESM and TypeScript;
do not add JavaScript files to the test suite.

## Repository structure

```text
e2e/
  tests/       Playwright specs and the global setup project
  journeys/    Reusable user journeys (deprecated)
  pages/        Page-level interactions (deprecated)
  pageObjects/  Page objects and role-based page groups
  fixtures/     Test fixtures and reusable test data (deprecated)
  common/       Shared helpers, selectors, types, and changed-test logic
  utils/        Authentication, API, navigation, and domain utilities
  testData/     API and UI test data
  caseData/     Case payloads used by the test suite
  assets/       Files uploaded during test runs
  snapshots/    Visual-test baselines
ci/             CI support files
```

> **NOTE**
> 
> We are currently in the middle of a transition to using a page object model so the test flow of some tests (currently the citizen tests mainly) may differ from what is expected.
> 
> The main difference is that the old tests do not use page objects and instead use journeys, pages and fixtures.

The test flow using POM is:

```text
Tests -> Page objects -> Selectors and test data
```


The test flow for tests yet to be refactored is:

```text
Tests -> Journeys -> Pages -> fixtures
```

The Playwright configuration is in `playwright.config.ts`. It:

- Uses `e2e/tests` as the test directory
- Runs the `global.setup.ts` project before browser projects
- Runs with three workers by default
- Uses a six-minute test timeout and a 20-second assertion timeout
- Includes Chrome, Firefox, WebKit, Chromium, Edge, mobile Chrome, and mobile
  WebKit projects
- Stores screenshot baselines below `e2e/snapshots`

## Local setup

Install and activate the repository's Node.js and Yarn versions:

```bash
nvm use
corepack enable
yarn --version
```

Install dependencies:

```bash
yarn install
```

The `setup` script is intended to install dependencies, retrieve AAT secrets,
and install browsers:

```bash
yarn setup
```

Before running `yarn setup`, confirm that the repository's approved Azure
secret-retrieval setup is available in your local environment and you are connected to the F5 VPN. Keep credentials
in `.env` or your approved secret store; `.env` is excluded from Git and must
not be committed.

The suite has AAT defaults for the Citizen and Manage Cases applications, but
the target URLs can be overridden in config.utils.ts:

```text
CITIZEN_FRONTEND_BASE_URL
MANAGE_CASES_BASE_URL
MANAGE_ORGANISATION_BASE_URL
EDGE_CASE_BASE_URL
```

Valid environment detection is based on URLs containing `aat`, `demo`,
`preview`, or `ithc`. Preview runs derive additional CCD and COS API URLs from
the configured Manage Cases URL.

## Running tests

Run a single spec in Chromium:

```bash
yarn playwright test e2e/tests/path/to/test.spec.ts --project chromium
```

Run headed:

```bash
yarn playwright test e2e/tests/path/to/test.spec.ts --project chromium --headed
```

Run by tag:

```bash
yarn playwright test e2e/tests/manageCases --project chromium --grep @smoke
yarn playwright test e2e/tests/citizen --project chromium --grep @nightly
yarn playwright test e2e/tests/manageCases --project chromium --grep @accessibility
```

`global.setup.ts` signs in shared test roles and retrieves API tokens before the
browser tests run. Do not run environment-dependent tests against an environment
unless you have the required accounts and approved test data.

### Package scripts

| Script                                   | Purpose                                                  |
| ---------------------------------------- | -------------------------------------------------------- |
| `yarn lint`                              | Formats files, runs TypeScript checking, and runs ESLint |
| `yarn test:changes`                      | Installs Playwright browsers and runs changed tests      |
| `yarn test:manageCasesSmoke`             | Manage Cases smoke tests in Chromium                     |
| `yarn test:manageCasesChrome`            | Manage Cases nightly tests in Chromium                   |
| `yarn test:manageCasesFirefox`           | Manage Cases smoke tests in Firefox                      |
| `yarn test:manageCasesSafari`            | Manage Cases smoke tests in WebKit                       |
| `yarn test:manageCasesAccessibility`     | Manage Cases accessibility tests in Chromium             |
| `yarn test:manageCasesVisual`            | Manage Cases visual tests in Chromium                    |
| `yarn test:citizenSmoke`                 | Citizen smoke tests in Chromium                          |
| `yarn test:citizenFrontendChrome`        | Citizen nightly tests in Chromium                        |
| `yarn test:citizenFrontendFirefox`       | Citizen smoke tests in Firefox                           |
| `yarn test:citizenFrontendSafari`        | Citizen smoke tests in WebKit                            |
| `yarn test:citizenFrontendAccessibility` | Citizen accessibility tests in Chromium                  |

Prefix scripts with `yarn` if Corepack is not configured globally.

## Test tagging guidelines

Tags are included in test titles and selected with Playwright's `--grep` option:

- `@nightly`: Tests run as part of scheduled nightly coverage
- `@smoke`: Critical paths run for master and smoke pipelines
- `@regression`: Tests used for broader regression coverage
- `@accessibility`: Tests that run axe audits
- `@errorMessage`: Tests that validate error messages
- `@visual`: Tests that compare screenshots

Tagging conventions:

1. Tag regression coverage with `@regression`.
2. Add `@nightly` to tests intended for scheduled nightly runs.
3. Add `@accessibility` to tests that perform accessibility audits.
4. Add `@smoke` only to critical, reliable smoke journeys.
5. Add `@errorMessage` to tests designed to validate error messages.
6. A test may have multiple tags. Keep tags aligned with the pipeline and the
   behaviour being verified.

## Accessibility testing

Accessibility tests use Axe through `@hmcts/playwright-common`. Import the Axe
fixture or utility where it is needed and run an audit at the relevant point in
the journey:

```typescript
import { AxeUtils } from "@hmcts/playwright-common";

await new AxeUtils(page).audit();
```

If there is a need to exclude a page from accessibility check you must include an explanatory comment or bug ticket reference.

## Visual testing

Visual tests compare expected screenshots with screenshots produced during a
test run. Operating system, browser, browser version, and viewport must remain
consistent between snapshot creation and comparison.

To update snapshots:

```bash
yarn playwright test e2e/tests/path/to/test.spec.ts \
  --project chromium --update-snapshots
```

Playwright screenshot assertions support options such as `clip`, `mask`,
`maxDiffPixelRatio`, and `maxDiffPixels` for intentionally dynamic or
non-critical areas. Use a visual test only for behaviour that is difficult to
automate reliably or is visually critical.

### Docker visual-test environment

Build and start the repository's Playwright container:

```bash
yarn start-visual-container
```

The container mounts the repository at `/prl-e2e-tests`, uses host networking,
and provides an isolated shell through Docker Compose. Run Playwright commands
inside the container to keep browser and snapshot environments consistent. 
This is most essential when comparing snapshots because our Jenkins pipelines run on Linux environments so we must take snapshots on the environment to ensure the snapshots match.

## Linting and validation

Run the repository checks:

```bash
yarn lint
```

This formats the workspace with Prettier, runs the TypeScript compiler, and runs
ESLint. For a smaller validation loop, run:

```bash
yarn prettier . --check
yarn tsc -p tsconfig.json
yarn eslint .
```

## Jenkins and CI

- `Jenkinsfile_CNP` contains pull request and master pipeline configuration,
  including changed-test runs and Citizen/Manage Cases smoke suites.
- `Jenkinsfile_nightly` contains scheduled and parameterised nightly runs,
  browser selection, custom tags/tests, snapshot updates, and report
  publication.

Both pipelines support target URLs and environment parameters. They load secrets
from Azure Key Vault and publish Playwright reports and artifacts.

Is it worth noting that pull requests will use `Jenkinsfile_CNP` and changed tests will only run on a pull request if there is a change to the specific spec file. See `yarn test:changes`.

## Additional resources

- [Security policy](security.md)
- [HMCTS Playwright common library](https://www.npmjs.com/package/@hmcts/playwright-common)
- [Playwright documentation](https://playwright.dev/)
