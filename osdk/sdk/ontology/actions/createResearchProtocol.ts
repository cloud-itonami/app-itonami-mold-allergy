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
    approvedDate: {
      displayName: 'ApprovedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxBuildUpWeeks: {
      displayName: 'MaxBuildUpWeeks';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    maxMaintenanceYears: {
      displayName: 'MaxMaintenanceYears';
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
    protocolTitle: {
      displayName: 'ProtocolTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    protocolVersion: {
      displayName: 'ProtocolVersion';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Establish a new research protocol with defined build-up and maintenance constraints for formulation governance.
   */
  export interface Params {
    readonly approvedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxBuildUpWeeks?: ActionParam.PrimitiveType<'integer'> | null;

    readonly maxMaintenanceYears?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly protocolTitle: ActionParam.PrimitiveType<'string'>;

    readonly protocolVersion: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establish a new research protocol with defined build-up and maintenance constraints for formulation governance.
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
 * Establish a new research protocol with defined build-up and maintenance constraints for formulation governance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedDate
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [maxBuildUpWeeks]
 * @param {ActionParam.PrimitiveType<"integer">} [maxMaintenanceYears]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} protocolTitle
 * @param {ActionParam.PrimitiveType<"string">} protocolVersion
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createResearchProtocol extends ActionDefinition<createResearchProtocol.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createResearchProtocol';
    description: 'Establish a new research protocol with defined build-up and maintenance constraints for formulation governance.';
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
