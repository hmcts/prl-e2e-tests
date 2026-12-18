import { EventPage } from "../eventPage.po.js";
import { expect, Locator, Page } from "@playwright/test";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SendAndReplyToMessages1Page extends EventPage {
  private readonly doYouWantToReplyToAMessageGroup: Locator =
    this.page.getByRole("group", {
      name: "Do you want to send or reply to a message?",
    });

  private readonly replyMessageDropdown: Locator = this.page.getByLabel(
    "Select a message to reply to",
  );

  private readonly pageUtils: PageUtils = new PageUtils(this.page);

  constructor(page: Page) {
    super(page, "Send and reply to messages");
  }

  async assertPageContents(): Promise<void> {
    await this.assertPageHeadings();
    await this.pageUtils.assertRadioButtonsVisible(
      this.doYouWantToReplyToAMessageGroup,
      ["Send a message", "Reply to a message"],
    );
    await expect(this.continueButton).toBeVisible();
    await expect(this.previousButton).toBeVisible();
  }

  async selectSend(): Promise<void> {
    await this.doYouWantToReplyToAMessageGroup
      .getByRole("radio", {
        name: "Send a message",
        exact: true,
      })
      .check();
  }

  async selectReply(): Promise<void> {
    await this.doYouWantToReplyToAMessageGroup
      .getByRole("radio", {
        name: "Reply to a message",
        exact: true,
      })
      .check();
    await this.replyMessageDropdown.selectOption({ index: 1 });
  }
}
