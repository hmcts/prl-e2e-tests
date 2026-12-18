import { Page } from "@playwright/test";
import { CheckYourAnswersPage } from "../checkYourAnswers.po.ts";
import { CommonStaticText } from "../../../../common/commonStaticText.ts";

export class SubmitAndPaySubmitPage extends CheckYourAnswersPage {

  constructor(page: Page) {
    super(page, "Submit and pay", CommonStaticText.submit);
  }
}
