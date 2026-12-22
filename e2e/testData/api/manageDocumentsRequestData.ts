export interface Document {
  fileName: string;
  docStoreId: string;
  documentCode: string;
  documentLabel: string;
}

type DocumentType =
  | "applicantApplication"
  | "medicalReport"
  | "otherWitnessStatement";
type DocumentMap = Record<DocumentType, Document>;

const DOC_STORE_IDS: Record<DocumentType, Record<"aat" | "demo", string>> = {
  applicantApplication: {
    aat: "7e1e3e31-f8c1-4f4c-851a-0145291b47ac",
    demo: "d450f2d5-dbac-4fe5-8288-5698c68f6166",
  },
  medicalReport: {
    aat: "ab0caed5-af41-4014-a4b2-6c7af6b2206f",
    demo: "87def36d-0b9f-4374-a633-e40f46a35e94",
  },
  otherWitnessStatement: {
    aat: "ad253cbf-75ae-450a-84b6-413954c3a2be",
    demo: "7f5c19a9-9613-4b84-b6c3-25b3752df5d8",
  },
};

export const DOCUMENTS: DocumentMap = {
  applicantApplication: {
    fileName: "applicant_application.docx",
    docStoreId: getDocStoreId("applicantApplication"),
    documentCode: "applicantApplication",
    documentLabel: "Applicant application",
  },
  medicalReport: {
    fileName: "Medical report.docx",
    docStoreId: getDocStoreId("medicalReport"),
    documentCode: "medicalReports",
    documentLabel: "Medical reports",
  },
  otherWitnessStatement: {
    fileName: "other_witness_statement.docx",
    docStoreId: getDocStoreId("otherWitnessStatement"),
    documentCode: "otherWitnessStatements",
    documentLabel: "Other witness statements",
  },
};

function getDocStoreId(documentType: DocumentType): string {
  const environment = process.env.MANAGE_CASES_TEST_ENV as string;
  return DOC_STORE_IDS[documentType][environment];
}
