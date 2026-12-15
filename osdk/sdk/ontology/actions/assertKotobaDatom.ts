import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertKotobaDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertionTimestamp: {
      displayName: 'AssertionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomPredicate: {
      displayName: 'DatomPredicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomSubject: {
      displayName: 'DatomSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomValue: {
      displayName: 'DatomValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    logSequence: {
      displayName: 'LogSequence';
      multiplicity: false;
      nullable: true;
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
   * Appends a new datom to the kotoba log with subject, predicate, and value.
   */
  export interface Params {
    readonly assertionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomPredicate: ActionParam.PrimitiveType<'string'>;

    readonly datomSubject: ActionParam.PrimitiveType<'string'>;

    readonly datomValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logSequence?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new datom to the kotoba log with subject, predicate, and value.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertKotobaDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertKotobaDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new datom to the kotoba log with subject, predicate, and value.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assertionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomPredicate
 * @param {ActionParam.PrimitiveType<"string">} datomSubject
 * @param {ActionParam.PrimitiveType<"string">} datomValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [logSequence]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertKotobaDatom extends ActionDefinition<assertKotobaDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertKotobaDatom';
    description: 'Appends a new datom to the kotoba log with subject, predicate, and value.';
    displayName: 'Assert Kotoba Datom';
    modifiedEntities: {
      KotobaDatom: {
        created: true;
        modified: false;
      };
    };
    parameters: assertKotobaDatom.ParamsDefinition;
    rid: 'ri.action.assert-kotoba-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-kotoba-datom';

    signatures: assertKotobaDatom.Signatures;
  };
  apiName: 'assertKotobaDatom';
  type: 'action';
  unsanitizedApiName: 'assert-kotoba-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertKotobaDatom: assertKotobaDatom = {
  apiName: 'assertKotobaDatom',
  type: 'action',
  unsanitizedApiName: 'assert-kotoba-datom',
  osdkMetadata: $osdkMetadata,
};
