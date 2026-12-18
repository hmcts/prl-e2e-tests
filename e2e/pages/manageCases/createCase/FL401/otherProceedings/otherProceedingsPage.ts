import { Page } from "@playwright/test";
import { Selectors } from "../../../../../common/selectors.ts";
import { OtherProceedingsContent } from "../../../../../fixtures/manageCases/createCase/FL401/otherProceedings/otherProceedingsContent.ts";
import { Helpers } from "../../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";
import config from "../../../../../utils/config.utils.ts";
import { otherProceedingsRadios } from "../../../../../common/types.ts";

enum radioIds {
  yes = "#fl401OtherProceedingDetails_hasPrevOrOngoingOtherProceeding-yes",
  no = "#fl401OtherProceedingDetails_hasPrevOrOngoingOtherProceeding-no",
  dontKnow = "#fl401OtherProceedingDetails_hasPrevOrOngoingOtherProceeding-dontKnow",
}

enum inputIds {
  nameOfCourt = "#fl401OtherProceedingDetails_fl401OtherProceedings_0_nameOfCourt",
  caseNumber = "#fl401OtherProceedingDetails_fl401OtherProceedings_0_caseNumber",
  typeOfCase = "#fl401OtherProceedingDetails_fl401OtherProceedings_0_typeOfCase",
  anyOtherDetails = "#fl401OtherProceedingDetails_fl401OtherProceedings_0_anyOtherDetails",
  uploadRelevantOrder = "#fl401OtherProceedingDetails_fl401OtherProceedings_0_uploadRelevantOrder",
  modalSelector = "#mat-dialog-0 > ccd-remove-dialog > div > div:nth-child(4) > ",
}

interface OtherProceedingsPageOptions {
  page: Page;
  errorMessaging: boolean;
  accessibilityTest: boolean;
  otherProceedingsRadios: otherProceedingsRadios;
}

interface CheckPageLoadsOptions {
  page: Page;
  accessibilityTest: boolean;
}

interface FillInFieldsOptions {
  page: Page;
  otherProceedingsRadios: otherProceedingsRadios;
}

export class OtherProceedingsPage {
  public static async otherProceedingsPage({
    page,
    accessibilityTest,
    errorMessaging,
    otherProceedingsRadios,
  }: OtherProceedingsPageOptions): Promise<void> {
    await this.checkPageLoads({ page, accessibilityTest });
    if (errorMessaging) {
      await this.checkErrorMessaging(page);
    }
    await this.fillInFields({ page, otherProceedingsRadios });
  }

  private static async checkPageLoads({
    page,
    accessibilityTest,
  }: CheckPageLoadsOptions): Promise<void> {
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukHeadingL}:text-is("${OtherProceedingsContent.title}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.p}:text-is("${OtherProceedingsContent.textOnPage}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(OtherProceedingsContent.questionLabel, { exact: true }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(OtherProceedingsContent.yes, { exact: true }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(OtherProceedingsContent.no, { exact: true }),
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        page.getByText(OtherProceedingsContent.dontKnow, { exact: true }),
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
        name: OtherProceedingsContent.continue,
        exact: true,
      })
      .click();
    await Helpers.checkVisibleAndPresent(
      page,
      `${Selectors.GovukErrorSummaryTitle}:text-is("${OtherProceedingsContent.errorBanner}")`,
      1,
    );
    await Helpers.checkVisibleAndPresent(
      page,
      `${Selectors.GovukErrorValidation}:text-is("${OtherProceedingsContent.errorMessage}")`,
      1,
    );
    await page.click(radioIds.yes);
    await page
      .getByRole("button", {
        name: OtherProceedingsContent.addNew,
        exact: true,
      })
      .click();
    await page
      .getByRole("button", {
        name: OtherProceedingsContent.continue,
        exact: true,
      })
      .click();
    await Helpers.checkVisibleAndPresent(
      page,
      `${Selectors.GovukErrorMessage}:text-is("${OtherProceedingsContent.errorTypeOfCase}")`,
      1,
    );
    await Helpers.checkVisibleAndPresent(
      page,
      `${Selectors.GovukErrorMessage}:text-is("${OtherProceedingsContent.errorOtherDetails}")`,
      1,
    );
    // Remove the created proceeding so that you avoid the invalid error message
    // Without removing the new proceeding, you can't go on to select No or Don't Know
    // FPET-1151
    await page
      .getByRole("button", {
        name: OtherProceedingsContent.remove,
        exact: true,
      })
      .click();
    await page
      .locator(inputIds.modalSelector)
      .getByRole("button", {
        name: OtherProceedingsContent.remove,
        exact: true,
      })
      .click();
    // This timeout is needed because, otherwise, the IDs are 1-indexed because proceeding was created to soon after removing the first.
    await page.waitForTimeout(5000);
  }

  private static async fillInFields({
    page,
    otherProceedingsRadios,
  }: FillInFieldsOptions): Promise<void> {
    switch (otherProceedingsRadios) {
      case "Yes":
        await page.click(radioIds.yes);
        await page
          .getByRole("button", {
            name: OtherProceedingsContent.addNew,
            exact: true,
          })
          .click();
        await this.checkFormLoads(page);
        await page.fill(
          `${inputIds.nameOfCourt}`,
          OtherProceedingsContent.exampleNameOfCourt,
        );
        await page.fill(
          `${inputIds.caseNumber}`,
          OtherProceedingsContent.exampleCaseNumber,
        );
        await page.fill(
          `${inputIds.typeOfCase}`,
          OtherProceedingsContent.exampleTypeOfCase,
        );
        await page.fill(
          `${inputIds.anyOtherDetails}`,
          OtherProceedingsContent.exampleOtherDetails,
        );
        const fileInput = page.locator(`${inputIds.uploadRelevantOrder}`);
        await page.waitForTimeout(6000);
        await fileInput.setInputFiles(config.testPdfFile);
        await page.waitForSelector(
          `${Selectors.GovukErrorMessage}:text-is("${OtherProceedingsContent.uploading}")`,
          { state: "hidden" },
        );
        await page
          .getByRole("button", {
            name: OtherProceedingsContent.continue,
            exact: true,
          })
          .click();
        break;
      case "No":
        await page.click(radioIds.no);
        await page
          .getByRole("button", {
            name: OtherProceedingsContent.continue,
            exact: true,
          })
          .click();
        break;
      case "Don't know":
        await page.click(radioIds.dontKnow);
        await page
          .getByRole("button", {
            name: OtherProceedingsContent.continue,
            exact: true,
          })
          .click();
        break;
      default:
        console.log(
          "Unexpected input for otherProceedingsRadios: ",
          otherProceedingsRadios,
        );
        await page.click(radioIds.dontKnow);
        await page
          .getByRole("button", {
            name: OtherProceedingsContent.continue,
            exact: true,
          })
          .click();
        break;
    }
  }

  private static async checkFormLoads(page: Page): Promise<void> {
    await Helpers.checkGroup(page, 5, OtherProceedingsContent, "formLabel");
  }
}
