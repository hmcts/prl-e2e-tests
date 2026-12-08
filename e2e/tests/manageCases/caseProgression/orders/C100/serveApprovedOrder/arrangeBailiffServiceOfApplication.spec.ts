import { test, expect } from "../../../../../fixtures.ts";
import config from "../../../../../../utils/config.utils.ts";
import { OrderTypes, solicitorCaseCreateType } from "../../../../../../common/types.ts";
import { CaseWorkerPagesGroup } from "../../../../../../pageObjects/roleBasedGroupedPages/caseWorkerPages.ts";
import { ManageCaseEventUtils } from "../../../../../../utils/manageCaseEvent.utils.ts";
import { ServiceOptions } from "../../../../../../pageObjects/pages/exui/caseView/serviceOfApplication.po.ts";

interface ServiceOfApplicationParams {
  caseRef: string;
  orderType: OrderTypes;
  caseType: solicitorCaseCreateType;
  orderName: string;
  serviceOptions: ServiceOptions;
}

async function completeServiceOfApplication(
  caseWorker: CaseWorkerPagesGroup,
  manageCasesEventUtils: ManageCaseEventUtils,
  {
    caseRef,
    orderType,
    caseType,
    orderName,
    serviceOptions,
  }: ServiceOfApplicationParams,
): Promise<void> {
  const { summaryPage, serviceOfApplication } = caseWorker;
  const { page2, page4, submitPage, confirmPage, serviceOfApplicationPage } =
    serviceOfApplication;

  await manageCasesEventUtils.createOrder({
    caseRef,
    orderType,
    isDraft: false,
    doServe: false,
  });

  await summaryPage.chooseEventFromDropdown("Service of application");
  await page2.assertPageContents(caseType);
  await page2.fillInFields(caseType, orderName);
  await page2.clickContinue();

  await page4.assertPageContents(caseType);
  await page4.selectServiceOptions(caseType, serviceOptions, false);
  await page4.clickContinue();

  await submitPage.assertPageContents();
  await submitPage.clickSaveAndContinue();

  await confirmPage.assertPageContents();
  await confirmPage.clickCloseAndReturnToCaseDetails();

  await serviceOfApplicationPage.goToPage();
  await serviceOfApplicationPage.assertServicePacks({
    caseType: caseType,
    orderType: orderType,
    isCitizenCase: false,
    isWelshLanguageRequired: true,
    serviceOptions: serviceOptions,
    areConfidentialDetailsChecked: false,
  });
}

// C100
test.describe(`Service of Application task for C100 case with confidential details tests.`, () => {
  let caseRef: string;

  test.beforeEach(
    async ({ caseWorker, manageCasesEventUtils, navigationUtils }) => {
      caseRef = (await manageCasesEventUtils.submitTSSolicitorCase("C100"))
        .caseRef;
      await manageCasesEventUtils.issueAndSendToLocalCourt(caseRef);
      await manageCasesEventUtils.sendToGatekeeper(caseRef, "C100");
      await navigationUtils.goToCase(
        caseWorker.page,
        config.manageCasesBaseURLCase,
        caseRef,
      );
    },
  );

  test(`Service of application - Arrange bailiff service of application @regression @nightly`, async ({
    caseWorker,
    caseManager,
    manageCasesEventUtils,
    navigationUtils,
  }) => {
    // Increase timeout to 5 minutes so WA task polling isn't cut off at 2 minutes
    test.setTimeout(300_000);

    const caseType: solicitorCaseCreateType = "C100";
    const orderType: OrderTypes = "Parental responsibility order (C45A)";
    const serviceOptions: ServiceOptions = {
      personallyServed: "yes",
      servedBy: "courtBailiff",
    };

    // 1. Complete Service of Application as Case Worker
    await completeServiceOfApplication(caseWorker, manageCasesEventUtils, {
      caseRef: caseRef,
      orderType: orderType,
      caseType: caseType,
      orderName: "Parental responsibility",
      serviceOptions: serviceOptions,
    });

    // 2. Complete Confidentiality Check as Case Manager
    const {
      tasksPage: caseManagerTasksPage,
      confidentialityCheck,
      summaryPage,
      serviceOfApplication,
    } = caseManager;

    await navigationUtils.goToCase(
      caseManager.page,
      config.manageCasesBaseURLCase,
      caseRef,
      "tasks",
    );

    await caseManagerTasksPage.assignTaskToMeAndTriggerNextSteps(
      "C8 - Confidential details check",
      "Confidential Check",
      "caseManager",
    );

    await confidentialityCheck.confidentialityCheck1Page.serveApplication(true);
    await confidentialityCheck.confidentialityCheck1Page.clickContinue();

    await confidentialityCheck.confidentialityCheckSubmitPage.clickSaveAndContinue();

    await confidentialityCheck.confidentialityCheckConfirmPage.assertPageContents();
    await confidentialityCheck.confidentialityCheckConfirmPage.clickCloseAndReturnToCaseDetails();

    await summaryPage.alertBanner.assertEventAlert(
      caseRef,
      "Confidentiality check",
    );
    await serviceOfApplication.serviceOfApplicationPage.goToPage();
    await serviceOfApplication.serviceOfApplicationPage.assertServicePacks({
      caseType: caseType,
      orderType: orderType,
      isCitizenCase: false,
      isWelshLanguageRequired: true,
      serviceOptions: serviceOptions,
      areConfidentialDetailsChecked: true,
    });

    // 3. Navigate to Tasks tab as Case Worker (HCA) and assign the bailiff task
    await navigationUtils.goToCase(
      caseWorker.page,
      config.manageCasesBaseURLCase,
      caseRef,
      "tasks",
    );

    await caseWorker.tasksPage.assignTaskToMeAndTriggerNextSteps(
      "Arrange bailiff service of application",
      "Mark as done",
      "caseWorker",
    );

    // 4. Confirm marking the task as done and verify the confirmation banner
    await caseWorker.page.getByRole("button", { name: "Mark as done" }).click();
    await expect(
      caseWorker.page.getByText(
        "You've marked a task as done. It has been removed from the task list.",
      ),
    ).toBeVisible();
  });
});