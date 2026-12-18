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
    const parent = locator ?? this.page;

    for (const string of stringArray) {
      const element = parent
        .getByText(string, { exact: true })
        .and(this.page.locator(":not(.govuk-visually-hidden)"));

      await expect(element).toBeVisible();
    }
  }

  async assertRadioButtonsVisible(
    group: Locator,
    options: string[],
  ): Promise<void> {
    for (const option of options) {
      await expect(
        group.getByRole("radio", {
          name: option,
          exact: true,
        }),
      ).toBeVisible();
    }
  }
}
