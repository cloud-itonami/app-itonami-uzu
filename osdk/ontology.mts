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

export const objUzuOrganism = defineObject({
  apiName: "UzuOrganism",
  displayName: "Uzu Organism",
  pluralDisplayName: "Uzu Organisms",
  description: "A bounded dissipative information-energy simulation organism representing the vortex pattern of energy flow forming information structure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organismName: str(),
    epochCount: int(),
    metabolicRate: dbl(),
    isDissipative: bool(),
    lastEpochTimestamp: ts(),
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

export const objEnergyFlow = defineObject({
  apiName: "EnergyFlow",
  displayName: "Energy Flow",
  pluralDisplayName: "Energy Flows",
  description: "A directed energy flow channel within the organism that carries thermodynamic work and information-coupling potential.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowIntensity: dbl(),
    flowDirection: str(),
    isCoupled: bool(),
    flowOrigin: str(),
    flowTimestamp: ts(),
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

export const objInformationStructure = defineObject({
  apiName: "InformationStructure",
  displayName: "Information Structure",
  pluralDisplayName: "Information Structures",
  description: "An emergent information pattern formed by energy flow that re-wires subsequent energy pathways.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    structureType: str(),
    complexityScore: dbl(),
    stabilityIndex: dbl(),
    isStable: bool(),
    formationTimestamp: ts(),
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

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "An append-only datom record in the kotoba ledger representing a single assertion of information-energy coupling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subject: str(),
    predicate: str(),
    objectValue: str(),
    isValid: bool(),
    assertedTimestamp: ts(),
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

export const objLandscape = defineObject({
  apiName: "Landscape",
  displayName: "Landscape",
  pluralDisplayName: "Landscapes",
  description: "A rendered topological view of the organism's energy-information topology at a given epoch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    landscapeName: str(),
    nodeCount: int(),
    edgeDensity: dbl(),
    isRenderable: bool(),
    renderTimestamp: ts(),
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

export const objScorecard = defineObject({
  apiName: "Scorecard",
  displayName: "Scorecard",
  pluralDisplayName: "Scorecards",
  description: "A generated evaluation report measuring organism performance across energy, information, and robustness dimensions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    overallScore: dbl(),
    energyEfficiency: dbl(),
    informationGain: dbl(),
    robustnessRating: dbl(),
    generatedTimestamp: ts(),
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

export const linkOrganismEnergyFlows = defineLink({
  apiName: "organismEnergyFlows",
  one: {
    object: objUzuOrganism,
    metadata: {
      apiName: "energyFlows",
      displayName: "energyFlows",
      pluralDisplayName: "energyFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyFlow,
    metadata: {
      apiName: "hostOrganism",
      displayName: "hostOrganism",
      pluralDisplayName: "hostOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnergyFlowStructures = defineLink({
  apiName: "energyFlowStructures",
  one: {
    object: objEnergyFlow,
    metadata: {
      apiName: "formedStructures",
      displayName: "formedStructures",
      pluralDisplayName: "formedStructures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInformationStructure,
    metadata: {
      apiName: "sourceFlow",
      displayName: "sourceFlow",
      pluralDisplayName: "sourceFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStructureDatoms = defineLink({
  apiName: "structureDatoms",
  one: {
    object: objInformationStructure,
    metadata: {
      apiName: "assertedDatoms",
      displayName: "assertedDatoms",
      pluralDisplayName: "assertedDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatom,
    metadata: {
      apiName: "subjectStructure",
      displayName: "subjectStructure",
      pluralDisplayName: "subjectStructure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismLandscapes = defineLink({
  apiName: "organismLandscapes",
  one: {
    object: objUzuOrganism,
    metadata: {
      apiName: "landscapes",
      displayName: "landscapes",
      pluralDisplayName: "landscapes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLandscape,
    metadata: {
      apiName: "hostOrganism",
      displayName: "hostOrganism",
      pluralDisplayName: "hostOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismScorecards = defineLink({
  apiName: "organismScorecards",
  one: {
    object: objUzuOrganism,
    metadata: {
      apiName: "scorecards",
      displayName: "scorecards",
      pluralDisplayName: "scorecards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScorecard,
    metadata: {
      apiName: "evaluatedOrganism",
      displayName: "evaluatedOrganism",
      pluralDisplayName: "evaluatedOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "uzuSimulationOrganismToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "uzuSimulationOrganismGovernedRecords",
      displayName: "uzuSimulationOrganismGovernedRecords",
      pluralDisplayName: "uzuSimulationOrganismGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUzuOrganism,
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
  apiName: "uzuSimulationOrganismToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "uzuSimulationOrganismDomainItems",
      displayName: "uzuSimulationOrganismDomainItems",
      pluralDisplayName: "uzuSimulationOrganismDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUzuOrganism,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdvanceSimulationEpoch = defineCreateObjectAction({
  objectType: objUzuOrganism,
  apiName: "advance-simulation-epoch",
  displayName: "Advance Simulation Epoch",
  description: "Advances the organism to the next Markov-blanket epoch, updating metabolic rate and epoch count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organismName: reqStr(),
    epochCount: reqInt(),
    metabolicRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMeasureEnergyFlow = defineCreateObjectAction({
  objectType: objEnergyFlow,
  apiName: "measure-energy-flow",
  displayName: "Measure Energy Flow",
  description: "Records a new energy flow measurement with intensity, direction, and coupling status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowIntensity: reqDbl(),
    flowDirection: reqStr(),
    isCoupled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssertKotobaDatom = defineCreateObjectAction({
  objectType: objKotobaDatom,
  apiName: "assert-kotoba-datom",
  displayName: "Assert Kotoba Datom",
  description: "Appends a new datom assertion to the kotoba ledger with subject, predicate, and object value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subject: reqStr(),
    predicate: reqStr(),
    objectValue: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateScorecard = defineCreateObjectAction({
  objectType: objScorecard,
  apiName: "generate-scorecard",
  displayName: "Generate Scorecard",
  description: "Computes and generates a performance scorecard for the organism across energy, information, and robustness dimensions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    overallScore: reqDbl(),
    energyEfficiency: reqDbl(),
    informationGain: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderLandscape = defineCreateObjectAction({
  objectType: objLandscape,
  apiName: "render-landscape",
  displayName: "Render Landscape",
  description: "Produces a topological rendering of the organism's energy-information landscape at the current epoch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    landscapeName: reqStr(),
    nodeCount: reqInt(),
    edgeDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
