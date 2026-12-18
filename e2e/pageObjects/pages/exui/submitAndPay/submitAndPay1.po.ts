import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.ts";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SubmitAndPayPage1 extends EventPage {
  readonly pageUtils: PageUtils = new PageUtils(this.page);

  readonly subHeading: Locator = this.page.getByRole("heading", {
    name: "Confidentiality Statement",
  });
  readonly subHeading2: Locator = this.page.getByRole("heading", {
    name: "Confidentiality checks",
  });

  readonly confidentialityDisclaimer: Locator = this.page.locator(
    "#confidentialityChecksText",
  );

  readonly paragraphs: string[] = [
    "Ensure that no private information has been disclosed in the application.",
    "Check:",
    "The court staff will not be able to make these checks and will not be able to prevent any accidental disclosure of private information.",
  ];

  readonly listItems: string[] = [
    "any documents you complete now",
    "any documents you complete in the future",
    "documents received from other people, such as financial statements",
  ];
  readonly labelText: string =
    "I have checked the application to ensure private information has not been disclosed.";

  readonly checkbox: Locator = this.page.getByRole("checkbox", {
    name: this.labelText,
  });

  readonly checkboxLabel: Locator = this.page.getByLabel(this.labelText);

  constructor(page: Page) {
    super(page, "Submit and pay");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
    await expect(this.subHeading).toBeVisible();
    await expect(this.subHeading2).toBeVisible();
    await this.pageUtils.assertStrings(
      this.paragraphs,
      this.confidentialityDisclaimer
    );
    await this.pageUtils.assertStrings(
      this.listItems,
      this.confidentialityDisclaimer,
    );
    await expect(this.previousButton).toBeVisible();
    await expect(this.continueButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async selectConfidentialityDisclaimer(): Promise<void> {
    await this.checkbox.check();
  }
}
