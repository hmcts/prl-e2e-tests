import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.ts";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SubmitAndPaySubmitPage extends EventPage {
  readonly pageUtils: PageUtils = new PageUtils(this.page);

  readonly paragraphs: string[] = [
    "Check the information below carefully.",
    "Has the applicant applied for Help with Fees?",
  ];

  readonly changeButton: Locator = this.page.getByRole("link")
    .getByText("Change", { exact: true });

  readonly cancelButton: Locator = this.page.getByRole("link", {
    name: "Cancel", exact: true,
  });

  constructor(page: Page) {
    super(page, "Submit and pay");
  }

  async assertPageContents(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await this.pageUtils.assertStrings(this.paragraphs);
    await expect(this.changeButton).toBeVisible();
    await expect(this.previousButton).toBeVisible()
    await expect(this.submitButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }
}
