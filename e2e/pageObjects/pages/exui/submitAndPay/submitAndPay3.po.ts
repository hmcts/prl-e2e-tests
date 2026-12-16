import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.ts";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SubmitAndPayPage3 extends EventPage {
  readonly pageUtils: PageUtils = new PageUtils(this.page);

  readonly paragraphs: string[] = [
    "Has the applicant applied for Help with Fees?"
  ];

  readonly labels: string[] =
    ["Yes", "No"];

  readonly yesRadio: Locator = this.page.getByRole("radio", {
    name: this.labels[0],
  });

  readonly noRadio: Locator = this.page.getByRole("radio", {
    name: this.labels[1],
  });

  constructor(page: Page) {
    super(page, "Submit and pay");
  }

  async assertPageContents(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await this.pageUtils.assertStrings(this.paragraphs);
    await this.pageUtils.assertStrings(this.labels);
    await expect(this.yesRadio).toBeVisible();
    await expect(this.noRadio).toBeVisible();
    await expect(this.previousButton).toBeVisible()
    await expect(this.continueButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();
  }

  async selectHelpWithFees(option: "Yes" | "No"): Promise<void> {
    if (option === "Yes") {
      await this.yesRadio.click();
    } else if (option === "No") {
      await this.noRadio.click();
    }
  }
}
