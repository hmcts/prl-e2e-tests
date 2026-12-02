import config from "../../../../utils/config.utils.ts";
import { test } from "../../../fixtures.ts";
import {
  C100SendAndReplyToMessagesScenarios,
  FL401SendAndReplyToMessagesScenarios,
} from "../../../../testData/ui/sendAndReplyToMessages.ts";
import { CaseWorkerPagesGroup } from "../../../../pageObjects/roleBasedGroupedPages/caseWorkerPages.ts";
import { JudgePagesGroup } from "../../../../pageObjects/roleBasedGroupedPages/judgePages.ts";
import { LegalAdvisorPagesGroup } from "../../../../pageObjects/roleBasedGroupedPages/legalAdvisorPages.ts";
import { TasksPage } from "../../../../pageObjects/pages/exui/caseView/tasks.po.ts";

// -------------------------------
// C100 CASE TYPE: Send and reply for judges
// -------------------------------
test.describe("C100 Send & Reply to messages scenarios", () => {
  let caseRef: string;

  test.beforeEach(
    async ({ caseWorker, manageCasesEventUtils, navigationUtils }) => {
      caseRef = (await manageCasesEventUtils.submitTSSolicitorCase("C100"))
        .caseRef;
      await manageCasesEventUtils.issueAndSendToLocalCourt(caseRef);
      await navigationUtils.goToCase(
        caseWorker.page,
        config.manageCasesBaseURLCase,
        caseRef,
      );
      console.log(" >>>>>   CASE NUMBER HEREEE:    ", caseRef);
    },
  );

  C100SendAndReplyToMessagesScenarios.forEach((scenario) => {
    const {
      isJudge,
      judgeOrLegalAdviserName,
      judgeOrLegalAdviserEmail,
      respondToMessage,
      snapshotPath,
      sendSnapshotName,
      replySnapshotName,
    } = scenario;

    test(`Complete C100 send and reply messages event between court admin and judge with : response=${respondToMessage}. 
  @regression @accessibility @nightly`, async ({
      caseWorker,
      judge,
      navigationUtils,
    }) => {
      await sendMessageToJudgeOrLegalAdvisorJourney(
        caseWorker,
        caseRef,
        isJudge,
        judgeOrLegalAdviserName,
        judgeOrLegalAdviserEmail,
        snapshotPath,
        sendSnapshotName,
      );

      await navigationUtils.goToCase(
        judge.page,
        config.manageCasesBaseURLCase,
        caseRef,
        "summary",
      );

      await replyToCourtAdminJourney(
        "C100",
        isJudge,
        judge,
        caseRef,
        respondToMessage,
        judgeOrLegalAdviserName,
        snapshotPath,
        replySnapshotName,
      );
    });
  });
});

// -------------------------------
// FL401 CASE TYPE:Send and reply for Legal Advisors
// -------------------------------
test.describe("FL401 Send & Reply to messages scenarios", () => {
  let caseRef: string;

  test.beforeEach(
    async ({ caseWorker, manageCasesEventUtils, navigationUtils }) => {
      caseRef = (await manageCasesEventUtils.submitTSSolicitorCase("FL401"))
        .caseRef;
      await navigationUtils.goToCase(
        caseWorker.page,
        config.manageCasesBaseURLCase,
        caseRef,
      );
    },
  );

  FL401SendAndReplyToMessagesScenarios.forEach((scenario) => {
    const {
      isJudge,
      judgeOrLegalAdviserName,
      judgeOrLegalAdviserEmail,
      respondToMessage,
      snapshotPath,
      sendSnapshotName,
      replySnapshotName,
    } = scenario;

    test(`Complete FL401 send and reply messages event between court admin and legal advisor with : response=${respondToMessage}. 
  @regression @accessibility @nightly`, async ({
      caseWorker,
      legalAdvisor,
      navigationUtils,
    }) => {
      await sendMessageToJudgeOrLegalAdvisorJourney(
        caseWorker,
        caseRef,
        isJudge,
        judgeOrLegalAdviserName,
        judgeOrLegalAdviserEmail,
        snapshotPath,
        sendSnapshotName,
      );

      await navigationUtils.goToCase(
        legalAdvisor.page,
        config.manageCasesBaseURLCase,
        caseRef,
        "summary",
      );

      await replyToCourtAdminJourney(
        "FL401",
        isJudge,
        legalAdvisor,
        caseRef,
        respondToMessage,
        judgeOrLegalAdviserName,
        snapshotPath,
        replySnapshotName,
      );
    });
  });
});

/**
 * Sending message to judge or legal advisor as a court admin
 */
