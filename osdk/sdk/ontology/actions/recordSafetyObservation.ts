import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyObservation {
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
    isSystemic: {
      displayName: 'IsSystemic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reactionDescription: {
      displayName: 'ReactionDescription';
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
    woaGrade: {
      displayName: 'WoaGrade';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Record a safety observation with WAO grade (0–5). Flags the associated formulation if grade ≥3 or systemic reaction occurs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSystemic: ActionParam.PrimitiveType<'boolean'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reactionDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly woaGrade: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a safety observation with WAO grade (0–5). Flags the associated formulation if grade ≥3 or systemic reaction occurs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a safety observation with WAO grade (0–5). Flags the associated formulation if grade ≥3 or systemic reaction occurs.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isSystemic
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} reactionDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} woaGrade
 */
export interface recordSafetyObservation extends ActionDefinition<recordSafetyObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyObservation';
    description: 'Record a safety observation with WAO grade (0–5). Flags the associated formulation if grade ≥3 or systemic reaction occurs.';
    displayName: 'Record Safety Observation';
    modifiedEntities: {
      SafetyObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyObservation.ParamsDefinition;
    rid: 'ri.action.record-safety-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-observation';

    signatures: recordSafetyObservation.Signatures;
  };
  apiName: 'recordSafetyObservation';
  type: 'action';
  unsanitizedApiName: 'record-safety-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyObservation: recordSafetyObservation = {
  apiName: 'recordSafetyObservation',
  type: 'action',
  unsanitizedApiName: 'record-safety-observation',
  osdkMetadata: $osdkMetadata,
};
