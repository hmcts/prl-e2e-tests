import { EventPage } from "../eventPage.po.js";
import { expect, Locator, Page } from "@playwright/test";

export class SendAndReplyToMessages3Page extends EventPage {
  private readonly messageLabel: Locator = this.page.getByText(
    "Enter your message",
    {
      exact: true,
    },
  );

  private readonly messageHint: Locator = this.page.getByText(
    "Explain what you're requesting and why. Include answers and decisions you need.",
    { exact: true },
  );

  private readonly messageContentTextArea: Locator = this.page.getByLabel(
    "Enter your message",
    { exact: true },
  );

  constructor(page: Page) {
    super(page, "Send and reply to messages");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
    await expect(this.messageLabel).toBeVisible();
    await expect(this.messageHint).toBeVisible();
    await expect(this.continueButton).toBeVisible();
    await expect(this.previousButton).toBeVisible();
  }

  async enterMessage() {
    await this.messageContentTextArea.fill("Test message content");
  }
}
