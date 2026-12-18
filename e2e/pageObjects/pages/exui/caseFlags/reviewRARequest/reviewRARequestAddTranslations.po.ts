import { expect, Locator, Page } from "@playwright/test";
import { Base } from "../../../base.po.ts";

interface TranslationDetails {
  otherDescription: string;
  otherDescriptionWelsh: string;
  commentsWelsh: string;
}

// Not a standard event page so don't extend EventPage
export class ReviewRARequestAddTranslationsPage extends Base {
  private readonly eventHeading: Locator = this.page.getByRole("heading", {
    name: "Review RA Request",
  });
  private readonly pageHeading: Locator = this.page.getByText(
    "Add translations to flag",
    { exact: true },
  );
  private readonly instruction: Locator = this.page.getByText(
    "Write translation for flag description or comments in the boxes provided.",
  );
  private readonly flagCommentsInput: Locator =
    this.page.locator("#flagComment");
  private readonly flagCommentsWelshInput: Locator = this.page.locator(
    "#flagComment_cy",
  );
  private readonly reasonForChangeInput: Locator = this.page.locator("#flagUpdateComment");
  private readonly reasonForChangeWelshInput: Locator =
    this.page.locator("#flagUpdateComment_cy");

  constructor(page: Page) {
    super(page);
  }

  async assertPageContents(): Promise<void> {
    await expect(this.eventHeading).toBeVisible();
    await expect(this.pageHeading).toBeVisible();
    await expect(this.instruction).toBeVisible();
    await expect(this.flagCommentsInput).toBeVisible();
    await expect(this.flagCommentsWelshInput).toBeVisible();
    await expect(this.reasonForChangeInput).toBeVisible();
    await expect(this.reasonForChangeWelshInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
    await expect(this.previousButton).toBeVisible();
  }

  async fillInFields({
                       otherDescription,
                       otherDescriptionWelsh,
                       commentsWelsh,
                     }: TranslationDetails): Promise<void> {
    await this.flagCommentsWelshInput.fill(commentsWelsh);
    await this.reasonForChangeInput.fill(otherDescription);
    await this.reasonForChangeWelshInput.fill(otherDescriptionWelsh);
  }
}