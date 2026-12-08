import { EventPage } from "../eventPage.po.js";
import { expect, Locator, Page } from "@playwright/test";
import { CommonStaticText } from "../../../../common/commonStaticText.js";

export class Fl401AddCaseNumber1Page extends EventPage {
  readonly familyManNumberInput: Locator = this.page.locator(
    "#familymanCaseNumber",
  );
  readonly formLabel: Locator = this.page.getByText(
    "FamilyMan case number (Optional)",
    { exact: true },
  );
  readonly continueButton: Locator = this.page.getByRole("button", {
    name: CommonStaticText.continue,
    exact: true,
  });

  constructor(page: Page) {
    super(page, "Add case number");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
    await expect(this.formLabel).toBeVisible();
    await expect(this.continueButton).toBeVisible();
    await expect(this.previousButton).toBeVisible();
  }

  async fillInFields(familyManNumber: string): Promise<void> {
    await this.familyManNumberInput.fill(familyManNumber);
  }
}
