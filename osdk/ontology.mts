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
  description: "Common governed interface for cloud-itonami/app-itonami-mold-allergy under ADR-2608130100 and ADR-0093.",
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

export const objFungalAllergen = defineObject({
  apiName: "FungalAllergen",
  displayName: "Fungal Allergen",
  pluralDisplayName: "Fungal Allergens",
  description: "A catalogued fungal allergen species or molecular component used in mold-allergy research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commonName: str(),
    scientificName: str(),
    genus: str(),
    molecularWeightDa: int(),
    allergenFamily: str(),
    isMolecular: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlitFormulation = defineObject({
  apiName: "SlitFormulation",
  displayName: "SLIT Formulation Design",
  pluralDisplayName: "SLIT Formulation Designs",
  description: "A sublingual immunotherapy (SLIT) tablet formulation design plan with build-up and maintenance phases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    buildUpWeeks: int(),
    maintenanceYears: int(),
    targetGrade: int(),
    isFlagged: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyObservation = defineObject({
  apiName: "SafetyObservation",
  displayName: "Safety Observation",
  pluralDisplayName: "Safety Observations",
  description: "A recorded safety observation during SLIT administration, graded per WAO scale 0–5.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    woaGrade: int(),
    isSystemic: bool(),
    reactionDescription: str(),
    observedAt: ts(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllergenCatalog = defineObject({
  apiName: "AllergenCatalog",
  displayName: "Allergen Catalog",
  pluralDisplayName: "Allergen Catalogs",
  description: "A curated catalog grouping multiple fungal allergens for a specific research project or region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogName: str(),
    region: str(),
    speciesCount: int(),
    moleculeCount: int(),
    isDefault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchProtocol = defineObject({
  apiName: "ResearchProtocol",
  displayName: "Research Protocol",
  pluralDisplayName: "Research Protocols",
  description: "A research protocol document defining the scope, safety targets, and methodology for mold-allergy studies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolTitle: str(),
    safetyTargetGrade: int(),
    maxBuildUpWeeks: int(),
    maxMaintenanceYears: int(),
    isResearchOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsAllergen = defineLink({
  apiName: "catalogContainsAllergen",
  one: {
    object: objAllergenCatalog,
    metadata: {
      apiName: "catalog",
      displayName: "catalog",
      pluralDisplayName: "catalog",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFungalAllergen,
    metadata: {
      apiName: "allergens",
      displayName: "allergens",
      pluralDisplayName: "allergens",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormulationUsesAllergen = defineLink({
  apiName: "formulationUsesAllergen",
  one: {
    object: objSlitFormulation,
    metadata: {
      apiName: "formulation",
      displayName: "formulation",
      pluralDisplayName: "formulation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFungalAllergen,
    metadata: {
      apiName: "allergensRef2",
      displayName: "allergensRef2",
      pluralDisplayName: "allergensRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFormulationTracksObservation = defineLink({
  apiName: "formulationTracksObservation",
  one: {
    object: objSlitFormulation,
    metadata: {
      apiName: "formulationViaFormulationTracksObservation",
      displayName: "formulationViaFormulationTracksObservation",
      pluralDisplayName: "formulationViaFormulationTracksObservation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProtocolGovernsFormulation = defineLink({
  apiName: "protocolGovernsFormulation",
  one: {
    object: objResearchProtocol,
    metadata: {
      apiName: "protocol",
      displayName: "protocol",
      pluralDisplayName: "protocol",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlitFormulation,
    metadata: {
      apiName: "formulations",
      displayName: "formulations",
      pluralDisplayName: "formulations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogInformsProtocol = defineLink({
  apiName: "catalogInformsProtocol",
  one: {
    object: objAllergenCatalog,
    metadata: {
      apiName: "catalogViaCatalogInformsProtocol",
      displayName: "catalogViaCatalogInformsProtocol",
      pluralDisplayName: "catalogViaCatalogInformsProtocol",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchProtocol,
    metadata: {
      apiName: "protocols",
      displayName: "protocols",
      pluralDisplayName: "protocols",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAllergen = defineCreateObjectAction({
  objectType: objFungalAllergen,
  apiName: "register-allergen",
  displayName: "Register Allergen",
  description: "Register a new fungal allergen (species or molecular component) into the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commonName: reqStr(),
    scientificName: reqStr(),
    genus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDesignSlitFormulation = defineCreateObjectAction({
  objectType: objSlitFormulation,
  apiName: "design-slit-formulation",
  displayName: "Design SLIT Formulation",
  description: "Create a new SLIT tablet formulation design using registered allergens, with build-up (1–16 weeks) and maintenance (1–5 years) parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    buildUpWeeks: reqInt(),
    maintenanceYears: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyObservation = defineCreateObjectAction({
  objectType: objSafetyObservation,
  apiName: "record-safety-observation",
  displayName: "Record Safety Observation",
  description: "Record a safety observation with WAO grade (0–5). Flags the associated formulation if grade ≥3 or systemic reaction occurs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    woaGrade: reqInt(),
    isSystemic: reqBool(),
    reactionDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLoadDefaultAllergens = defineCreateObjectAction({
  objectType: objFungalAllergen,
  apiName: "load-default-allergens",
  displayName: "Load Default Allergens",
  description: "Load the default set of 6 genera / 13 molecular allergens into the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commonName: reqStr(),
    scientificName: reqStr(),
    genus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagFormulationDeviation = defineCreateObjectAction({
  objectType: objSlitFormulation,
  apiName: "flag-formulation-deviation",
  displayName: "Flag Formulation Deviation",
  description: "Mark a formulation design as deviating from safety targets (grade 1–2 local reaction limit).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    buildUpWeeks: reqInt(),
    maintenanceYears: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateResearchProtocol = defineCreateObjectAction({
  objectType: objResearchProtocol,
  apiName: "create-research-protocol",
  displayName: "Create Research Protocol",
  description: "Define a new research protocol with safety targets and methodology constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolTitle: reqStr(),
    safetyTargetGrade: reqInt(),
    maxBuildUpWeeks: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
