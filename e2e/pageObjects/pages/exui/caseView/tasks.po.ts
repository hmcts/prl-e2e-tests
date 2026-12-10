import { CaseAccessViewPage } from "./caseAccessView.po.js";
import { expect, Locator, Page } from "@playwright/test";
import { ExuiCaseTaskComponent } from "../../../components/exui/exuiCaseTask.component.js";
import { Selectors } from "../../../../common/selectors.js";
import { UserRole } from "../../../../common/types.js";

export class TasksPage extends CaseAccessViewPage {
  readonly heading: Locator = this.page.locator(".govuk-heading-m", {
    hasText: "Active tasks",
  });
  readonly task: ExuiCaseTaskComponent = new ExuiCaseTaskComponent(this.page);

  constructor(page: Page) {
    super(page);
  }

  async goToPage(): Promise<void> {
    const rewind: Locator = this.page.locator(
      ".mat-tab-header-pagination-before:not(.mat-tab-header-pagination-disabled)",
    );
    for (let i = 0; i < 20 && (await rewind.count()); i++) {
      await rewind.click();
    }

    await this.page.getByRole("tab", { name: "Tasks" }).click();
  }

  async assignTaskToMeAndTriggerNextSteps(
    taskName: string,
    nextStepsActionName: string,
    userRole: UserRole,
  ): Promise<void> {
    await this.waitForTask(taskName);
    await this.task.assignTaskToMe(taskName);
    await this.alertBanner.assertTaskAssignedAlert();
    await this.task.assertManageActions(taskName, userRole);
    await this.task.triggerNextSteps(taskName, nextStepsActionName);
  }

  async verifyTaskAndTriggerNextSteps(
    taskName: string,
    nextStepsActionName: string,
    userRole: UserRole,
  ): Promise<void> {
    // considering a WA task that is already assigned to an user
    await this.waitForTask(taskName);
    await this.task.assertManageActions(taskName, userRole);
    await this.task.triggerNextSteps(taskName, nextStepsActionName);
  }

  async waitForTask(taskName: string): Promise<void> {
    // refresh page until the task shows up - there can be some delay
    await expect
      .poll(
        async () => {
          const visible = await this.page
            .locator(Selectors.strong, {
              hasText: taskName,
            })
            .isVisible();
          if (!visible) {
            await this.page.reload();
          }
          return visible;
        },
        {
          // Allow 10s delay before retrying
          intervals: [10_000],
          // Allow up to 2 minutes for it to become visible
          timeout: 120_000,
        },
      )
      .toBeTruthy();
  }

  async waitForTaskToDisappear(taskName: string) {
    // Refresh page until the task disappears - there can be some delay

    await this.page
      .locator(Selectors.h2, {
        hasText: "Active tasks",
      })
      .waitFor();

    await expect
      .poll(
        async () => {
          const visible = await this.page
            .locator(Selectors.strong, {
              hasText: taskName,
            })
            .isVisible();
          if (visible) {
            await this.page.reload();
          }
          return !visible;
        },
        {
          // Allow 10s delay before retrying
          intervals: [10_000],
          // Allow up to a minute for it to disappear
          timeout: 100_000,
        },
      )
      .toBeTruthy();
  }
}
