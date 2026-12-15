import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SlitFormulation } from './SlitFormulation.js';
import type { AllergenCatalog } from './AllergenCatalog.js';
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

export namespace ResearchProtocol {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isResearchOnly'
    | 'maxBuildUpWeeks'
    | 'maxMaintenanceYears'
    | 'protocolTitle'
    | 'safetyTargetGrade'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly protocol: SlitFormulation.ObjectSet;
    readonly protocols: $SingleLinkAccessor<AllergenCatalog>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResearchOnly'
     */
    readonly isResearchOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxBuildUpWeeks'
     */
    readonly maxBuildUpWeeks: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxMaintenanceYears'
     */
    readonly maxMaintenanceYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProtocolTitle'
     */
    readonly protocolTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyTargetGrade'
     */
    readonly safetyTargetGrade: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ResearchProtocol, ResearchProtocol.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchProtocol.Props = keyof ResearchProtocol.Props,
  > = $Osdk.Instance<ResearchProtocol, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchProtocol.Props = keyof ResearchProtocol.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResearchProtocol extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResearchProtocol';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResearchProtocol.ObjectSet;
    props: ResearchProtocol.Props;
    linksType: ResearchProtocol.Links;
    strictProps: ResearchProtocol.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ResearchProtocol';
    description: 'A research protocol document defining the scope, safety targets, and methodology for mold-allergy studies.';
    displayName: 'Research Protocol';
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
      protocol: $ObjectMetadata.Link<SlitFormulation, true>;
      protocols: $ObjectMetadata.Link<AllergenCatalog, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResearchOnly'
       */
      isResearchOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxBuildUpWeeks'
       */
      maxBuildUpWeeks: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxMaintenanceYears'
       */
      maxMaintenanceYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProtocolTitle'
       */
      protocolTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyTargetGrade'
       */
      safetyTargetGrade: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ResearchProtocol';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResearchProtocol = {
  type: 'object',
  apiName: 'ResearchProtocol',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResearchProtocol',
  },
} satisfies ResearchProtocol & { internalDoNotUseMetadata: { rid: string } } as ResearchProtocol;
