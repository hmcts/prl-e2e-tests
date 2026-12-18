import config from "../../../../utils/config.utils.ts";
import { test } from "../../../fixtures.ts";

test.describe("C100 Create case Submit and Pay tests", (): void => {
  let caseRef: string;

  test.beforeEach(async ({ solicitor, manageCasesEventUtils, navigationUtils }) => {
    caseRef = (
      await manageCasesEventUtils.createDraftTSSolicitorCase("C100")
    ).caseRef;
    await navigationUtils.goToCase(
      solicitor.page,
      config.manageCasesBaseURLCase,
      caseRef,
      "Tasks"
    );
  });

  test(`Complete the C100 Submit and Pay event as a solicitor. @accessibility @regression @nightly`, async ({
    solicitor
  }): Promise<void> => {

    const { tasksPage, submitAndPay, summaryPage } =
      solicitor;

    await tasksPage.clickSubmitAndPay();

    await submitAndPay.submitAndPayPage1.assertPageContents();
    await submitAndPay.submitAndPayPage1.verifyAccessibility();
    await submitAndPay.submitAndPayPage1.selectConfidentialityDisclaimer();
    await submitAndPay.submitAndPayPage1.clickContinue();

    await submitAndPay.submitAndPayPage2.selectIAgree();
    await submitAndPay.submitAndPayPage2.assertPageContents();
    await submitAndPay.submitAndPayPage2.verifyAccessibility();
    await submitAndPay.submitAndPayPage2.clickContinue();

    await submitAndPay.submitAndPayPage3.assertPageContents();
    await submitAndPay.submitAndPayPage3.verifyAccessibility();
    await submitAndPay.submitAndPayPage3.selectHelpWithFees("No");
    await submitAndPay.submitAndPayPage3.clickContinue();

    await submitAndPay.submitAndPaySubmitPage.assertPageContents(
      ["createCase", "C100", "submitAndPay"],
      "submit-and-pay",
    );
    await submitAndPay.submitAndPaySubmitPage.verifyAccessibility();
    await submitAndPay.submitAndPaySubmitPage.clickSubmit();

    await submitAndPay.submitAndPayConfirmPage.assertPageContents();
    await submitAndPay.submitAndPayConfirmPage.verifyAccessibility();
    await submitAndPay.submitAndPayConfirmPage.clickCloseAndReturnToCaseDetails()

    await summaryPage.alertBanner.assertEventAlert(caseRef, "Submit and pay");
  });
});
