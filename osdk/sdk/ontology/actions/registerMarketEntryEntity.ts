import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMarketEntryEntity {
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
    entityName: {
      displayName: 'EntityName';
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
    isSme: {
      displayName: 'IsSme';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registrationNumber: {
      displayName: 'RegistrationNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    uidVerified: {
      displayName: 'UidVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create a new compliance registry record for an entity seeking Swiss public-sector market entry, initiating the phase workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSme: ActionParam.PrimitiveType<'boolean'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly uidVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new compliance registry record for an entity seeking Swiss public-sector market entry, initiating the phase workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMarketEntryEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMarketEntryEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new compliance registry record for an entity seeking Swiss public-sector market entry, initiating the phase workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSme
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} registrationNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [uidVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMarketEntryEntity extends ActionDefinition<registerMarketEntryEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMarketEntryEntity';
    description: 'Create a new compliance registry record for an entity seeking Swiss public-sector market entry, initiating the phase workflow.';
    displayName: 'Register Market-Entry Entity';
    modifiedEntities: {
      ComplianceRegistryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMarketEntryEntity.ParamsDefinition;
    rid: 'ri.action.register-market-entry-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-market-entry-entity';

    signatures: registerMarketEntryEntity.Signatures;
  };
  apiName: 'registerMarketEntryEntity';
  type: 'action';
  unsanitizedApiName: 'register-market-entry-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMarketEntryEntity: registerMarketEntryEntity = {
  apiName: 'registerMarketEntryEntity',
  type: 'action',
  unsanitizedApiName: 'register-market-entry-entity',
  osdkMetadata: $osdkMetadata,
};
