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
  description: "Common governed interface for network-awai/app-calendar under ADR-2608130100 and ADR-0093.",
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

export const objCalendarEvent = defineObject({
  apiName: "CalendarEvent",
  displayName: "Calendar Event",
  pluralDisplayName: "Calendar Events",
  description: "A scheduled event within the app-calendar system, representing a time-bound activity with participants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    description: str(),
    startTime: ts(),
    endTime: ts(),
    isRecurring: bool(),
    recurrenceInterval: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalendarParticipant = defineObject({
  apiName: "CalendarParticipant",
  displayName: "Calendar Participant",
  pluralDisplayName: "Calendar Participants",
  description: "An entity that participates in a calendar event, such as a user or automated agent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    role: str(),
    responseStatus: str(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosModule = defineObject({
  apiName: "AiueosModule",
  displayName: "AIUEOS Module",
  pluralDisplayName: "AIUEOS Modules",
  description: "A WASM-compiled ClojureScript module within the AIUEOS dApp layer, responsible for calendar operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sourceLanguage: str(),
    wasmArtifactPath: str(),
    provenancePath: str(),
    publicationPath: str(),
    buildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaDatomicGraph = defineObject({
  apiName: "KotobaDatomicGraph",
  displayName: "Kotoba Datomic Graph",
  pluralDisplayName: "Kotoba Datomic Graphs",
  description: "A datomic-shaped graph structure managed by the Kotoba S-form specification for calendar data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphSchema: str(),
    datomicShape: str(),
    validationStatus: str(),
    lastValidatedAt: ts(),
    nodeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppViewComponent = defineObject({
  apiName: "AppViewComponent",
  displayName: "App View Component",
  pluralDisplayName: "App View Components",
  description: "A Svelte-based UI component rendered in the appview layer for calendar interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    routePath: str(),
    buildTool: str(),
    cssFramework: str(),
    isDeployed: bool(),
    deploymentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTerminusDbStore = defineObject({
  apiName: "TerminusDbStore",
  displayName: "TerminusDB Store",
  pluralDisplayName: "TerminusDB Stores",
  description: "A TerminusDB-backed persistent store used for calendar data persistence and graph operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    schemaVersion: str(),
    migrationStatus: str(),
    lastMigratedAt: ts(),
    recordCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEventHasParticipant = defineLink({
  apiName: "eventHasParticipant",
  one: {
    object: objCalendarEvent,
    metadata: {
      apiName: "participants",
      displayName: "participants",
      pluralDisplayName: "participants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarParticipant,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleProducesGraph = defineLink({
  apiName: "moduleProducesGraph",
  one: {
    object: objAiueosModule,
    metadata: {
      apiName: "producedGraphs",
      displayName: "producedGraphs",
      pluralDisplayName: "producedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "producingModule",
      displayName: "producingModule",
      pluralDisplayName: "producingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentRendersEvent = defineLink({
  apiName: "componentRendersEvent",
  one: {
    object: objAppViewComponent,
    metadata: {
      apiName: "renderedEvents",
      displayName: "renderedEvents",
      pluralDisplayName: "renderedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "renderingComponent",
      displayName: "renderingComponent",
      pluralDisplayName: "renderingComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorePersistsGraph = defineLink({
  apiName: "storePersistsGraph",
  one: {
    object: objTerminusDbStore,
    metadata: {
      apiName: "persistedGraphs",
      displayName: "persistedGraphs",
      pluralDisplayName: "persistedGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "persistingStore",
      displayName: "persistingStore",
      pluralDisplayName: "persistingStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoreHostsComponent = defineLink({
  apiName: "storeHostsComponent",
  one: {
    object: objTerminusDbStore,
    metadata: {
      apiName: "hostedComponents",
      displayName: "hostedComponents",
      pluralDisplayName: "hostedComponents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppViewComponent,
    metadata: {
      apiName: "hostingStore",
      displayName: "hostingStore",
      pluralDisplayName: "hostingStore",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateCalendarEvent = defineCreateObjectAction({
  objectType: objCalendarEvent,
  apiName: "create-calendar-event",
  displayName: "Create Calendar Event",
  description: "Creates a new calendar event with required title, start time, and end time.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    startTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterParticipant = defineCreateObjectAction({
  objectType: objCalendarParticipant,
  apiName: "register-participant",
  displayName: "Register Participant",
  description: "Registers a new participant with a display name and role assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    role: reqStr(),
    responseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaGraph = defineCreateObjectAction({
  objectType: objKotobaDatomicGraph,
  apiName: "validate-kotoba-graph",
  displayName: "Validate Kotoba Graph",
  description: "Runs the datomic shape validation against the Kotoba S-form specification and updates validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphSchema: reqStr(),
    datomicShape: reqStr(),
    validationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppviewComponent = defineCreateObjectAction({
  objectType: objAppViewComponent,
  apiName: "deploy-appview-component",
  displayName: "Deploy App View Component",
  description: "Marks an app view component as deployed and records the deployment timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    routePath: reqStr(),
    buildTool: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMigrateTerminusdbStore = defineCreateObjectAction({
  objectType: objTerminusDbStore,
  apiName: "migrate-terminusdb-store",
  displayName: "Migrate TerminusDB Store",
  description: "Initiates a schema migration for the TerminusDB store and updates migration status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    schemaVersion: reqStr(),
    migrationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
