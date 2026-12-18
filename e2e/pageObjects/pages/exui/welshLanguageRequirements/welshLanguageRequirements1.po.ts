import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.js";
import { Language } from "../../../../common/types.js";
import { PageUtils } from "../../../../utils/page.utils.js";

/** The answers that drive the Welsh language requirements event. */
export interface WelshLanguageRequirementsOptions {
  needDocumentsInWelsh: boolean;
  languageToCompleteApplication: Language;
  doesApplicationNeedTranslating: boolean;
}

export class WelshLanguageRequirements1Page extends EventPage {
  private readonly doesAnyoneWantDocumentsInWelsh: Locator =
    this.page.getByRole("group", {
      name: "Does any person in this case want orders or documents in Welsh? (Optional)",
    });

  private readonly whichLanguageGroup: Locator = this.page.getByRole("group", {
    name: "*Which language are you using to complete this application? (Optional)",
  });

  // only exists if the selected language is English
  private readonly needToBeTranslatedIntoWelshGroup: Locator =
    this.page.getByRole("group", {
      name: "*Does this application need to be translated into Welsh? (Optional)",
    });

  // only exists if the selected language is Welsh
  private readonly needToBeTranslatedIntoEnglishGroup: Locator =
    this.page.getByRole("group", {
      name: "*Does this application need to be translated into English? (Optional)",
    });

  private readonly pageUtils: PageUtils = new PageUtils(this.page);

  constructor(page: Page) {
    super(page, "Welsh language requirements");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
    await this.pageUtils.assertRadioButtonsVisible(
      this.doesAnyoneWantDocumentsInWelsh,
      ["Yes", "No"],
    );
    await this.pageUtils.assertRadioButtonsVisible(this.whichLanguageGroup, [
      "English",
      "Welsh",
    ]);
    await this.pageUtils.assertRadioButtonsVisible(
      this.needToBeTranslatedIntoWelshGroup,
      ["Yes", "No"],
    );
    await expect(this.continueButton).toBeVisible();
    await expect(this.previousButton).toBeVisible();
  }

  async selectWelshLanguageRequirements({
    needDocumentsInWelsh,
    languageToCompleteApplication,
    doesApplicationNeedTranslating,
  }: WelshLanguageRequirementsOptions): Promise<void> {
    if (needDocumentsInWelsh) {
      await this.doesAnyoneWantDocumentsInWelsh
        .getByRole("radio", {
          name: "Yes",
          exact: true,
        })
        .check();
      await this.whichLanguageGroup
        .getByRole("radio", {
          name: languageToCompleteApplication,
          exact: true,
        })
        .check();
      if (languageToCompleteApplication === "English") {
        await this.needToBeTranslatedIntoWelshGroup
          .getByRole("radio", {
            name: doesApplicationNeedTranslating ? "Yes" : "No",
            exact: true,
          })
          .check();
      } else {
        await this.needToBeTranslatedIntoEnglishGroup
          .getByRole("radio", {
            name: doesApplicationNeedTranslating ? "Yes" : "No",
            exact: true,
          })
          .check();
      }
    } else {
      await this.doesAnyoneWantDocumentsInWelsh
        .getByRole("radio", {
          name: "No",
          exact: true,
        })
        .check();
    }
  }
}
