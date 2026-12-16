import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace measureEnergyFlow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    flowDirection: {
      displayName: 'FlowDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flowIntensity: {
      displayName: 'FlowIntensity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    flowOrigin: {
      displayName: 'FlowOrigin';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    flowTimestamp: {
      displayName: 'FlowTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCoupled: {
      displayName: 'IsCoupled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
   * Records a new energy flow measurement with intensity, direction, and coupling status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowDirection: ActionParam.PrimitiveType<'string'>;

    readonly flowIntensity: ActionParam.PrimitiveType<'double'>;

    readonly flowOrigin?: ActionParam.PrimitiveType<'string'> | null;

    readonly flowTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCoupled: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new energy flow measurement with intensity, direction, and coupling status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: measureEnergyFlow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<measureEnergyFlow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new energy flow measurement with intensity, direction, and coupling status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowDirection
 * @param {ActionParam.PrimitiveType<"double">} flowIntensity
 * @param {ActionParam.PrimitiveType<"string">} [flowOrigin]
 * @param {ActionParam.PrimitiveType<"timestamp">} [flowTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isCoupled
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface measureEnergyFlow extends ActionDefinition<measureEnergyFlow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'measureEnergyFlow';
    description: 'Records a new energy flow measurement with intensity, direction, and coupling status.';
    displayName: 'Measure Energy Flow';
    modifiedEntities: {
      EnergyFlow: {
        created: true;
        modified: false;
      };
    };
    parameters: measureEnergyFlow.ParamsDefinition;
    rid: 'ri.action.measure-energy-flow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'measure-energy-flow';

    signatures: measureEnergyFlow.Signatures;
  };
  apiName: 'measureEnergyFlow';
  type: 'action';
  unsanitizedApiName: 'measure-energy-flow';
  osdkMetadata: typeof $osdkMetadata;
}

export const measureEnergyFlow: measureEnergyFlow = {
  apiName: 'measureEnergyFlow',
  type: 'action',
  unsanitizedApiName: 'measure-energy-flow',
  osdkMetadata: $osdkMetadata,
};
