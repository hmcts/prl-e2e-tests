import { Helpers } from "../../../../common/helpers.ts";
import { Page } from "@playwright/test";
import { DummyChildDetailsRevised1Page } from "../../../../pages/manageCases/createCase/C100/dummyCase/dummyChildDetailsRevised1Page.ts";
import { ChildDetailsRevised2Content } from "../../../../fixtures/manageCases/createCase/C100/childDetails/childDetailsRevised2Content.ts";
import { ChildDetailsSubmitPageContent } from "../../../../fixtures/manageCases/createCase/C100/childDetails/childDetailsSubmitPageContent.ts";

export class DummyC100ChildDetails {
  public static async dummyC100ChildDetails(page: Page): Promise<void> {
    await Helpers.selectSolicitorEvent(page, "Child details");
    await DummyChildDetailsRevised1Page.dummyChildDetailsRevised1Page(page);
    await page
      .getByRole("button", {
        name: ChildDetailsRevised2Content.continue,
        exact: true,
      })
      .click();
    await page
      .getByRole("button", {
        name: ChildDetailsSubmitPageContent.continue,
        exact: true,
      })
      .click();
  }
}
