import { expect, Locator, Page } from "@playwright/test";
import { EventPage } from "../eventPage.po.ts";
import { PageUtils } from "../../../../utils/page.utils.js";

export class SubmitAndPayConfirmPage extends EventPage {
  readonly pageUtils: PageUtils = new PageUtils(this.page);

  readonly headings: string[] = [
    "Parhau i dalu" + "Continue to payment",
    "Beth fydd yn digwydd nesaf" + "What happens next",
  ];

  readonly paragraphs: string[] = [
    "Bydd yr achos nawr yn dangos fel Ar y Gweill yn eich rhestr achosion. " +
    "Mae angen i chi fynd i’r tab Cais am Wasanaeth i dalu am eich cais.\n" +
    "The case will now display as Pending in your case list. " +
    "You need to visit Service Request tab to make the payment.",
  ];

  readonly payApplicationFeeButton: Locator = this.page.getByRole("link", {
    name: "Talu ffi’r gwneud cais./Pay the application fee.",
  });

  constructor(page: Page) {
    super(page, "Submit and pay");
  }

  async assertPageContents(): Promise<void> {
    await expect(this.pageHeading).toBeVisible();
    await this.pageUtils.assertStrings(this.headings);
    await this.pageUtils.assertStrings(this.paragraphs);
    await expect(this.payApplicationFeeButton).toBeVisible();
    await expect(this.closeAndReturnToCaseDetailsButton).toBeVisible();
  }
}
