import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace migrateTerminusdbStore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastMigratedAt: {
      displayName: 'LastMigratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    migrationStatus: {
      displayName: 'MigrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storeName: {
      displayName: 'StoreName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a schema migration for the TerminusDB store and updates migration status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastMigratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly migrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly recordCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly storeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a schema migration for the TerminusDB store and updates migration status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: migrateTerminusdbStore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<migrateTerminusdbStore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a schema migration for the TerminusDB store and updates migration status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMigratedAt]
 * @param {ActionParam.PrimitiveType<"string">} migrationStatus
 * @param {ActionParam.PrimitiveType<"integer">} [recordCount]
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"string">} storeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface migrateTerminusdbStore extends ActionDefinition<migrateTerminusdbStore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'migrateTerminusdbStore';
    description: 'Initiates a schema migration for the TerminusDB store and updates migration status.';
    displayName: 'Migrate TerminusDB Store';
    modifiedEntities: {
      TerminusDbStore: {
        created: true;
        modified: false;
      };
    };
    parameters: migrateTerminusdbStore.ParamsDefinition;
    rid: 'ri.action.migrate-terminusdb-store';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'migrate-terminusdb-store';

    signatures: migrateTerminusdbStore.Signatures;
  };
  apiName: 'migrateTerminusdbStore';
  type: 'action';
  unsanitizedApiName: 'migrate-terminusdb-store';
  osdkMetadata: typeof $osdkMetadata;
}

export const migrateTerminusdbStore: migrateTerminusdbStore = {
  apiName: 'migrateTerminusdbStore',
  type: 'action',
  unsanitizedApiName: 'migrate-terminusdb-store',
  osdkMetadata: $osdkMetadata,
};
