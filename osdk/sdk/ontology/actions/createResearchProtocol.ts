import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createResearchProtocol {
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
    isResearchOnly: {
      displayName: 'IsResearchOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxBuildUpWeeks: {
      displayName: 'MaxBuildUpWeeks';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    maxMaintenanceYears: {
      displayName: 'MaxMaintenanceYears';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    protocolTitle: {
      displayName: 'ProtocolTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyTargetGrade: {
      displayName: 'SafetyTargetGrade';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Define a new research protocol with safety targets and methodology constraints.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResearchOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxBuildUpWeeks: ActionParam.PrimitiveType<'integer'>;

    readonly maxMaintenanceYears?: ActionParam.PrimitiveType<'integer'> | null;

    readonly protocolTitle: ActionParam.PrimitiveType<'string'>;

    readonly safetyTargetGrade: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Define a new research protocol with safety targets and methodology constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createResearchProtocol.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createResearchProtocol.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Define a new research protocol with safety targets and methodology constraints.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isResearchOnly]
 * @param {ActionParam.PrimitiveType<"integer">} maxBuildUpWeeks
 * @param {ActionParam.PrimitiveType<"integer">} [maxMaintenanceYears]
 * @param {ActionParam.PrimitiveType<"string">} protocolTitle
 * @param {ActionParam.PrimitiveType<"integer">} safetyTargetGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createResearchProtocol extends ActionDefinition<createResearchProtocol.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createResearchProtocol';
    description: 'Define a new research protocol with safety targets and methodology constraints.';
    displayName: 'Create Research Protocol';
    modifiedEntities: {
      ResearchProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: createResearchProtocol.ParamsDefinition;
    rid: 'ri.action.create-research-protocol';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-research-protocol';

    signatures: createResearchProtocol.Signatures;
  };
  apiName: 'createResearchProtocol';
  type: 'action';
  unsanitizedApiName: 'create-research-protocol';
  osdkMetadata: typeof $osdkMetadata;
}

export const createResearchProtocol: createResearchProtocol = {
  apiName: 'createResearchProtocol',
  type: 'action',
  unsanitizedApiName: 'create-research-protocol',
  osdkMetadata: $osdkMetadata,
};
