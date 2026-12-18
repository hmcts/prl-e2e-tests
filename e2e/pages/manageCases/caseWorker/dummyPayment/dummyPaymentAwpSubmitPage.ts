import { CommonPage } from "../../commonPage.ts";
import { Page } from "@playwright/test";
import { Selectors } from "../../../../common/selectors.ts";
import { DummyPaymentAwpSubmitContent } from "../../../../fixtures/manageCases/caseWorker/dummyPayment/dummyPaymentAwpSubmitContent.ts";
import { Helpers } from "../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";

export class DummyPaymentAwpSubmitPage extends CommonPage {
  public static async dummyPaymentAwpSubmitPage(
    page: Page,
    accessibilityTest: boolean,
    paymentStatusPaid: boolean,
  ): Promise<void> {
    await this.checkPageLoads(page, accessibilityTest);
    await this.checkFilledFields(page, paymentStatusPaid);
    await this.submit(page);
  }

  private static async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
  ): Promise<void> {
    await page.waitForSelector(
      `${Selectors.GovukHeadingL}:text-is("${DummyPaymentAwpSubmitContent.pageTitle}")`,
    );
    await page.waitForSelector(
      `${Selectors.headingH2}:text-is("${DummyPaymentAwpSubmitContent.h2}")`,
    );
    await Promise.all([
      Helpers.checkGroup(
        page,
        4,
        DummyPaymentAwpSubmitContent,
        `text16`,
        `${Selectors.GovukText16}`,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByRole("button", {
          name: DummyPaymentAwpSubmitContent.submit,
          exact: true,
        }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByRole("button", {
          name: DummyPaymentAwpSubmitContent.prev,
          exact: true,
        }),
        1,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }

  private static async checkFilledFields(
    page: Page,
    paymentStatusPaid: boolean,
  ): Promise<void> {
    if (paymentStatusPaid) {
      await Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukText16}:text-is("${DummyPaymentAwpSubmitContent.text16paymentStatusPaid}")`,
        1,
      );
    } else {
      await Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukText16}:text-is("${DummyPaymentAwpSubmitContent.text16paymentStatusFail}")`,
        1,
      );
    }
  }

  private static async submit(page: Page): Promise<void> {
    await page
      .getByRole("button", {
        name: DummyPaymentAwpSubmitContent.submit,
        exact: true,
      })
      .click();
  }
}
