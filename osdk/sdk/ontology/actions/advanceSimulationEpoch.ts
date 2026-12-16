import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceSimulationEpoch {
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
    epochCount: {
      displayName: 'EpochCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isDissipative: {
      displayName: 'IsDissipative';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEpochTimestamp: {
      displayName: 'LastEpochTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    metabolicRate: {
      displayName: 'MetabolicRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    organismName: {
      displayName: 'OrganismName';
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
   * Advances the organism to the next Markov-blanket epoch, updating metabolic rate and epoch count.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly epochCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDissipative?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEpochTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly metabolicRate: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly organismName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the organism to the next Markov-blanket epoch, updating metabolic rate and epoch count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceSimulationEpoch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceSimulationEpoch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the organism to the next Markov-blanket epoch, updating metabolic rate and epoch count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} epochCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDissipative]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEpochTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} metabolicRate
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} organismName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceSimulationEpoch extends ActionDefinition<advanceSimulationEpoch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceSimulationEpoch';
    description: 'Advances the organism to the next Markov-blanket epoch, updating metabolic rate and epoch count.';
    displayName: 'Advance Simulation Epoch';
    modifiedEntities: {
      UzuOrganism: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceSimulationEpoch.ParamsDefinition;
    rid: 'ri.action.advance-simulation-epoch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-simulation-epoch';

    signatures: advanceSimulationEpoch.Signatures;
  };
  apiName: 'advanceSimulationEpoch';
  type: 'action';
  unsanitizedApiName: 'advance-simulation-epoch';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceSimulationEpoch: advanceSimulationEpoch = {
  apiName: 'advanceSimulationEpoch',
  type: 'action',
  unsanitizedApiName: 'advance-simulation-epoch',
  osdkMetadata: $osdkMetadata,
};
