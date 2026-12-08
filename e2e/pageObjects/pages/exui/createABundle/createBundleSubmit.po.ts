import { EventPage } from "../eventPage.po.js";
import { Locator, Page } from "@playwright/test";

export class CreateBundleSubmitPage extends EventPage {
  private readonly createBundleButton: Locator = this.page.getByRole("button", {
    name: "Create Bundle",
    exact: true,
  });

  constructor(page: Page) {
    super(page, "Create a bundle");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
  }

  async clickCreateBundle(): Promise<void> {
    await this.createBundleButton.click();
  }
}
