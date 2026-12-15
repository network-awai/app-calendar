import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerParticipant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAutomated: {
      displayName: 'IsAutomated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    role: {
      displayName: 'Role';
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
   * Registers a new participant with a display name and role assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutomated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseStatus: ActionParam.PrimitiveType<'string'>;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new participant with a display name and role assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerParticipant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerParticipant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new participant with a display name and role assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutomated]
 * @param {ActionParam.PrimitiveType<"string">} responseStatus
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerParticipant extends ActionDefinition<registerParticipant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerParticipant';
    description: 'Registers a new participant with a display name and role assignment.';
    displayName: 'Register Participant';
    modifiedEntities: {
      CalendarParticipant: {
        created: true;
        modified: false;
      };
    };
    parameters: registerParticipant.ParamsDefinition;
    rid: 'ri.action.register-participant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-participant';

    signatures: registerParticipant.Signatures;
  };
  apiName: 'registerParticipant';
  type: 'action';
  unsanitizedApiName: 'register-participant';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerParticipant: registerParticipant = {
  apiName: 'registerParticipant',
  type: 'action',
  unsanitizedApiName: 'register-participant',
  osdkMetadata: $osdkMetadata,
};
