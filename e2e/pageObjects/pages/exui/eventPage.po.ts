import { Page, expect, Locator } from "@playwright/test";
import { Selectors } from "../../../common/selectors.js";
import { Base } from "../base.po.js";

// Base page for event pages
export abstract class EventPage extends Base {
  readonly headingText: string;
  readonly pageHeading: Locator;
  readonly familyManHeading: Locator = this.page.locator(Selectors.h2, {
    hasText: "FamilyMan ID",
  });
  readonly caseNumberHeading: Locator = this.page.locator(Selectors.h2, {
    hasText: "Casenumber",
  });
  readonly submitButton: Locator = this.page.getByRole("button", {
    name: "Submit",
  });
  readonly saveAndContinueButton: Locator = this.page.getByRole("button", {
    name: /save and continue/i,
  });
  // this button is only for the submit page when deleting an application
  readonly deleteButton: Locator = this.page.getByRole("button", {
    name: "Delete",
  });
  // this button is only for the submit page when marking a case as restricted
  readonly markCaseAsRestrictedButton: Locator = this.page.getByRole("button", {
    name: "Mark case as restricted",
  });
  readonly closeAndReturnToCaseDetailsButton: Locator = this.page.locator(
    Selectors.button,
    {
      hasText: "Close and Return to case details",
    },
  );
  readonly cancelButton: Locator = this.page.getByRole("button", {
    name: "Cancel",
  })

  protected constructor(page: Page, headingText: string) {
    super(page);
    this.headingText = headingText;
    this.pageHeading = page.getByRole("heading", {
      name: headingText,
      exact: true,
      level: 1,
    });
  }

  async assertPageHeadings(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.familyManHeading).toBeVisible();
    await expect(this.caseNumberHeading).toBeVisible();
  }

  async clickSubmit() {
    await this.submitButton.click();
  }

  async clickSaveAndContinue() {
    await this.saveAndContinueButton.click();
  }

  async clickDelete() {
    await this.deleteButton.click();
  }

  async clickMarkCaseAsRestricted() {
    await this.markCaseAsRestrictedButton.click();
  }

  async clickCloseAndReturnToCaseDetails(): Promise<void> {
    await this.closeAndReturnToCaseDetailsButton.click();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
