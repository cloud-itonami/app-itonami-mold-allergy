export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mold-allergy" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mold-allergy-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.moldallergyresearch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMoldAllergy" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mold Allergy Research Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for fungal allergen cataloging, SLIT formulation design, and safety observation tracking in mold allergy research." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "moldAllergyResearchToRepositoryAnchor",
    "fromObject": "AllergenCatalog",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "moldAllergyResearchToCanonicalParent",
    "fromObject": "AllergenCatalog",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/mold-allergy-research-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AllergenCatalog": "entityId",
  "FungalAllergen": "entityId",
  "SlitFormulation": "entityId",
  "SafetyObservation": "entityId",
  "ResearchProtocol": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-allergen": {
    "objectType": "FungalAllergen",
    "primaryKey": "entityId"
  },
  "design-slit-formulation": {
    "objectType": "SlitFormulation",
    "primaryKey": "entityId"
  },
  "record-safety-observation": {
    "objectType": "SafetyObservation",
    "primaryKey": "entityId"
  },
  "flag-formulation-deviation": {
    "objectType": "SlitFormulation",
    "primaryKey": "entityId"
  },
  "load-default-allergens": {
    "objectType": "FungalAllergen",
    "primaryKey": "entityId"
  },
  "create-research-protocol": {
    "objectType": "ResearchProtocol",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
