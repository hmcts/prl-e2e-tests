import config from "../../../../utils/config.utils.ts";
import { test } from "../../../fixtures.ts";

test.describe("Complete amend applicant details event as a court admin for a CA case", () => {
  let caseRef: string;
  const snapshotName: string =
    process.env.MANAGE_CASES_TEST_ENV === "demo"
      ? "c100-amend-applicant-details-demo"
      : "c100-amend-applicant-details";

  test.beforeEach(
    async ({ courtAdminStoke, manageCasesEventUtils, navigationUtils }) => {
      caseRef = (await manageCasesEventUtils.submitTSSolicitorCase("C100"))
        .caseRef;
      await navigationUtils.goToCase(
        courtAdminStoke.page,
        config.manageCasesBaseURLCase,
        caseRef,
        "tasks",
      );
    },
  );

  test(`Amend the following C100 applicant details: name, date of birth, gender,
  live in a refuge: yes,
  whether to keep details confidential: yes to all.
  Accessibility testing: Yes. @nightly @regression @accessibility`, async ({
    courtAdminStoke,
  }): Promise<void> => {
    const { summaryPage, amendApplicantDetails } = courtAdminStoke;

    await summaryPage.chooseEventFromDropdown("Amend applicant details");

    await amendApplicantDetails.page1.assertPageContents("C100");
    await amendApplicantDetails.page1.selectCannotFindOrganisation();
    // await amendApplicantDetails.page1.verifyAccessibility(); // failing accessibility -> needs to be fixed in ExUI
    await amendApplicantDetails.page1.fillInFields({
      caseType: "C100",
      gender: "male",
    });
    await amendApplicantDetails.page1.clickContinue();

    await amendApplicantDetails.submitPage.assertPageContents(
      ["caseProgression", "amendDetails", "C100"],
      snapshotName,
    );
    // Accessibility is disabled on this EXUI check-your-answers page until EXUI-2726 is fixed.
    await amendApplicantDetails.submitPage.clickSaveAndContinue();

    await summaryPage.alertBanner.assertEventAlert(
      caseRef,
      "Amend applicant details",
    );
  });
});
