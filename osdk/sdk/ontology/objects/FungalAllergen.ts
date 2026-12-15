import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AllergenCatalog } from './AllergenCatalog.js';
import type { SlitFormulation } from './SlitFormulation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FungalAllergen {
  export type PropertyKeys =
    | 'allergenFamily'
    | 'commonName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'genus'
    | 'governanceStatus'
    | 'isMolecular'
    | 'molecularWeightDa'
    | 'scientificName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly allergens: $SingleLinkAccessor<AllergenCatalog>;
    readonly allergensRef2: $SingleLinkAccessor<SlitFormulation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllergenFamily'
     */
    readonly allergenFamily: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CommonName'
     */
    readonly commonName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Genus'
     */
    readonly genus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMolecular'
     */
    readonly isMolecular: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MolecularWeightDa'
     */
    readonly molecularWeightDa: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScientificName'
     */
    readonly scientificName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FungalAllergen, FungalAllergen.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FungalAllergen.Props = keyof FungalAllergen.Props,
  > = $Osdk.Instance<FungalAllergen, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FungalAllergen.Props = keyof FungalAllergen.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FungalAllergen extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FungalAllergen';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FungalAllergen.ObjectSet;
    props: FungalAllergen.Props;
    linksType: FungalAllergen.Links;
    strictProps: FungalAllergen.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FungalAllergen';
    description: 'A catalogued fungal allergen species or molecular component used in mold-allergy research.';
    displayName: 'Fungal Allergen';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      allergens: $ObjectMetadata.Link<AllergenCatalog, false>;
      allergensRef2: $ObjectMetadata.Link<SlitFormulation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllergenFamily'
       */
      allergenFamily: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommonName'
       */
      commonName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Genus'
       */
      genus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMolecular'
       */
      isMolecular: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MolecularWeightDa'
       */
      molecularWeightDa: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScientificName'
       */
      scientificName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FungalAllergen';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FungalAllergen = {
  type: 'object',
  apiName: 'FungalAllergen',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FungalAllergen',
  },
} satisfies FungalAllergen & { internalDoNotUseMetadata: { rid: string } } as FungalAllergen;
