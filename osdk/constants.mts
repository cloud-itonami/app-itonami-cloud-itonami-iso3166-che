export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-che" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.swissmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Che" as const;
export const ONTOLOGY_DISPLAY_NAME = "Swiss Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Switzerland's public-sector market-entry compliance, procurement statute, and regional-culture catalog governance under ISO 3166-1 alpha-3 (CHE)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/swiss-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CountryCatalog": "entityId",
  "StatuteProvision": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceRegistryRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sync-country-catalog": {
    "objectType": "CountryCatalog",
    "primaryKey": "entityId"
  },
  "verify-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "entityId"
  },
  "register-market-entry-entity": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "entityId"
  },
  "advance-registry-phase": {
    "objectType": "ComplianceRegistryRecord",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
