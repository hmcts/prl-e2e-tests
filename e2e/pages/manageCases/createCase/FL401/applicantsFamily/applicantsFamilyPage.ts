import { Page } from "@playwright/test";
import { Selectors } from "../../../../../common/selectors.ts";
import { Helpers } from "../../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";
import { ApplicantsFamilyContent } from "../../../../../fixtures/manageCases/createCase/FL401/applicantsFamily/applicantsFamilyContent.ts";
import { RespondentDetailsContent } from "../../../../../fixtures/manageCases/createCase/FL401/respondentDetails/respondentDetailsContent.ts";

enum radioIds {
  doesApplicantHaveChildren_Yes = "#applicantFamilyDetails_doesApplicantHaveChildren_Yes",
  doesApplicantHaveChildren_No = "#applicantFamilyDetails_doesApplicantHaveChildren_No",
  applicantRespondentShareParental_Yes = "#applicantChildDetails_0_applicantRespondentShareParental_Yes",
  applicantRespondentShareParental_No = "#applicantChildDetails_0_applicantRespondentShareParental_No",
}

enum inputIds {
  fullName = "#applicantChildDetails_0_fullName",
  dateOfBirth_day = "#dateOfBirth-day",
  dateOfBirth_month = "#dateOfBirth-month",
  dateOfBirth_year = "#dateOfBirth-year",
  applicantChildRelationship = "#applicantChildDetails_0_applicantChildRelationship",
  respondentChildRelationship = "#applicantChildDetails_0_respondentChildRelationship",
}

export class ApplicantsFamilyPage {
  public static async applicantsFamilyPage(
    page: Page,
    errorMessaging: boolean,
    accessibilityTest: boolean,
    applicantHasChildren: boolean,
  ): Promise<void> {
    await this.checkPageLoads(page, accessibilityTest);
    if (errorMessaging) {
      await this.checkErrorMessaging(page);
    }
    await this.fillInFields(
      page,
      accessibilityTest,
      errorMessaging,
      applicantHasChildren,
    );
  }

  private static async checkPageLoads(
    page: Page,
    accessibilityTest: boolean,
  ): Promise<void> {
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukHeadingL}:text-is("${ApplicantsFamilyContent.title}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.p}:text-is("${ApplicantsFamilyContent.textOnPage}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(ApplicantsFamilyContent.questionLabel, { exact: true }),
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
        name: RespondentDetailsContent.continue,
        exact: true,
      })
      .click();

    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${ApplicantsFamilyContent.errorBanner}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:text-is("${ApplicantsFamilyContent.errorRequiredText}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:text-is("${ApplicantsFamilyContent.errorRequiredText}")`,
        1,
      ),
    ]);

    await page.click(radioIds.doesApplicantHaveChildren_Yes);
    await page
      .getByRole("button", {
        name: ApplicantsFamilyContent.addNew,
        exact: true,
      })
      .click();
    await page.fill(
      `${inputIds.dateOfBirth_day}`,
      ApplicantsFamilyContent.invalidDay,
    );
    await page.fill(
      `${inputIds.dateOfBirth_month}`,
      ApplicantsFamilyContent.invalidMonth,
    );
    await page.fill(
      `${inputIds.dateOfBirth_year}`,
      ApplicantsFamilyContent.invalidYear,
    );
    await page
      .getByRole("button", {
        name: ApplicantsFamilyContent.continue,
        exact: true,
      })
      .click();

    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${ApplicantsFamilyContent.errorBanner}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:text-is("${ApplicantsFamilyContent.errorDOBInvalidText}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:text-is("${ApplicantsFamilyContent.errorDataInvalidText}")`,
        1,
      ),
    ]);
    await page.fill(`${inputIds.dateOfBirth_day}`, "");
    await page.fill(`${inputIds.dateOfBirth_month}`, "");
    await page.fill(`${inputIds.dateOfBirth_year}`, "");
  }

  private static async fillInFields(
    page: Page,
    accessibilityTest: boolean,
    errorMessaging: boolean,
    applicantHasChildren: boolean,
  ): Promise<void> {
    if (applicantHasChildren) {
      await page.click(radioIds.doesApplicantHaveChildren_Yes);
      if (!errorMessaging) {
        await page
          .getByRole("button", {
            name: ApplicantsFamilyContent.addNew,
            exact: true,
          })
          .click();
      }
      await page.waitForSelector(radioIds.applicantRespondentShareParental_Yes);
      await page.click(radioIds.applicantRespondentShareParental_Yes);
      await this.checkFormLoads(page, accessibilityTest);

      await page.fill(
        `${inputIds.fullName}`,
        ApplicantsFamilyContent.exampleFullName,
      );
      await page.fill(
        `${inputIds.dateOfBirth_day}`,
        ApplicantsFamilyContent.exampleDay,
      );
      await page.fill(
        `${inputIds.dateOfBirth_month}`,
        ApplicantsFamilyContent.exampleMonth,
      );
      await page.fill(
        `${inputIds.dateOfBirth_year}`,
        ApplicantsFamilyContent.exampleYear,
      );
      await page.fill(
        `${inputIds.applicantChildRelationship}`,
        ApplicantsFamilyContent.exampleApplicantsRelationshipToChild,
      );
      await page.fill(
        `${inputIds.respondentChildRelationship}`,
        ApplicantsFamilyContent.exampleRespondentsRelationshipToChild,
      );

      await page
        .getByRole("button", {
          name: ApplicantsFamilyContent.continue,
          exact: true,
        })
        .click();
    } else {
      await page.click(radioIds.doesApplicantHaveChildren_No);
      await page
        .getByRole("button", {
          name: ApplicantsFamilyContent.continue,
          exact: true,
        })
        .click();
    }
  }

  private static async checkFormLoads(
    page: Page,
    accessibilityTest: boolean,
  ): Promise<void> {
    await Helpers.checkGroup(page, 8, ApplicantsFamilyContent, "formLabel");
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }
}
