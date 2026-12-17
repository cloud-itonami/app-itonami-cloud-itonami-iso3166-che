import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objCountryCatalog = defineObject({
  apiName: "CountryCatalog",
  displayName: "Country Catalog",
  pluralDisplayName: "Country Catalogs",
  description: "Top-level ISO 3166-1 alpha-3 country record (CHE) that anchors the entire compliance and culture catalog hierarchy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    countryName: str(),
    localName: str(),
    catalogStatus: str(),
    lastSyncedAt: ts(),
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
  description: "A single legal provision from the Swiss public-procurement statute catalog, keyed by uppercase ISO3 with cited source provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionCode: str(),
    provisionText: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "Culture Catalog Entry",
  pluralDisplayName: "Culture Catalog Entrys",
  description: "A single entry in the country-level regional-culture catalog (national dishes, protected products, crafts, festivals, heritage sites) with strict source-provenance discipline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    category: str(),
    itemName: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A defined phase in the Swiss public-sector market-entry compliance workflow, governed by the market-entry-compliance-governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isRequired: bool(),
    governorRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRegistryRecord = defineObject({
  apiName: "ComplianceRegistryRecord",
  displayName: "Compliance Registry Record",
  pluralDisplayName: "Compliance Registry Records",
  description: "An entity registered in the market-entry compliance registry, tracking SME market-access status and procurement eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    entityName: str(),
    isSme: bool(),
    uidVerified: bool(),
    registeredAt: ts(),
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
  description: "An immutable audit trail entry recording a governance action, catalog mutation, or compliance decision within the actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCountryHasStatuteProvisions = defineLink({
  apiName: "countryHasStatuteProvisions",
  one: {
    object: objCountryCatalog,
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
      apiName: "countryCatalog",
      displayName: "countryCatalog",
      pluralDisplayName: "countryCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCountryHasCultureEntries = defineLink({
  apiName: "countryHasCultureEntries",
  one: {
    object: objCountryCatalog,
    metadata: {
      apiName: "cultureEntries",
      displayName: "cultureEntries",
      pluralDisplayName: "cultureEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "countryCatalog",
      displayName: "countryCatalog",
      pluralDisplayName: "countryCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionGovernsPhase = defineLink({
  apiName: "statuteProvisionGovernsPhase",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingProvision",
      displayName: "governingProvision",
      pluralDisplayName: "governingProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryRecordFollowsPhase = defineLink({
  apiName: "registryRecordFollowsPhase",
  one: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registeredRecords",
      displayName: "registeredRecords",
      pluralDisplayName: "registeredRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryRecordsAction = defineLink({
  apiName: "auditEntryRecordsAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedRecord",
      displayName: "auditedRecord",
      pluralDisplayName: "auditedRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistryRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSyncCountryCatalog = defineCreateObjectAction({
  objectType: objCountryCatalog,
  apiName: "sync-country-catalog",
  displayName: "Sync Country Catalog",
  description: "Re-synchronize the ISO 3166-1 alpha-3 country catalog from the authoritative source and update the lastSyncedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    countryName: reqStr(),
    localName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "verify-statute-provision",
  displayName: "Verify Statute Provision",
  description: "Re-fetch the cited source URL, confirm the provision text matches, and set isVerified to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provisionCode: reqStr(),
    provisionText: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Create a new compliance registry record for an entity seeking Swiss public-sector market entry, initiating the phase workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityName: reqStr(),
    isSme: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRegistryPhase = defineCreateObjectAction({
  objectType: objComplianceRegistryRecord,
  apiName: "advance-registry-phase",
  displayName: "Advance Registry Phase",
  description: "Transition a registered entity to the next market-entry phase after confirming all prerequisites for the current phase are met.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityName: reqStr(),
    isSme: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Mark an audit ledger entry as immutable after all downstream dependencies have been resolved, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
