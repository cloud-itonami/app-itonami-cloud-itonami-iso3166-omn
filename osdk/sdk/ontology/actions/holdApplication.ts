import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace holdApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantEntityId: {
      displayName: 'ApplicantEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationId: {
      displayName: 'ApplicationId';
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
    currentPhase: {
      displayName: 'CurrentPhase';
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
      nullable: true;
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectId: {
      displayName: 'ProjectId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresApproval: {
      displayName: 'RequiresApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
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
   * Places the application in hold state pending additional evidence or clarification.
   */
  export interface Params {
    readonly applicantEntityId: ActionParam.PrimitiveType<'string'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Places the application in hold state pending additional evidence or clarification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: holdApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<holdApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Places the application in hold state pending additional evidence or clarification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantEntityId
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"string">} [projectId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface holdApplication extends ActionDefinition<holdApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'holdApplication';
    description: 'Places the application in hold state pending additional evidence or clarification.';
    displayName: 'Hold Application';
    modifiedEntities: {
      MarketEntryApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: holdApplication.ParamsDefinition;
    rid: 'ri.action.hold-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'hold-application';

    signatures: holdApplication.Signatures;
  };
  apiName: 'holdApplication';
  type: 'action';
  unsanitizedApiName: 'hold-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const holdApplication: holdApplication = {
  apiName: 'holdApplication',
  type: 'action',
  unsanitizedApiName: 'hold-application',
  osdkMetadata: $osdkMetadata,
};
