import { CommonPage } from "../../commonPage.ts";
import { Page } from "@playwright/test";
import { Selectors } from "../../../../common/selectors.ts";
import { Helpers } from "../../../../common/helpers.ts";
import { DummyPaymentAwp1Content } from "../../../../fixtures/manageCases/caseWorker/dummyPayment/dummyPaymentAwp1Content.ts";
import { AxeUtils } from "@hmcts/playwright-common";

enum UniqueSelectors {
  paymentServiceRefInput = "#tsPaymentServiceRequestReferenceNumber",
  paymentStatusInput = "#tsPaymentStatus",
}

export class DummyPaymentAwp1Page extends CommonPage {
  public static async dummyPaymentAwp1Page(
    page: Page,
    errorMessaging: boolean,
    accessibilityTest: boolean,
    paymentStatusPaid: boolean,
  ): Promise<void> {
    await this.checkPageLoads(page, accessibilityTest);
    if (errorMessaging) {
      await this.checkErrorMessaging(page);
    }
    await this.fillInFields(page, paymentStatusPaid);
    await this.submit(page);
  }

  private static async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
  ): Promise<void> {
    await page.waitForSelector(
      `${Selectors.GovukHeadingL}:text-is("${DummyPaymentAwp1Content.pageTitle}")`,
    );
    await Promise.all([
      Helpers.checkGroup(page, 2, DummyPaymentAwp1Content, `formLabel`),
      Helpers.checkGroup(
        page,
        2,
        DummyPaymentAwp1Content,
        `formHint`,
        `${Selectors.GovukFormHint}`,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByRole("button", {
          name: DummyPaymentAwp1Content.submit,
          exact: true,
        }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByRole("button", {
          name: DummyPaymentAwp1Content.prev,
          exact: true,
        }),
        1,
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }

  private static async checkErrorMessaging(page: Page): Promise<void> {
    await page
      .getByRole("button", {
        name: DummyPaymentAwp1Content.submit,
        exact: true,
      })
      .click();
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${DummyPaymentAwp1Content.errorBanner}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:has-text("${DummyPaymentAwp1Content.errorMessagePaymentService}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:has-text("${DummyPaymentAwp1Content.errorMessagePaymentStatus}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:has-text("${DummyPaymentAwp1Content.errorMessagePaymentService}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:has-text("${DummyPaymentAwp1Content.errorMessagePaymentStatus}")`,
        1,
      ),
    ]);
  }

  private static async fillInFields(
    page: Page,
    paymentStatusPaid: boolean,
  ): Promise<void> {
    await page.fill(
      `${UniqueSelectors.paymentServiceRefInput}`,
      `${DummyPaymentAwp1Content.paymentServiceRef}`,
    );
    if (paymentStatusPaid) {
      await page.fill(
        `${UniqueSelectors.paymentStatusInput}`,
        `${DummyPaymentAwp1Content.paymentStatusPaid}`,
      );
    } else {
      await page.fill(
        `${UniqueSelectors.paymentStatusInput}`,
        `${DummyPaymentAwp1Content.paymentStatusFail}`,
      );
    }
  }

  private static async submit(page: Page): Promise<void> {
    await page
      .getByRole("button", {
        name: DummyPaymentAwp1Content.submit,
        exact: true,
      })
      .click();
  }
}
