import { expect, Locator, Page } from "@playwright/test";

// Utils class for generic page helper methods
export class PageUtils {
  constructor(private page: Page) {}

  async assertMultipleButtons(
    buttonName: string,
    count: number,
  ): Promise<void> {
    const buttonLocator: Locator = this.page.getByRole("button", {
      name: buttonName,
    });
    await expect(buttonLocator).toHaveCount(count);
  }

  async assertStrings(stringArray: string[], locator?: Locator): Promise<void> {
    for (const string of stringArray) {
      // use locator if more specificity is needed
      if (locator) {
        await expect(locator.getByText(string, { exact: true })).toBeVisible();
      } else {
        await expect(
          this.page.getByText(string, { exact: true }),
        ).toBeVisible();
      }
    }
  }

  async assertRadioButtonsVisible(
    group: Locator,
    options: string[]
  ): Promise<void> {
    for (const option of options) {
      await expect(
        group.getByRole("radio", {
          name: option,
          exact: true,
        })
      ).toBeVisible();
    }
  }
}
