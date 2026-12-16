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

export const objCalendarEvent = defineObject({
  apiName: "CalendarEvent",
  displayName: "Calendar Event",
  pluralDisplayName: "Calendar Events",
  description: "A scheduled calendar event managed by the app-calendar Svelte application, linked to participants and AIUEOS modules.",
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

export const objCalendarParticipant = defineObject({
  apiName: "CalendarParticipant",
  displayName: "Calendar Participant",
  pluralDisplayName: "Calendar Participants",
  description: "An individual or entity registered to attend a calendar event, tracked via the registerParticipant action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    role: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    attendanceRate: dbl(),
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

export const objAiueosModule = defineObject({
  apiName: "AiueosModule",
  displayName: "AIUEOS Module",
  pluralDisplayName: "AIUEOS Modules",
  description: "A WASM-compiled ClojureScript module (calendar-ids, calendar-page, calendar-update) with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    sourceLanguage: str(),
    targetFormat: str(),
    buildTimestamp: ts(),
    provenanceDigest: str(),
    publicationDigest: str(),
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

export const objKotobaDatomicGraph = defineObject({
  apiName: "KotobaDatomicGraph",
  displayName: "Kotoba Datomic Graph",
  pluralDisplayName: "Kotoba Datomic Graphs",
  description: "A Kotoba S-form datomic graph used for ontology validation and parity testing across calendar modules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    graphSchema: str(),
    validationTimestamp: ts(),
    isValid: bool(),
    nodeCount: int(),
    edgeCount: int(),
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

export const objTerminusDbStore = defineObject({
  apiName: "TerminusDbStore",
  displayName: "TerminusDB Store",
  pluralDisplayName: "TerminusDB Stores",
  description: "A TerminusDB-backed persistent store for calendar data, initialised via the init-terminusdb script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeName: str(),
    schemaVersion: str(),
    migrationTimestamp: ts(),
    isHealthy: bool(),
    documentCount: int(),
    storageSizeBytes: dbl(),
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

export const objAppViewComponent = defineObject({
  apiName: "AppViewComponent",
  displayName: "AppView Component",
  pluralDisplayName: "AppView Components",
  description: "A deployable Svelte-based UI component (calendar-mcp-component) served via Cloudflare Workers with XRPC integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    framework: str(),
    buildTimestamp: ts(),
    isDeployed: bool(),
    kotodamaDigest: str(),
    wranglerWorkerName: str(),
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

export const linkEventDrivenByModule = defineLink({
  apiName: "eventDrivenByModule",
  one: {
    object: objAiueosModule,
    metadata: {
      apiName: "drivenEvents",
      displayName: "drivenEvents",
      pluralDisplayName: "drivenEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "drivingModule",
      displayName: "drivingModule",
      pluralDisplayName: "drivingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModuleValidatedByGraph = defineLink({
  apiName: "moduleValidatedByGraph",
  one: {
    object: objAiueosModule,
    metadata: {
      apiName: "validationGraphs",
      displayName: "validationGraphs",
      pluralDisplayName: "validationGraphs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "validatedModule",
      displayName: "validatedModule",
      pluralDisplayName: "validatedModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGraphBackedStore = defineLink({
  apiName: "graphBackedStore",
  one: {
    object: objKotobaDatomicGraph,
    metadata: {
      apiName: "backingStores",
      displayName: "backingStores",
      pluralDisplayName: "backingStores",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTerminusDbStore,
    metadata: {
      apiName: "backedGraph",
      displayName: "backedGraph",
      pluralDisplayName: "backedGraph",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "appCalendarAwaiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appCalendarAwaiGovernedRecords",
      displayName: "appCalendarAwaiGovernedRecords",
      pluralDisplayName: "appCalendarAwaiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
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
  apiName: "appCalendarAwaiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appCalendarAwaiDomainItems",
      displayName: "appCalendarAwaiDomainItems",
      pluralDisplayName: "appCalendarAwaiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalendarEvent,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateCalendarEvent = defineCreateObjectAction({
  objectType: objCalendarEvent,
  apiName: "create-calendar-event",
  displayName: "Create Calendar Event",
  description: "Creates a new calendar event with validated timing and recurrence settings.",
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
  description: "Registers a participant to a calendar event with role assignment and attendance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    role: reqStr(),
    registrationTimestamp: reqTs(),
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
  displayName: "Deploy AppView Component",
  description: "Deploys a Svelte-based AppView component to Cloudflare Workers with kotodama validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    framework: reqStr(),
    buildTimestamp: reqTs(),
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
  description: "Runs the migration.edn pipeline against a TerminusDB store instance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeName: reqStr(),
    schemaVersion: reqStr(),
    migrationTimestamp: reqTs(),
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
  description: "Executes Kotoba S-form validation against the datomic graph and updates validity status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    graphSchema: reqStr(),
    validationTimestamp: reqTs(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
