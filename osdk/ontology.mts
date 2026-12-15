import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-omn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCommercialRegistrationEntity = defineObject({
  apiName: "CommercialRegistrationEntity",
  displayName: "Commercial Registration Entity",
  pluralDisplayName: "Commercial Registration Entitys",
  description: "A business entity registered under Invest Easy / MOCIIP with a valid Oman commercial registration number.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commercialRegistrationNumber: str(),
    legalForm: str(),
    registrationDate: ts(),
    isActive: bool(),
    vatinNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTenderProject = defineObject({
  apiName: "TenderProject",
  displayName: "Tender Project",
  pluralDisplayName: "Tender Projects",
  description: "A public-sector procurement project managed through the PTLC / Esnad e-tendering system.",
  primaryKeyPropertyApiName: "projectId",
  titlePropertyApiName: "projectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    projectId: str(),
    tenderNumber: str(),
    projectTitle: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    localContentRequirement: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from Royal Decrees or statutes relevant to market-entry compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    royalDecreeNumber: str(),
    articleNumber: str(),
    statuteTitle: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single check within the seven-check Market-Entry Compliance Governor pipeline.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    priority: int(),
    isHardViolation: bool(),
    lastEvaluatedAt: ts(),
    passRate: dbl(),
    applicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "An application submitted through the Market-Entry LLM Advisor pipeline for compliance assessment.",
  primaryKeyPropertyApiName: "applicationId",
  titlePropertyApiName: "applicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    applicationId: str(),
    applicantEntityId: str(),
    submissionDate: ts(),
    currentPhase: str(),
    governorVerdict: str(),
    requiresApproval: bool(),
    entityId: str(),
    projectId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only record in the compliance audit ledger.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    applicationId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityRegistration = defineLink({
  apiName: "entityRegistration",
  one: {
    object: objCommercialRegistrationEntity,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationGovernorCheck = defineLink({
  apiName: "applicationGovernorCheck",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkCheckStatuteBasis = defineLink({
  apiName: "checkStatuteBasis",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governingCheck",
      displayName: "governingCheck",
      pluralDisplayName: "governingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkApplicationAuditTrail = defineLink({
  apiName: "applicationAuditTrail",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkTenderProjectApplication = defineLink({
  apiName: "tenderProjectApplication",
  one: {
    object: objTenderProject,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "tenderProject",
      displayName: "tenderProject",
      pluralDisplayName: "tenderProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "projectId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application and initiates the StateGraph pipeline at the intake phase.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantEntityId: reqStr(),
    submissionDate: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorCheck = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "run-governor-check",
  displayName: "Run Governor Check",
  description: "Executes a single compliance governor check against the current application state and records the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    priority: reqInt(),
    isHardViolation: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "approve-application",
  displayName: "Approve Application",
  description: "Human approver overrides a soft violation and approves the application for commit.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantEntityId: reqStr(),
    submissionDate: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "hold-application",
  displayName: "Hold Application",
  description: "Places the application in hold state pending additional evidence or clarification.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantEntityId: reqStr(),
    submissionDate: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    applicationId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
