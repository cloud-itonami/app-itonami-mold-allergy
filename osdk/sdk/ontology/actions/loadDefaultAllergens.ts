import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace loadDefaultAllergens {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenFamily: {
      displayName: 'AllergenFamily';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    commonName: {
      displayName: 'CommonName';
      multiplicity: false;
      nullable: false;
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
    genus: {
      displayName: 'Genus';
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
    isMolecular: {
      displayName: 'IsMolecular';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    molecularWeightDa: {
      displayName: 'MolecularWeightDa';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    scientificName: {
      displayName: 'ScientificName';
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
   * Load the default set of 6 genera / 13 molecular allergens into the catalog.
   */
  export interface Params {
    readonly allergenFamily?: ActionParam.PrimitiveType<'string'> | null;

    readonly commonName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genus: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMolecular?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly molecularWeightDa?: ActionParam.PrimitiveType<'integer'> | null;

    readonly scientificName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Load the default set of 6 genera / 13 molecular allergens into the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: loadDefaultAllergens.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<loadDefaultAllergens.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Load the default set of 6 genera / 13 molecular allergens into the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [allergenFamily]
 * @param {ActionParam.PrimitiveType<"string">} commonName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genus
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMolecular]
 * @param {ActionParam.PrimitiveType<"integer">} [molecularWeightDa]
 * @param {ActionParam.PrimitiveType<"string">} scientificName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface loadDefaultAllergens extends ActionDefinition<loadDefaultAllergens.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'loadDefaultAllergens';
    description: 'Load the default set of 6 genera / 13 molecular allergens into the catalog.';
    displayName: 'Load Default Allergens';
    modifiedEntities: {
      FungalAllergen: {
        created: true;
        modified: false;
      };
    };
    parameters: loadDefaultAllergens.ParamsDefinition;
    rid: 'ri.action.load-default-allergens';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'load-default-allergens';

    signatures: loadDefaultAllergens.Signatures;
  };
  apiName: 'loadDefaultAllergens';
  type: 'action';
  unsanitizedApiName: 'load-default-allergens';
  osdkMetadata: typeof $osdkMetadata;
}

export const loadDefaultAllergens: loadDefaultAllergens = {
  apiName: 'loadDefaultAllergens',
  type: 'action',
  unsanitizedApiName: 'load-default-allergens',
  osdkMetadata: $osdkMetadata,
};
