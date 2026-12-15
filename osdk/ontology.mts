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
  description: "Common governed interface for cloud-itonami/app-itonami-uzu under ADR-2608130100 and ADR-0093.",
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

export const objUzuOrganism = defineObject({
  apiName: "UzuOrganism",
  displayName: "Uzu Organism",
  pluralDisplayName: "Uzu Organisms",
  description: "The bounded simulation organism representing the dissipative information-energy vortex pattern made runnable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organismName: str(),
    isicRev5Code: str(),
    simulationEpoch: int(),
    metabolicRate: dbl(),
    isDissipative: bool(),
    lastActivationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyFlow = defineObject({
  apiName: "EnergyFlow",
  displayName: "Energy Flow",
  pluralDisplayName: "Energy Flows",
  description: "A directed energy flow channel within the organism that couples to information structure formation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flowMagnitude: dbl(),
    flowDirection: str(),
    isCoupled: bool(),
    flowOrigin: str(),
    flowTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInformationStructure = defineObject({
  apiName: "InformationStructure",
  displayName: "Information Structure",
  pluralDisplayName: "Information Structures",
  description: "An information pattern formed by energy flow that re-wires subsequent energy flow paths.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    structureType: str(),
    entropyLevel: dbl(),
    isStable: bool(),
    formationEpoch: int(),
    lastModifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatom = defineObject({
  apiName: "KotobaDatom",
  displayName: "Kotoba Datom",
  pluralDisplayName: "Kotoba Datoms",
  description: "An append-only datom entry in the kotoba log serving as the organism's memory substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomSubject: str(),
    datomPredicate: str(),
    datomValue: str(),
    logSequence: int(),
    assertionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScorecard = defineObject({
  apiName: "Scorecard",
  displayName: "Scorecard",
  pluralDisplayName: "Scorecards",
  description: "A measurement artifact that grounds abstract energy metrics in observable flow data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    isAboveThreshold: bool(),
    measurementEpoch: int(),
    measurementTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLandscape = defineObject({
  apiName: "Landscape",
  displayName: "Landscape",
  pluralDisplayName: "Landscapes",
  description: "A topological map of the organism's state space used for visualization and navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    landscapeName: str(),
    dimensionCount: int(),
    attractorDensity: dbl(),
    isNavigable: bool(),
    renderTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "logEntries",
      displayName: "logEntries",
      pluralDisplayName: "logEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatom,
    metadata: {
      apiName: "governingStructure",
      displayName: "governingStructure",
      pluralDisplayName: "governingStructure",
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
      apiName: "measuredOrganism",
      displayName: "measuredOrganism",
      pluralDisplayName: "measuredOrganism",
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
      apiName: "navigatedOrganism",
      displayName: "navigatedOrganism",
      pluralDisplayName: "navigatedOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdvanceSimulationEpoch = defineCreateObjectAction({
  objectType: objUzuOrganism,
  apiName: "advance-simulation-epoch",
  displayName: "Advance Simulation Epoch",
  description: "Increments the simulation epoch and triggers a new active-inference cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organismName: reqStr(),
    isicRev5Code: reqStr(),
    simulationEpoch: reqInt(),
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
  description: "Records a new measurement of flow magnitude and direction for the specified channel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flowMagnitude: reqDbl(),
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
  description: "Appends a new datom to the kotoba log with subject, predicate, and value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomSubject: reqStr(),
    datomPredicate: reqStr(),
    datomValue: reqStr(),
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
  description: "Computes a new scorecard measurement from current organism state and flow data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    isAboveThreshold: reqBool(),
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
  description: "Produces a visualization projection of the current state-space topology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    landscapeName: reqStr(),
    dimensionCount: reqInt(),
    attractorDensity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
