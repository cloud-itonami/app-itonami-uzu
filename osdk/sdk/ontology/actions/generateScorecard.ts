import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateScorecard {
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
    isAboveThreshold: {
      displayName: 'IsAboveThreshold';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    measurementEpoch: {
      displayName: 'MeasurementEpoch';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    measurementTimestamp: {
      displayName: 'MeasurementTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    metricName: {
      displayName: 'MetricName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Computes a new scorecard measurement from current organism state and flow data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAboveThreshold: ActionParam.PrimitiveType<'boolean'>;

    readonly measurementEpoch?: ActionParam.PrimitiveType<'integer'> | null;

    readonly measurementTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly metricName: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Computes a new scorecard measurement from current organism state and flow data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateScorecard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateScorecard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Computes a new scorecard measurement from current organism state and flow data.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isAboveThreshold
 * @param {ActionParam.PrimitiveType<"integer">} [measurementEpoch]
 * @param {ActionParam.PrimitiveType<"timestamp">} [measurementTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} metricName
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateScorecard extends ActionDefinition<generateScorecard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateScorecard';
    description: 'Computes a new scorecard measurement from current organism state and flow data.';
    displayName: 'Generate Scorecard';
    modifiedEntities: {
      Scorecard: {
        created: true;
        modified: false;
      };
    };
    parameters: generateScorecard.ParamsDefinition;
    rid: 'ri.action.generate-scorecard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-scorecard';

    signatures: generateScorecard.Signatures;
  };
  apiName: 'generateScorecard';
  type: 'action';
  unsanitizedApiName: 'generate-scorecard';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateScorecard: generateScorecard = {
  apiName: 'generateScorecard',
  type: 'action',
  unsanitizedApiName: 'generate-scorecard',
  osdkMetadata: $osdkMetadata,
};
