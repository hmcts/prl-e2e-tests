import { Page } from "@playwright/test";
import { Selectors } from "../../../../../common/selectors.ts";
import { SubmitAndPay3Content } from "../../../../../fixtures/manageCases/createCase/C100/submitAndPay/submitAndPay3Content.ts";
import { Helpers } from "../../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";
import { SubmitAndPay1Content } from "../../../../../fixtures/manageCases/createCase/C100/submitAndPay/submitAndPay1Content.ts";

interface SubmitAndPay3PageOptions {
  page: Page;
  yesNoHelpWithFees: boolean;
  accessibilityTest: boolean;
}

interface checkPageLoadsOptions {
  page: Page;
  accessibilityTest: boolean;
}

interface fillInFieldsOptions {
  page: Page;
  yesNoHelpWithFees: boolean;
}

enum UniqueSelectors {
  helpWithFees_Yes = "#helpWithFees_Yes",
  helpWithFees_No = "#helpWithFees_No",
  helpWithFeesReferenceNumber = "#helpWithFeesReferenceNumber",
}

export class SubmitAndPay3Page {
  public static async submitAndPay3Page({
    page: page,
    accessibilityTest: accessibilityTest,
    yesNoHelpWithFees: yesNoHelpWithFees,
  }: SubmitAndPay3PageOptions): Promise<void> {
    await this.checkPageLoads({
      page: page,
      accessibilityTest: accessibilityTest,
    });
    await this.fillInFields({
      page: page,
      yesNoHelpWithFees: yesNoHelpWithFees,
    });
  }

  private static async checkPageLoads({
    page: page,
    accessibilityTest: accessibilityTest,
  }: checkPageLoadsOptions): Promise<void> {
    await page
      .getByText(SubmitAndPay3Content.formLabel, { exact: true })
      .waitFor();
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukHeadingL}:text-is("${SubmitAndPay1Content.pageTitle}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(SubmitAndPay3Content.formLabelYes, { exact: true }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(SubmitAndPay3Content.formLabelNo, { exact: true }),
        1,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }

  private static async fillInFields({
    page: page,
    yesNoHelpWithFees: yesNoHelpWithFees,
  }: fillInFieldsOptions): Promise<void> {
    // NOTE: Help with Fees are not connected yet
    if (yesNoHelpWithFees) {
      await page.click(`${UniqueSelectors.helpWithFees_Yes}`);
      await page.fill(
        `${UniqueSelectors.helpWithFeesReferenceNumber}`,
        SubmitAndPay3Content.hwfReferenceNumber,
      );
      await Helpers.checkVisibleAndPresent(
        page,
        page.getByText(SubmitAndPay3Content.formLabelHidden, { exact: true }),
        1,
      );
    } else {
      await page.click(`${UniqueSelectors.helpWithFees_No}`);
    }
    await page
      .getByRole("button", { name: SubmitAndPay3Content.continue, exact: true })
      .click();
  }
}
