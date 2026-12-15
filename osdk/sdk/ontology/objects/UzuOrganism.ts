import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnergyFlow } from './EnergyFlow.js';
import type { Scorecard } from './Scorecard.js';
import type { Landscape } from './Landscape.js';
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

export namespace UzuOrganism {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDissipative'
    | 'isicRev5Code'
    | 'lastActivationTimestamp'
    | 'metabolicRate'
    | 'organismName'
    | 'simulationEpoch'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly energyFlows: EnergyFlow.ObjectSet;
    readonly landscapes: Landscape.ObjectSet;
    readonly scorecards: Scorecard.ObjectSet;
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
     *   display name: 'IsDissipative'
     */
    readonly isDissipative: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsicRev5Code'
     */
    readonly isicRev5Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActivationTimestamp'
     */
    readonly lastActivationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetabolicRate'
     */
    readonly metabolicRate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrganismName'
     */
    readonly organismName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SimulationEpoch'
     */
    readonly simulationEpoch: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UzuOrganism, UzuOrganism.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UzuOrganism.Props = keyof UzuOrganism.Props,
  > = $Osdk.Instance<UzuOrganism, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UzuOrganism.Props = keyof UzuOrganism.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UzuOrganism extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UzuOrganism';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UzuOrganism.ObjectSet;
    props: UzuOrganism.Props;
    linksType: UzuOrganism.Links;
    strictProps: UzuOrganism.StrictProps;
    requiredProps: 'entityId';
    apiName: 'UzuOrganism';
    description: 'The bounded simulation organism representing the dissipative information-energy vortex pattern made runnable.';
    displayName: 'Uzu Organism';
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
      energyFlows: $ObjectMetadata.Link<EnergyFlow, true>;
      landscapes: $ObjectMetadata.Link<Landscape, true>;
      scorecards: $ObjectMetadata.Link<Scorecard, true>;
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
       *   display name: 'IsDissipative'
       */
      isDissipative: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicRev5Code'
       */
      isicRev5Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActivationTimestamp'
       */
      lastActivationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetabolicRate'
       */
      metabolicRate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrganismName'
       */
      organismName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SimulationEpoch'
       */
      simulationEpoch: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.UzuOrganism';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const UzuOrganism = {
  type: 'object',
  apiName: 'UzuOrganism',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UzuOrganism',
  },
} satisfies UzuOrganism & { internalDoNotUseMetadata: { rid: string } } as UzuOrganism;
