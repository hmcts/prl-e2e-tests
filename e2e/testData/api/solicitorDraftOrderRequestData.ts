export const SolicitorDraftParentalResponsibilityOrderData = {
  data: {
    draftOrderOptions: "draftAnOrder",
    caseTypeOfApplication: "C100",
    createSelectOrderOptions: "parentalResponsibility",
    daOrderForCaCase: "No",
    isTheOrderByConsent: "Yes",
    wasTheOrderApprovedAtHearing: "No",
    judgeOrMagistrateTitle: "herHonourJudge",
    judgeOrMagistratesLastName: "Test Judge Name",
    justiceLegalAdviserFullName: "Test Legal Adviser Name",
    dateOrderMade: "2026-07-20",
    isTheOrderAboutAllChildren: "Yes",
    recitalsOrPreamble: "Test preamble",
    orderDirections: "Test directions",
    parentName: "Test parent name",
    previewOrderDocWelsh:
      process.env.MANAGE_CASES_TEST_ENV === "demo"
        ? {
            document_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/48f043c8-ec55-4aca-9f46-e37c8342f0b6",
            document_binary_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/48f043c8-ec55-4aca-9f46-e37c8342f0b6/binary",
            document_filename:
              "Welsh_Parental_Responsibility_Order_C45A_draft.pdf",
          }
        : {
            document_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/6bcf3b48-8bd1-424d-be3d-80063c3bdcab",
            document_binary_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/6bcf3b48-8bd1-424d-be3d-80063c3bdcab/binary",
            document_filename:
              "Welsh_Parental_Responsibility_Order_C45A_draft.pdf",
          },
    previewOrderDoc:
      process.env.MANAGE_CASES_TEST_ENV === "demo"
        ? {
            document_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/d450f2d5-dbac-4fe5-8288-5698c68f6166",
            document_binary_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/d450f2d5-dbac-4fe5-8288-5698c68f6166/binary",
            document_filename: "Parental_Responsibility_Order_C45A_draft.pdf",
          }
        : {
            document_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/65d45732-1385-4b7d-806b-7134f1392539",
            document_binary_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/65d45732-1385-4b7d-806b-7134f1392539/binary",
            document_filename: "Parental_Responsibility_Order_C45A_draft.pdf",
          },
  },
};

export const SolicitorDraftNonMolestationOrderData = {
  data: {
    draftOrderOptions: "draftAnOrder",
    caseTypeOfApplication: "FL401",
    createSelectOrderOptions: "nonMolestation",
    isTheOrderByConsent: "Yes",
    wasTheOrderApprovedAtHearing: "No",
    judgeOrMagistrateTitle: "herHonourJudge",
    judgeOrMagistratesLastName: "Test Judge Name",
    justiceLegalAdviserFullName: "Test Legal Adviser Name",
    dateOrderMade: "2026-07-20",
    isTheOrderAboutChildren: "No",
    recitalsOrPreamble: "Test preamble",
    orderDirections: "Test directions",
    fl404CustomFields: {
      fl404bMentionedProperty: "Yes",
      fl404bAddressOfProperty: "Test property address",
      orderEndDateAndTimeOptions: "noEndDate",
      fl404bCostOfApplication: "Test",
      fl404bIsNoticeGiven: "WithNotice",
      fl404bDateAndTimeOfNextHearing: "",
      fl404bRespondentNotToThreat: ["respondentNotToThreat"],
    },
    hasJudgeProvidedHearingDetails: "No",
    previewOrderDocWelsh:
      process.env.MANAGE_CASES_TEST_ENV === "demo"
        ? {
            document_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/bccebea7-ab65-407a-9597-89ea07c4b68b",
            document_binary_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/bccebea7-ab65-407a-9597-89ea07c4b68b/binary",
            document_filename: "welsh_non_molestation_order_fl404a_draft.pdf",
          }
        : {
            document_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/155b0305-f112-45a7-94cd-afb1aa0a4678",
            document_binary_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/155b0305-f112-45a7-94cd-afb1aa0a4678/binary",
            document_filename: "welsh_non_molestation_order_fl404a_draft.pdf",
          },
    previewOrderDoc:
      process.env.MANAGE_CASES_TEST_ENV === "demo"
        ? {
            document_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/213dfee3-04bc-4ce3-815c-04d61c295c61",
            document_binary_url:
              "http://dm-store-demo.service.core-compute-demo.internal/documents/213dfee3-04bc-4ce3-815c-04d61c295c61/binary",
            document_filename: "non_molestation_order_fl404a_draft.pdf",
          }
        : {
            document_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/a117004b-60c8-4749-9cc1-5d6ec9036d81",
            document_binary_url:
              "http://dm-store-aat.service.core-compute-aat.internal/documents/a117004b-60c8-4749-9cc1-5d6ec9036d81/binary",
            document_filename: "non_molestation_order_fl404a_draft.pdf",
          },
  },
};
