export const REPO_FULL_NAME = "network-awai/app-calendar" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-calendar-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appcalendar" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppCalendar" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Calendar Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the network-awai app-calendar system, modelling calendar events, participants, AIUEOS dApp modules, and Kotoba datomic graph structures." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-calendar-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CalendarEvent": "entityId",
  "CalendarParticipant": "entityId",
  "AiueosModule": "entityId",
  "KotobaDatomicGraph": "entityId",
  "AppViewComponent": "entityId",
  "TerminusDbStore": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-calendar-event": {
    "objectType": "CalendarEvent",
    "primaryKey": "entityId"
  },
  "register-participant": {
    "objectType": "CalendarParticipant",
    "primaryKey": "entityId"
  },
  "validate-kotoba-graph": {
    "objectType": "KotobaDatomicGraph",
    "primaryKey": "entityId"
  },
  "deploy-appview-component": {
    "objectType": "AppViewComponent",
    "primaryKey": "entityId"
  },
  "migrate-terminusdb-store": {
    "objectType": "TerminusDbStore",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
