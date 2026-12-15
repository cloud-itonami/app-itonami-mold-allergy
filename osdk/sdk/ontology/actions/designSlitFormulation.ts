import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace designSlitFormulation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildUpWeeks: {
      displayName: 'BuildUpWeeks';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    isFlagged: {
      displayName: 'IsFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceYears: {
      displayName: 'MaintenanceYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetGrade: {
      displayName: 'TargetGrade';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a new SLIT tablet formulation design using registered allergens, with build-up (1–16 weeks) and maintenance (1–5 years) parameters.
   */
  export interface Params {
    readonly buildUpWeeks: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceYears: ActionParam.PrimitiveType<'integer'>;

    readonly targetGrade?: ActionParam.PrimitiveType<'integer'> | null;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new SLIT tablet formulation design using registered allergens, with build-up (1–16 weeks) and maintenance (1–5 years) parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: designSlitFormulation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<designSlitFormulation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new SLIT tablet formulation design using registered allergens, with build-up (1–16 weeks) and maintenance (1–5 years) parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} buildUpWeeks
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagged]
 * @param {ActionParam.PrimitiveType<"integer">} maintenanceYears
 * @param {ActionParam.PrimitiveType<"integer">} [targetGrade]
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface designSlitFormulation extends ActionDefinition<designSlitFormulation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'designSlitFormulation';
    description: 'Create a new SLIT tablet formulation design using registered allergens, with build-up (1–16 weeks) and maintenance (1–5 years) parameters.';
    displayName: 'Design SLIT Formulation';
    modifiedEntities: {
      SlitFormulation: {
        created: true;
        modified: false;
      };
    };
    parameters: designSlitFormulation.ParamsDefinition;
    rid: 'ri.action.design-slit-formulation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'design-slit-formulation';

    signatures: designSlitFormulation.Signatures;
  };
  apiName: 'designSlitFormulation';
  type: 'action';
  unsanitizedApiName: 'design-slit-formulation';
  osdkMetadata: typeof $osdkMetadata;
}

export const designSlitFormulation: designSlitFormulation = {
  apiName: 'designSlitFormulation',
  type: 'action',
  unsanitizedApiName: 'design-slit-formulation',
  osdkMetadata: $osdkMetadata,
};
