import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncCountryCatalog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogStatus: {
      displayName: 'CatalogStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    countryName: {
      displayName: 'CountryName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    localName: {
      displayName: 'LocalName';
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
   * Re-synchronize the ISO 3166-1 alpha-3 country catalog from the authoritative source and update the lastSyncedAt timestamp.
   */
  export interface Params {
    readonly catalogStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly countryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly localName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-synchronize the ISO 3166-1 alpha-3 country catalog from the authoritative source and update the lastSyncedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncCountryCatalog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncCountryCatalog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-synchronize the ISO 3166-1 alpha-3 country catalog from the authoritative source and update the lastSyncedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogStatus]
 * @param {ActionParam.PrimitiveType<"string">} countryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} localName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncCountryCatalog extends ActionDefinition<syncCountryCatalog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncCountryCatalog';
    description: 'Re-synchronize the ISO 3166-1 alpha-3 country catalog from the authoritative source and update the lastSyncedAt timestamp.';
    displayName: 'Sync Country Catalog';
    modifiedEntities: {
      CountryCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: syncCountryCatalog.ParamsDefinition;
    rid: 'ri.action.sync-country-catalog';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-country-catalog';

    signatures: syncCountryCatalog.Signatures;
  };
  apiName: 'syncCountryCatalog';
  type: 'action';
  unsanitizedApiName: 'sync-country-catalog';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncCountryCatalog: syncCountryCatalog = {
  apiName: 'syncCountryCatalog',
  type: 'action',
  unsanitizedApiName: 'sync-country-catalog',
  osdkMetadata: $osdkMetadata,
};
