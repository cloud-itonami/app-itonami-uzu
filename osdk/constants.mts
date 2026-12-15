export const REPO_FULL_NAME = "cloud-itonami/app-itonami-uzu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-uzu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uzusimulationorganism" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiUzu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uzu Dissipative Information-Energy Organism" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the uzu vortex simulation organism that models information-energy coupling as a Markov-blanketed active-inference agent on an append-only kotoba Datom log." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/uzu-simulation-organism-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UzuOrganism": "entityId",
  "EnergyFlow": "entityId",
  "InformationStructure": "entityId",
  "KotobaDatom": "entityId",
  "Scorecard": "entityId",
  "Landscape": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-simulation-epoch": {
    "objectType": "UzuOrganism",
    "primaryKey": "entityId"
  },
  "measure-energy-flow": {
    "objectType": "EnergyFlow",
    "primaryKey": "entityId"
  },
  "assert-kotoba-datom": {
    "objectType": "KotobaDatom",
    "primaryKey": "entityId"
  },
  "generate-scorecard": {
    "objectType": "Scorecard",
    "primaryKey": "entityId"
  },
  "render-landscape": {
    "objectType": "Landscape",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
