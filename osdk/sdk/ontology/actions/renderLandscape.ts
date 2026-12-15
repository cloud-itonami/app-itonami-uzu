import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderLandscape {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attractorDensity: {
      displayName: 'AttractorDensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dimensionCount: {
      displayName: 'DimensionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isNavigable: {
      displayName: 'IsNavigable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    landscapeName: {
      displayName: 'LandscapeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    renderTimestamp: {
      displayName: 'RenderTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Produces a visualization projection of the current state-space topology.
   */
  export interface Params {
    readonly attractorDensity: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dimensionCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isNavigable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly landscapeName: ActionParam.PrimitiveType<'string'>;

    readonly renderTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a visualization projection of the current state-space topology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderLandscape.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderLandscape.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a visualization projection of the current state-space topology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} attractorDensity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} dimensionCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isNavigable]
 * @param {ActionParam.PrimitiveType<"string">} landscapeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderLandscape extends ActionDefinition<renderLandscape.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderLandscape';
    description: 'Produces a visualization projection of the current state-space topology.';
    displayName: 'Render Landscape';
    modifiedEntities: {
      Landscape: {
        created: true;
        modified: false;
      };
    };
    parameters: renderLandscape.ParamsDefinition;
    rid: 'ri.action.render-landscape';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-landscape';

    signatures: renderLandscape.Signatures;
  };
  apiName: 'renderLandscape';
  type: 'action';
  unsanitizedApiName: 'render-landscape';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderLandscape: renderLandscape = {
  apiName: 'renderLandscape',
  type: 'action',
  unsanitizedApiName: 'render-landscape',
  osdkMetadata: $osdkMetadata,
};
