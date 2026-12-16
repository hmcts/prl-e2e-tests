import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.ts";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SubmitAndPayPage2 extends EventPage {
  readonly pageUtils: PageUtils = new PageUtils(this.page);

  readonly subHeading: Locator = this.page.getByRole("heading", {
    name: "Declaration",
  });
  readonly paragraphs: string[] = [
    "I understand that proceedings for contempt of court may be brought against anyone who makes, or causes to be made, " +
      "a false statement in a document verified by a statement of truth without an honest belief in its truth.",
    "The applicant believes that the facts stated in this form and any continuation sheets are true. " +
      "AAT Solicitor is authorised by the applicant to sign this statement.",
  ];

  readonly formHints: string[] = [
    "This option should only be selected if the legal representative is signing the form on behalf of the applicant.",
  ];

  readonly labelText: string = "I agree with this statement";

  readonly checkbox: Locator = this.page.getByRole("checkbox", {
    name: this.labelText,
  });

  readonly checkboxLabel: Locator = this.page.getByLabel(this.labelText);

  readonly hiddenHeadings: string[] = [
    "Next step - Submit the application",
    "If the applicant has applied for Help with Fees, you should continue to process their application online.",
    "You will still have to pay the fee. You can apply for a refund by contacting the court and providing the " +
    "applicant's Help with Fees reference.",
    "Application fee due to be paid",
    "Final checks",
    "C100 draft",
  ];

  readonly hiddenParagraphs: string[] = [
    "After you have submitted your application, you will be asked to pay the application fee.",
    "Download and check the application before you proceed. Make sure that all details are correct.",
  ];

  readonly formLabels: string[] = [
    "Draft Document",
    "Draft Document (Welsh)",
  ];

  readonly links: string[] = [
    "Draft_C100_application.pdf",
    "Draft_C100_application_welsh.pdf",
  ];

  constructor(page: Page) {
    super(page, "Submit and pay");
  }

  async assertPageContents(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.subHeading).toBeVisible();
    await this.pageUtils.assertStrings(this.paragraphs);
    await this.pageUtils.assertStrings(this.formHints);
    await expect(this.previousButton).toBeVisible();
    await expect(this.continueButton).toBeVisible();
    await expect(this.cancelButton).toBeVisible();

    if(await this.checkbox.isChecked()) {
      await this.pageUtils.assertStrings(this.hiddenHeadings);
      await this.pageUtils.assertStrings(this.hiddenParagraphs);
      await this.pageUtils.assertStrings(this.formLabels);
      await this.pageUtils.assertStrings(this.links);
    }
  }

  async selectIAgree(): Promise<void> {
    await this.checkbox.check();
  }
}
