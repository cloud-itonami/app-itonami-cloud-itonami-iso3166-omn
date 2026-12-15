import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryApplication } from './MarketEntryApplication.js';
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

export namespace TenderProject {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'localContentRequirement'
    | 'projectId'
    | 'projectTitle'
    | 'publicationDate'
    | 'tenderNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applications: MarketEntryApplication.ObjectSet;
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
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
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
     *   display name: 'LocalContentRequirement'
     */
    readonly localContentRequirement: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectId'
     */
    readonly projectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProjectTitle'
     */
    readonly projectTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderNumber'
     */
    readonly tenderNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenderProject, TenderProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderProject.Props = keyof TenderProject.Props,
  > = $Osdk.Instance<TenderProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenderProject.Props = keyof TenderProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenderProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenderProject';
  primaryKeyApiName: 'projectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenderProject.ObjectSet;
    props: TenderProject.Props;
    linksType: TenderProject.Links;
    strictProps: TenderProject.StrictProps;
    requiredProps: 'projectId';
    apiName: 'TenderProject';
    description: 'A public-sector procurement project managed through the PTLC / Esnad e-tendering system.';
    displayName: 'Tender Project';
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
      applications: $ObjectMetadata.Link<MarketEntryApplication, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'projectId';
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
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'LocalContentRequirement'
       */
      localContentRequirement: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectId'
       */
      projectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectTitle'
       */
      projectTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderNumber'
       */
      tenderNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenderProject';
    status: 'ACTIVE';
    titleProperty: 'projectId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenderProject = {
  type: 'object',
  apiName: 'TenderProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'projectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenderProject',
  },
} satisfies TenderProject & { internalDoNotUseMetadata: { rid: string } } as TenderProject;
