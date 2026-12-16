import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotobaGraph {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeCount: {
      displayName: 'EdgeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    graphSchema: {
      displayName: 'GraphSchema';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isValid: {
      displayName: 'IsValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    nodeCount: {
      displayName: 'NodeCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    validationTimestamp: {
      displayName: 'ValidationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Executes Kotoba S-form validation against the datomic graph and updates validity status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphSchema: ActionParam.PrimitiveType<'string'>;

    readonly isValid: ActionParam.PrimitiveType<'boolean'>;

    readonly nodeCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes Kotoba S-form validation against the datomic graph and updates validity status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotobaGraph.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotobaGraph.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes Kotoba S-form validation against the datomic graph and updates validity status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [edgeCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} graphSchema
 * @param {ActionParam.PrimitiveType<"boolean">} isValid
 * @param {ActionParam.PrimitiveType<"integer">} [nodeCount]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} validationTimestamp
 */
export interface validateKotobaGraph extends ActionDefinition<validateKotobaGraph.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaGraph';
    description: 'Executes Kotoba S-form validation against the datomic graph and updates validity status.';
    displayName: 'Validate Kotoba Graph';
    modifiedEntities: {
      KotobaDatomicGraph: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotobaGraph.ParamsDefinition;
    rid: 'ri.action.validate-kotoba-graph';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotoba-graph';

    signatures: validateKotobaGraph.Signatures;
  };
  apiName: 'validateKotobaGraph';
  type: 'action';
  unsanitizedApiName: 'validate-kotoba-graph';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotobaGraph: validateKotobaGraph = {
  apiName: 'validateKotobaGraph',
  type: 'action',
  unsanitizedApiName: 'validate-kotoba-graph',
  osdkMetadata: $osdkMetadata,
};
