import { Page } from "@playwright/test";
import { Selectors } from "../../../../../common/selectors.ts";
import { Helpers } from "../../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";
import { SelectApplicationType2Content } from "../../../../../fixtures/manageCases/createCase/C100/selectApplicationType/selectApplicationType2Content.ts";
import config from "../../../../../utils/config.utils.ts";

enum PageIDs {
  yes = "#consentOrder_Yes",
  no = "#consentOrder_No",
  uploadFileInput = "#draftConsentOrderFile",
}

export class selectApplicationType2Page {
  public static async selectApplicationType2Page(
    page: Page,
    errorMessaging: boolean,
    accessibilityTest: boolean,
    yesNo: boolean,
  ): Promise<void> {
    await this.checkPageLoads(page, accessibilityTest);
    if (errorMessaging) {
      await this.triggerErrorMessages(page);
    }
    await this.fillInFields(page, yesNo);
  }

  private static async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
  ): Promise<void> {
    await page.waitForSelector(
      `${Selectors.p}:text-is("${SelectApplicationType2Content.p1}")`,
    );
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukHeadingL}:text-is("${SelectApplicationType2Content.title}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(SelectApplicationType2Content.formLabel1, {
          exact: true,
        }),
        1,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }

  private static async triggerErrorMessages(page: Page): Promise<void> {
    await page
      .getByRole("button", {
        name: SelectApplicationType2Content.continue,
        exact: true,
      })
      .click();
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${SelectApplicationType2Content.errorBanner}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:has-text("${SelectApplicationType2Content.errorMessage1}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:has-text("${SelectApplicationType2Content.errorMessage1}")`,
        1,
      ),
    ]);
    await page.click(`${PageIDs.yes}`);
    await this.draftConsentContent(page);
    await page
      .getByRole("button", {
        name: SelectApplicationType2Content.continue,
        exact: true,
      })
      .click();
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${SelectApplicationType2Content.errorBanner}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:has-text("${SelectApplicationType2Content.errorMessage2}")`,
        1,
      ),
    ]);
    const fileInput = page.locator(`${PageIDs.uploadFileInput}`);
    await fileInput.setInputFiles(config.testOdtFile);
    await page.waitForTimeout(10000);
    await page
      .getByRole("button", {
        name: SelectApplicationType2Content.continue,
        exact: true,
      })
      .click();
    await Helpers.checkVisibleAndPresent(
      page,
      `${Selectors.GovukErrorMessage}:text-is("${SelectApplicationType2Content.errorMessage3}")`,
      1,
    );
  }

  private static async fillInFields(page: Page, yesNo: boolean): Promise<void> {
    if (yesNo) {
      await page.click(`${PageIDs.yes}`);
      const fileInput = page.locator(`${PageIDs.uploadFileInput}`);
      await fileInput.setInputFiles(config.testPdfFile);
      await this.draftConsentContent(page);
    } else {
      await page.click(`${PageIDs.no}`);
    }
    await page.waitForTimeout(5000);
    await page
      .getByRole("button", {
        name: SelectApplicationType2Content.continue,
        exact: true,
      })
      .click();
  }

  private static async draftConsentContent(page: Page): Promise<void> {
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(SelectApplicationType2Content.formLabel4, {
          exact: true,
        }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.p}:text-is("${SelectApplicationType2Content.formP}")`,
        1,
      ),
    ]);
  }
}