async function sendMessageToJudgeOrLegalAdvisorJourney(
  caseWorker: CaseWorkerPagesGroup,
  caseNumber: string,
  isJudge: boolean,
  judgeOrLegalAdviserName: string,
  judgeOrLegalAdviserEmail: string,
  snapshotPath: string[],
  sendSnapshotName: string,
) {
  const { sendAndReplyToMessages, summaryPage, tasksPage } = caseWorker;

  await summaryPage.chooseEventFromDropdown("Send and reply to messages");
  await sendAndReplyToMessages.sendAndReplyToMessages1Page.assertPageContents();
  // TODO Disabled pending ticket FPET:1211
  //await sendAndReplyToMessages.sendAndReplyToMessages1Page.verifyAccessibility();
  await sendAndReplyToMessages.sendAndReplyToMessages1Page.selectSend();
  await sendAndReplyToMessages.sendAndReplyToMessages1Page.clickContinue();

  await sendAndReplyToMessages.sendAndReplyToMessages2page.assertPageContents();
  await sendAndReplyToMessages.sendAndReplyToMessages2page.verifyAccessibility();
  await sendAndReplyToMessages.sendAndReplyToMessages2page.selectJudgeOrLegalAdviser(
    isJudge,
    judgeOrLegalAdviserName,
    judgeOrLegalAdviserEmail,
  );
  await sendAndReplyToMessages.sendAndReplyToMessages2page.clickContinue();

  await sendAndReplyToMessages.sendAndReplyToMessages3Page.assertPageContents();
  await sendAndReplyToMessages.sendAndReplyToMessages3Page.verifyAccessibility();
  await sendAndReplyToMessages.sendAndReplyToMessages3Page.enterMessage();
  await sendAndReplyToMessages.sendAndReplyToMessages3Page.clickContinue();

  await sendAndReplyToMessages.sendAndReplyToMessagesSubmitPage.assertPageContents(
    snapshotPath,
    sendSnapshotName,
  );
  await sendAndReplyToMessages.sendAndReplyToMessagesSubmitPage.clickSaveAndContinue();
  // TODO Disabled pending ticket FPET:1211
  //await sendAndReplyToMessages.sendAndReplyToMessagesSubmitPage.verifyAccessibility();

  await summaryPage.alertBanner.assertEventAlert(
    caseNumber,
    "Send and reply to messages",
  );
}

/**
 * Replying message to court admin as a judge or legal advisor
 */
async function replyToCourtAdminJourney(
  caseType: string,
  isJudge: boolean,
  actor: JudgePagesGroup | LegalAdvisorPagesGroup,
  caseNumber: string,
  respondToMessage: boolean,
  judgeOrLegalAdviserName: string,
  snapshotPath: string[],
  replySnapshotName: string,
) {
  const { sendAndReplyToMessages, summaryPage, tasksPage } = actor;

  // replying to the message via WA task
  await actor.tasksPage.goToPage();
  await actor.tasksPage.verifyTaskAndTriggerNextSteps(
    "Reply to the Message From PRL Swansea HCA      Subject: Test Message",
    "Reply to Message",
    "judge",
  );


  //await summaryPage.chooseEventFromDropdown("Send and reply to messages");

  //await sendAndReplyToMessages.sendAndReplyToMessages1Page.assertPageContents();
  // TODO Disabled pending ticket FPET:1211
  //await sendAndReplyToMessages.sendAndReplyToMessages1Page.verifyAccessibility();
  // await sendAndReplyToMessages.sendAndReplyToMessages1Page.selectReply();
  // await sendAndReplyToMessages.sendAndReplyToMessages1Page.clickContinue();

  await sendAndReplyToMessages.sendAndReplyToMessages4Page.assertPageContents(
    isJudge,
    judgeOrLegalAdviserName,
    caseType,
  );
  // TODO Disabled pending ticket FPET:1211
  //await sendAndReplyToMessages.sendAndReplyToMessages4Page.verifyAccessibility();
  await sendAndReplyToMessages.sendAndReplyToMessages4Page.respondToMessage(
    respondToMessage,
  );
  await sendAndReplyToMessages.sendAndReplyToMessages4Page.clickContinue();

  if (respondToMessage) {
    await sendAndReplyToMessages.sendAndReplyToMessages5Page.assertPageContents(
      isJudge,
      judgeOrLegalAdviserName,
      caseType,
    );
    // TODO Disabled pending ticket FPET:1211
    //await sendAndReplyToMessages.sendAndReplyToMessages5Page.verifyAccessibility();
    await sendAndReplyToMessages.sendAndReplyToMessages5Page.replyMessageContent();
    await sendAndReplyToMessages.sendAndReplyToMessages5Page.clickContinue();
  }

  await sendAndReplyToMessages.sendAndReplyToMessagesSubmitPage.assertPageContents(
    snapshotPath,
    replySnapshotName,
  );
  await sendAndReplyToMessages.sendAndReplyToMessagesSubmitPage.clickSaveAndContinue();

  if (respondToMessage) {
    await sendAndReplyToMessages.sendAndReplyToMessagesConfirmPage.assertPageContents();
    // TODO Disabled pending ticket FPET:1211
    //await sendAndReplyToMessages.sendAndReplyToMessagesConfirmPage.verifyAccessibility();
    await sendAndReplyToMessages.sendAndReplyToMessagesConfirmPage.clickCloseAndReturnToCaseDetails();
  }

  await summaryPage.alertBanner.assertEventAlert(
    caseNumber,
    "Send and reply to messages",
  );
}
