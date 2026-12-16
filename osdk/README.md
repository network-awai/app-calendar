<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-calendar — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-calendar-v1`
- **Display Name**: AWAI App Calendar Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appCalendarAwaiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appCalendarAwaiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CalendarEvent` (PK: `entityId`) — A scheduled calendar event managed by the app-calendar Svelte application, linked to participants and AIUEOS modules.
- `CalendarParticipant` (PK: `entityId`) — An individual or entity registered to attend a calendar event, tracked via the registerParticipant action.
- `AiueosModule` (PK: `entityId`) — A WASM-compiled ClojureScript module (calendar-ids, calendar-page, calendar-update) with provenance and publication metadata.
- `KotobaDatomicGraph` (PK: `entityId`) — A Kotoba S-form datomic graph used for ontology validation and parity testing across calendar modules.
- `TerminusDbStore` (PK: `entityId`) — A TerminusDB-backed persistent store for calendar data, initialised via the init-terminusdb script.
- `AppViewComponent` (PK: `entityId`) — A deployable Svelte-based UI component (calendar-mcp-component) served via Cloudflare Workers with XRPC integration.
