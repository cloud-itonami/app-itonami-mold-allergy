import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAllergenCatalog = defineObject({
  apiName: "AllergenCatalog",
  displayName: "Allergen Catalog",
  pluralDisplayName: "Allergen Catalogs",
  description: "Master registry of fungal allergen genera and molecular components used in mold allergy research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogVersion: str(),
    totalGenera: int(),
    totalMolecules: int(),
    lastUpdated: ts(),
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFungalAllergen = defineObject({
  apiName: "FungalAllergen",
  displayName: "Fungal Allergen",
  pluralDisplayName: "Fungal Allergens",
  description: "Individual fungal allergen record with genus, species, and molecular component details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    genusName: str(),
    speciesName: str(),
    molecularComponent: str(),
    allergenicityScore: dbl(),
    crossReactivityGroup: str(),
    registrationDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSlitFormulation = defineObject({
  apiName: "SlitFormulation",
  displayName: "SLIT Formulation",
  pluralDisplayName: "SLIT Formulations",
  description: "Sublingual immunotherapy tablet formulation design with build-up and maintenance schedules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formulationCode: str(),
    buildUpWeeks: int(),
    maintenanceYears: int(),
    targetDoseMg: dbl(),
    designDate: ts(),
    isDeviationFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyObservation = defineObject({
  apiName: "SafetyObservation",
  displayName: "Safety Observation",
  pluralDisplayName: "Safety Observations",
  description: "Recorded safety observation during SLIT administration with WAO grading.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    woaGrade: int(),
    isSystemic: bool(),
    observationDate: ts(),
    reactionDescription: str(),
    severityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchProtocol = defineObject({
  apiName: "ResearchProtocol",
  displayName: "Research Protocol",
  pluralDisplayName: "Research Protocols",
  description: "Research protocol document governing allergen selection and formulation design parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolTitle: str(),
    protocolVersion: str(),
    approvedDate: ts(),
    maxBuildUpWeeks: int(),
    maxMaintenanceYears: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsAllergen = defineLink({
  apiName: "catalogContainsAllergen",
  one: {
    object: objAllergenCatalog,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFungalAllergen,
    metadata: {
      apiName: "parentCatalog",
      displayName: "parentCatalog",
      pluralDisplayName: "parentCatalog",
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
      apiName: "formulationRecords",
      displayName: "formulationRecords",
      pluralDisplayName: "formulationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFungalAllergen,
    metadata: {
      apiName: "sourceAllergen",
      displayName: "sourceAllergen",
      pluralDisplayName: "sourceAllergen",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationLinkedToFormulation = defineLink({
  apiName: "observationLinkedToFormulation",
  one: {
    object: objSafetyObservation,
    metadata: {
      apiName: "observationRecords",
      displayName: "observationRecords",
      pluralDisplayName: "observationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlitFormulation,
    metadata: {
      apiName: "monitoredFormulation",
      displayName: "monitoredFormulation",
      pluralDisplayName: "monitoredFormulation",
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
      apiName: "protocolRecords",
      displayName: "protocolRecords",
      pluralDisplayName: "protocolRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSlitFormulation,
    metadata: {
      apiName: "governedFormulation",
      displayName: "governedFormulation",
      pluralDisplayName: "governedFormulation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProtocolCoversAllergen = defineLink({
  apiName: "protocolCoversAllergen",
  one: {
    object: objResearchProtocol,
    metadata: {
      apiName: "protocolRecordsViaProtocolCoversAllergen",
      displayName: "protocolRecordsViaProtocolCoversAllergen",
      pluralDisplayName: "protocolRecordsViaProtocolCoversAllergen",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFungalAllergen,
    metadata: {
      apiName: "coveredAllergen",
      displayName: "coveredAllergen",
      pluralDisplayName: "coveredAllergen",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "moldAllergyResearchToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "moldAllergyResearchGovernedRecords",
      displayName: "moldAllergyResearchGovernedRecords",
      pluralDisplayName: "moldAllergyResearchGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllergenCatalog,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "moldAllergyResearchToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "moldAllergyResearchDomainItems",
      displayName: "moldAllergyResearchDomainItems",
      pluralDisplayName: "moldAllergyResearchDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllergenCatalog,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAllergen = defineCreateObjectAction({
  objectType: objFungalAllergen,
  apiName: "register-allergen",
  displayName: "Register Allergen",
  description: "Register a new fungal allergen with genus, species, and molecular component details into the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    genusName: reqStr(),
    speciesName: reqStr(),
    molecularComponent: reqStr(),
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
  description: "Create a new sublingual immunotherapy formulation using registered allergens with build-up and maintenance parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formulationCode: reqStr(),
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
  description: "Log a safety observation with WAO grade and systemic/local classification during SLIT administration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    woaGrade: reqInt(),
    isSystemic: reqBool(),
    observationDate: reqTs(),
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
  description: "Mark a formulation as deviated when observations exceed grade 1-2 local reaction thresholds or trigger systemic responses.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formulationCode: reqStr(),
    buildUpWeeks: reqInt(),
    maintenanceYears: reqInt(),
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
  description: "Bulk-load the standard set of 6 genera and 13 molecular allergen components into the catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    genusName: reqStr(),
    speciesName: reqStr(),
    molecularComponent: reqStr(),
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
  description: "Establish a new research protocol with defined build-up and maintenance constraints for formulation governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolTitle: reqStr(),
    protocolVersion: reqStr(),
    approvedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
