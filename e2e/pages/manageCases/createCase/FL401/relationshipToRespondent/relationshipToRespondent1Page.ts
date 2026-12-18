import { Page } from "@playwright/test";
import { Selectors } from "../../../../../common/selectors.ts";
import { RelationshipToRespondent1Content } from "../../../../../fixtures/manageCases/createCase/FL401/relationshipToRespondent/relationshipToRespondent1Content.ts";
import { Helpers } from "../../../../../common/helpers.ts";
import { AxeUtils } from "@hmcts/playwright-common";

const respondentRelationshipSelector =
  "#respondentRelationObject_applicantRelationship-";

export type fl401RelationshipToRespondent =
  | "marriedOrCivil"
  | "formerlyMarriedOrCivil"
  | "engagedOrProposed"
  | "formerlyEngagedOrProposed"
  | "liveTogether"
  | "foremerlyLivedTogether"
  | "bfGfOrPartnerNotLivedTogether"
  | "formerBfGfOrPartnerNotLivedTogether"
  | "noneOfTheAbove";

interface relationshipToRespondent1PageOptions {
  page: Page;
  accessibilityTest: boolean;
  errorMessaging: boolean;
  relationshipToRespondent: fl401RelationshipToRespondent;
}

interface checkPageLoadsOptions {
  page: Page;
  accessibilityTest: boolean;
}

interface fillInFieldsOptions {
  page: Page;
  relationshipToRespondent: fl401RelationshipToRespondent;
}

export class RelationshipToRespondent1Page {
  public static async relationshipToRespondent1Page({
    page,
    accessibilityTest,
    errorMessaging,
    relationshipToRespondent,
  }: relationshipToRespondent1PageOptions): Promise<void> {
    await this.checkPageLoads({
      page: page,
      accessibilityTest: accessibilityTest,
    });
    if (errorMessaging) {
      await this.checkErrorMessaging(page);
    }
    await this.fillInFields({
      page: page,
      relationshipToRespondent: relationshipToRespondent,
    });
  }

  private static async checkPageLoads({
    page,
    accessibilityTest,
  }: checkPageLoadsOptions): Promise<void> {
    await page.waitForSelector(
      `${Selectors.GovukHeadingL}:text-is("${RelationshipToRespondent1Content.pageTitle}")`,
    );
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.p}:text-is("${RelationshipToRespondent1Content.p1}")`,
        1,
      ),
      Helpers.checkGroup(
        page,
        10,
        RelationshipToRespondent1Content,
        "formLabel",
      ),
    ]);
    if (accessibilityTest) {
      await new AxeUtils(page).audit();
    }
  }

  private static async checkErrorMessaging(page: Page): Promise<void> {
    await page
      .getByRole("button", {
        name: RelationshipToRespondent1Content.continue,
        exact: true,
      })
      .click();
    await Promise.all([
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorSummaryTitle}:text-is("${RelationshipToRespondent1Content.errorSummaryTitle}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorValidation}:text-is("${RelationshipToRespondent1Content.errorValidation}")`,
        1,
      ),
      Helpers.checkVisibleAndPresent(
        page,
        `${Selectors.GovukErrorMessage}:text-is("${RelationshipToRespondent1Content.errorMessage}")`,
        1,
      ),
    ]);
  }

  private static async fillInFields({
    page,
    relationshipToRespondent,
  }: fillInFieldsOptions): Promise<void> {
    await page.click(
      `${respondentRelationshipSelector}${relationshipToRespondent}`,
    );
    await page
      .getByRole("button", {
        name: RelationshipToRespondent1Content.continue,
        exact: true,
      })
      .click();
  }
}
