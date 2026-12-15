import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createCalendarEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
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
    endTime: {
      displayName: 'EndTime';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recurrenceInterval: {
      displayName: 'RecurrenceInterval';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startTime: {
      displayName: 'StartTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    title: {
      displayName: 'Title';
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
   * Creates a new calendar event with required title, start time, and end time.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTime?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recurrenceInterval?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new calendar event with required title, start time, and end time.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createCalendarEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createCalendarEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new calendar event with required title, start time, and end time.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endTime]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"integer">} [recurrenceInterval]
 * @param {ActionParam.PrimitiveType<"timestamp">} startTime
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createCalendarEvent extends ActionDefinition<createCalendarEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createCalendarEvent';
    description: 'Creates a new calendar event with required title, start time, and end time.';
    displayName: 'Create Calendar Event';
    modifiedEntities: {
      CalendarEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: createCalendarEvent.ParamsDefinition;
    rid: 'ri.action.create-calendar-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-calendar-event';

    signatures: createCalendarEvent.Signatures;
  };
  apiName: 'createCalendarEvent';
  type: 'action';
  unsanitizedApiName: 'create-calendar-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const createCalendarEvent: createCalendarEvent = {
  apiName: 'createCalendarEvent',
  type: 'action',
  unsanitizedApiName: 'create-calendar-event',
  osdkMetadata: $osdkMetadata,
};
