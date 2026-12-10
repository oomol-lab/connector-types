import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get one application's health, sync status, errors, managed resources, deployment history and the result of its last sync. After starting a sync or rollback, call this until operationInProgress is false, then read lastOperation; the statuses can take a few more seconds to catch up. */
    "argocd.get_application": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
      };
      output: {
        /** The application. */
        application: {
          /** The application name. */
          name: string;
          /** The namespace holding the Application itself. */
          namespace: string | null;
          /** The project the application belongs to. */
          project: string | null;
          /** Labels on the application. */
          labels: Record<string, string>;
          /** Where the manifests come from. */
          sources: Array<{
            /** The Git, Helm or OCI repository URL. */
            repoURL: string;
            /** The directory inside a Git repository. */
            path: string | null;
            /** The chart name for a Helm repository. */
            chart: string | null;
            /** The branch, tag, commit or chart version being tracked. */
            targetRevision: string | null;
          }>;
          /** The cluster and namespace the application deploys to. */
          destination: {
            /** The cluster API server URL, when the cluster is selected by URL. */
            server: string | null;
            /** The cluster name, when the cluster is selected by name. */
            name: string | null;
            /** The default namespace for the application's resources. */
            namespace: string | null;
          };
          /** Whether Argo CD syncs this application by itself. Rollback is refused while it does. */
          autoSync: boolean;
          /** Whether the cluster matches the source: Synced, OutOfSync, Unknown. */
          syncStatus: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** When the health last changed. */
          healthChangedAt: string | null;
          /** Whether a sync or rollback is requested or running. */
          operationInProgress: boolean;
          /** The container images the application runs. */
          images: Array<string>;
          /** The latest source revisions the cluster was compared with, which are deployed only when syncStatus is Synced. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
          comparedRevisions: Array<string>;
          /** The source revisions last deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
          deployedRevisions: Array<string>;
          /** Warnings and errors about the application, such as ComparisonError or InvalidSpecError. */
          conditions: Array<{
            /** The condition type. */
            type: string;
            /** The explanation. */
            message: string | null;
            /** When the condition was last observed. */
            lastTransitionTime: string | null;
          }>;
          /** The current or most recent sync or rollback, or null when there is none or one has not started yet. */
          lastOperation: {
            /** The outcome so far: Running, Succeeded, Failed, Error or Terminating. */
            phase: string | null;
            /** What happened, including the error when the operation failed. */
            message: string | null;
            /** Whether this only previewed changes. A dry run that succeeds has deployed nothing. */
            dryRun: boolean;
            /** When the operation started. */
            startedAt: string | null;
            /** When the operation finished. */
            finishedAt: string | null;
            /** The user who started the operation, or null for automated sync. */
            initiatedBy: string | null;
            /** The source revisions being deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
            revisions: Array<string>;
            /** The resources and hooks that failed. */
            failedResources: Array<{
              /** The API group, empty for core resources. */
              group: string;
              /** The resource kind. */
              kind: string;
              /** The namespace holding the resource, or null when it is cluster-scoped. */
              namespace: string | null;
              /** The resource name. */
              name: string;
              /** Why the resource failed. */
              message: string | null;
            }>;
          } | null;
          /** Past deployments that can be rolled back to, newest first. */
          history: Array<{
            /** The history ID to pass to rollback_application. */
            id: number;
            /** The source revisions deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
            revisions: Array<string>;
            /** When the deployment finished. */
            deployedAt: string | null;
            /** The user who deployed it, or null for automated sync. */
            initiatedBy: string | null;
          }>;
          /** The resources the application manages directly. Use get_resource_tree for their pods. */
          resources: Array<{
            /** The API group, empty for core resources. */
            group: string;
            /** The resource kind. */
            kind: string;
            /** The namespace holding the resource, or null when it is cluster-scoped. */
            namespace: string | null;
            /** The resource name. */
            name: string;
            /** The API version. */
            version: string;
            /** Whether this resource matches the source. */
            syncStatus: string | null;
            /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
            healthStatus: string | null;
            /** Why the health is what it is, when Argo CD explains it. */
            healthMessage: string | null;
            /** Whether the resource is gone from the source but still in the cluster. */
            requiresPruning: boolean;
          }>;
        };
      };
    };
    /** Show how the cluster differs from what the source asks for, field by field. Argo CD hides Secret values. Returns no resources when everything matches. */
    "argocd.get_application_diff": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** Only compare resources matching every field given here. */
        resource?: {
          /**
           * The API group, such as apps.
           * @minLength 1
           */
          group?: string;
          /**
           * The resource kind, such as Deployment or Pod.
           * @minLength 1
           */
          kind?: string;
          /**
           * The namespace holding the resource.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name?: string;
        };
      };
      output: {
        /** The resources that differ. */
        resources: Array<{
          /** The API group, empty for core resources. */
          group: string;
          /** The resource kind. */
          kind: string;
          /** The namespace holding the resource, or null when it is cluster-scoped. */
          namespace: string | null;
          /** The resource name. */
          name: string;
          /** modified when fields differ, missing when a sync would create the resource, or extra when the source no longer has it. */
          change: "modified" | "missing" | "extra";
          /** The fields that differ. Empty for missing and extra resources. */
          differences: Array<{
            /** The field, as a JSON Pointer such as /spec/replicas. */
            path: string;
            /** The value in the cluster, or null when the field is absent. */
            live: unknown;
            /** The value after a sync, or null when the field would be removed. */
            desired: unknown;
          }>;
        }>;
        /** How many resources were compared. */
        compared: number;
      };
    };
    /** Read recent log lines from an application's pods, merged in time order. Pass a resource to read one pod, or every pod under a workload such as a Deployment. */
    "argocd.get_application_logs": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** The pod, or the workload whose pods to read. */
        resource?: {
          /** The API group, such as apps. Omit for core resources such as Pod and Service. */
          group?: string;
          /**
           * The resource kind, such as Deployment or Pod.
           * @minLength 1
           */
          kind: string;
          /**
           * The namespace holding the resource.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name: string;
        };
        /**
         * The container to read. Required when a pod runs more than one container.
         * @minLength 1
         */
        container?: string;
        /**
         * How many lines to read from the end of each pod's log.
         * @maximum 2000
         * @exclusiveMinimum 0
         * @default 100
         */
        tailLines?: number;
        /**
         * Only read lines written in the last this many seconds.
         * @exclusiveMinimum 0
         */
        sinceSeconds?: number;
        /** Read the previous, terminated container, to see why it crashed. */
        previous?: boolean;
        /**
         * Only return lines containing this text, ignoring case. Searches only the lines read.
         * @minLength 1
         */
        filter?: string;
      };
      output: {
        /** The log lines, oldest first. */
        lines: Array<{
          /** The pod that wrote the line. */
          podName: string;
          /** When the line was written. */
          timestamp: string | null;
          /** The line. */
          content: string;
        }>;
        /** Why some pods' logs could not be read, such as a container that has not started. */
        errors: Array<string>;
      };
    };
    /** List every resource under an application, including the ReplicaSets and pods its workloads create, with their health. Use it to find which pod is failing. */
    "argocd.get_resource_tree": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /**
         * Only include these resource kinds, such as Pod.
         * @minItems 1
         */
        kinds?: Array<string>;
        /**
         * Only include resources with one of these health statuses.
         * @minItems 1
         */
        healthStatuses?: Array<"Healthy" | "Progressing" | "Degraded" | "Suspended" | "Missing" | "Unknown">;
      };
      output: {
        /** The matching resources. */
        resources: Array<{
          /** The API group, empty for core resources. */
          group: string;
          /** The resource kind. */
          kind: string;
          /** The namespace holding the resource, or null when it is cluster-scoped. */
          namespace: string | null;
          /** The resource name. */
          name: string;
          /** The API version. */
          version: string;
          /** The cluster-assigned identifier, or null when the resource does not exist yet. */
          uid: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** Extra status, such as a pod's Status Reason and ready Containers. */
          info: Record<string, string>;
          /** The container images the resource runs. */
          images: Array<string>;
          /** When the resource was created. */
          createdAt: string | null;
          /** The resources that created this one. */
          parents: Array<{
            /** The API group, empty for core resources. */
            group: string;
            /** The resource kind. */
            kind: string;
            /** The namespace holding the resource, or null when it is cluster-scoped. */
            namespace: string | null;
            /** The resource name. */
            name: string;
          }>;
        }>;
      };
    };
    /** Get the author, date and commit message of a Git revision an application deployed, to see who shipped what. */
    "argocd.get_revision_metadata": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /**
         * The full commit SHA, such as one of deployedRevisions from get_application. Branch names and Helm chart versions are not accepted.
         * @minLength 1
         */
        revision: string;
        /**
         * Which source the revision belongs to, counting from 0. Needed only for multiple sources.
         * @minimum 0
         */
        sourceIndex?: number;
        /**
         * The history ID the revision was deployed under. Needed only if the application's sources changed since.
         * @minimum 0
         */
        historyId?: number;
      };
      output: {
        /** Who wrote the commit, usually a name and email. */
        author: string | null;
        /** When the commit was written. */
        date: string | null;
        /** The commit message. */
        message: string | null;
        /** The tags on the commit. */
        tags: Array<string>;
      };
    };
    /** Check whether a sync is allowed right now, and which sync windows (deploy freezes) apply. */
    "argocd.get_sync_windows": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
      };
      output: {
        /** Whether a manual sync is allowed right now. */
        canSync: boolean;
        /** The sync windows open right now. */
        activeWindows: Array<{
          /** Whether the window allows or denies syncs: allow or deny. */
          kind: string | null;
          /** When the window opens, as a cron expression. */
          schedule: string | null;
          /** How long the window stays open, such as 1h. */
          duration: string | null;
          /** Whether manual syncs are still allowed while the window would block automated ones. */
          manualSync: boolean;
        }>;
        /** Every sync window that applies to the application. */
        assignedWindows: Array<{
          /** Whether the window allows or denies syncs: allow or deny. */
          kind: string | null;
          /** When the window opens, as a cron expression. */
          schedule: string | null;
          /** How long the window stays open, such as 1h. */
          duration: string | null;
          /** Whether manual syncs are still allowed while the window would block automated ones. */
          manualSync: boolean;
        }>;
      };
    };
    /** List recent events. Without resource, these are the application's own events, such as syncs and health changes. Pass a resource to see its cluster events, such as a pod's image pull errors and failed probes. */
    "argocd.list_application_events": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** The resource, as get_resource_tree reports it. */
        resource?: {
          /**
           * The namespace holding the resource. Omit for cluster-scoped resources.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name: string;
          /**
           * The resource's uid.
           * @minLength 1
           */
          uid: string;
        };
      };
      output: {
        /** The events. */
        events: Array<{
          /** The event type: Normal or Warning. */
          type: string | null;
          /** A short machine-readable reason, such as BackOff or OperationCompleted. */
          reason: string | null;
          /** What happened. */
          message: string | null;
          /** How many times the event repeated. */
          count: number | null;
          /** When the event was first seen. */
          firstTimestamp: string | null;
          /** When the event was last seen. */
          lastTimestamp: string | null;
          /** The component that reported the event. */
          source: string | null;
          /** The resource the event is about. */
          involvedObject: {
            /** The kind of resource the event is about. */
            kind: string | null;
            /** The namespace of the resource the event is about. */
            namespace: string | null;
            /** The name of the resource the event is about. */
            name: string | null;
          };
        }>;
      };
    };
    /** List applications with their health, sync status and container images. Filter by health or sync status to find what needs attention. */
    "argocd.list_applications": {
      input: {
        /**
         * Only include applications in these projects.
         * @minItems 1
         */
        projects?: Array<string>;
        /**
         * Only include applications matching this label selector, such as tier=web.
         * @minLength 1
         */
        selector?: string;
        /**
         * Only include applications deployed from this repository URL.
         * @minLength 1
         */
        repo?: string;
        /**
         * Only include applications kept in this namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * Only include applications with one of these health statuses.
         * @minItems 1
         */
        healthStatuses?: Array<"Healthy" | "Progressing" | "Degraded" | "Suspended" | "Missing" | "Unknown">;
        /**
         * Only include applications with one of these sync statuses.
         * @minItems 1
         */
        syncStatuses?: Array<"Synced" | "OutOfSync" | "Unknown">;
        /**
         * The maximum number of applications to return.
         * @maximum 1000
         * @exclusiveMinimum 0
         * @default 100
         */
        limit?: number;
      };
      output: {
        /** The matching applications, sorted by name. */
        applications: Array<{
          /** The application name. */
          name: string;
          /** The namespace holding the Application itself. */
          namespace: string | null;
          /** The project the application belongs to. */
          project: string | null;
          /** Labels on the application. */
          labels: Record<string, string>;
          /** Where the manifests come from. */
          sources: Array<{
            /** The Git, Helm or OCI repository URL. */
            repoURL: string;
            /** The directory inside a Git repository. */
            path: string | null;
            /** The chart name for a Helm repository. */
            chart: string | null;
            /** The branch, tag, commit or chart version being tracked. */
            targetRevision: string | null;
          }>;
          /** The cluster and namespace the application deploys to. */
          destination: {
            /** The cluster API server URL, when the cluster is selected by URL. */
            server: string | null;
            /** The cluster name, when the cluster is selected by name. */
            name: string | null;
            /** The default namespace for the application's resources. */
            namespace: string | null;
          };
          /** Whether Argo CD syncs this application by itself. Rollback is refused while it does. */
          autoSync: boolean;
          /** Whether the cluster matches the source: Synced, OutOfSync, Unknown. */
          syncStatus: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** When the health last changed. */
          healthChangedAt: string | null;
          /** Whether a sync or rollback is requested or running. */
          operationInProgress: boolean;
          /** The container images the application runs. */
          images: Array<string>;
        }>;
        /** How many applications matched. More than returned means limit cut the list short. */
        total: number;
      };
    };
    /** List what can be run on one resource, such as restart or scale on a Deployment, or promote-full and abort on an Argo Rollout. */
    "argocd.list_resource_actions": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** The resource, as get_application or get_resource_tree reports it. */
        resource: {
          /** The API group, such as apps. Omit for core resources such as Pod and Service. */
          group?: string;
          /**
           * The API version, such as v1.
           * @minLength 1
           */
          version: string;
          /**
           * The resource kind, such as Deployment or Pod.
           * @minLength 1
           */
          kind: string;
          /**
           * The namespace holding the resource. Omit for cluster-scoped resources.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name: string;
        };
      };
      output: {
        /** The actions the resource offers. */
        actions: Array<{
          /** The action name to pass to run_resource_action. */
          name: string;
          /** Whether the action can run in the resource's current state. */
          available: boolean;
          /** The parameters the action needs. */
          parameters: Array<string>;
        }>;
      };
    };
    /** Compare an application with its source now instead of waiting for the next check, and return the result. An application with auto-sync may deploy new commits it finds. */
    "argocd.refresh_application": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** Also discard cached manifests and regenerate them, which is slower. */
        hard?: boolean;
      };
      output: {
        /** The application. */
        application: {
          /** The application name. */
          name: string;
          /** The namespace holding the Application itself. */
          namespace: string | null;
          /** The project the application belongs to. */
          project: string | null;
          /** Labels on the application. */
          labels: Record<string, string>;
          /** Where the manifests come from. */
          sources: Array<{
            /** The Git, Helm or OCI repository URL. */
            repoURL: string;
            /** The directory inside a Git repository. */
            path: string | null;
            /** The chart name for a Helm repository. */
            chart: string | null;
            /** The branch, tag, commit or chart version being tracked. */
            targetRevision: string | null;
          }>;
          /** The cluster and namespace the application deploys to. */
          destination: {
            /** The cluster API server URL, when the cluster is selected by URL. */
            server: string | null;
            /** The cluster name, when the cluster is selected by name. */
            name: string | null;
            /** The default namespace for the application's resources. */
            namespace: string | null;
          };
          /** Whether Argo CD syncs this application by itself. Rollback is refused while it does. */
          autoSync: boolean;
          /** Whether the cluster matches the source: Synced, OutOfSync, Unknown. */
          syncStatus: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** When the health last changed. */
          healthChangedAt: string | null;
          /** Whether a sync or rollback is requested or running. */
          operationInProgress: boolean;
          /** The container images the application runs. */
          images: Array<string>;
          /** The latest source revisions the cluster was compared with, which are deployed only when syncStatus is Synced. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
          comparedRevisions: Array<string>;
          /** The source revisions last deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
          deployedRevisions: Array<string>;
          /** Warnings and errors about the application, such as ComparisonError or InvalidSpecError. */
          conditions: Array<{
            /** The condition type. */
            type: string;
            /** The explanation. */
            message: string | null;
            /** When the condition was last observed. */
            lastTransitionTime: string | null;
          }>;
          /** The current or most recent sync or rollback, or null when there is none or one has not started yet. */
          lastOperation: {
            /** The outcome so far: Running, Succeeded, Failed, Error or Terminating. */
            phase: string | null;
            /** What happened, including the error when the operation failed. */
            message: string | null;
            /** Whether this only previewed changes. A dry run that succeeds has deployed nothing. */
            dryRun: boolean;
            /** When the operation started. */
            startedAt: string | null;
            /** When the operation finished. */
            finishedAt: string | null;
            /** The user who started the operation, or null for automated sync. */
            initiatedBy: string | null;
            /** The source revisions being deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
            revisions: Array<string>;
            /** The resources and hooks that failed. */
            failedResources: Array<{
              /** The API group, empty for core resources. */
              group: string;
              /** The resource kind. */
              kind: string;
              /** The namespace holding the resource, or null when it is cluster-scoped. */
              namespace: string | null;
              /** The resource name. */
              name: string;
              /** Why the resource failed. */
              message: string | null;
            }>;
          } | null;
          /** Past deployments that can be rolled back to, newest first. */
          history: Array<{
            /** The history ID to pass to rollback_application. */
            id: number;
            /** The source revisions deployed. One per source, in source order: a commit SHA for Git or a chart version for Helm. */
            revisions: Array<string>;
            /** When the deployment finished. */
            deployedAt: string | null;
            /** The user who deployed it, or null for automated sync. */
            initiatedBy: string | null;
          }>;
          /** The resources the application manages directly. Use get_resource_tree for their pods. */
          resources: Array<{
            /** The API group, empty for core resources. */
            group: string;
            /** The resource kind. */
            kind: string;
            /** The namespace holding the resource, or null when it is cluster-scoped. */
            namespace: string | null;
            /** The resource name. */
            name: string;
            /** The API version. */
            version: string;
            /** Whether this resource matches the source. */
            syncStatus: string | null;
            /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
            healthStatus: string | null;
            /** Why the health is what it is, when Argo CD explains it. */
            healthMessage: string | null;
            /** Whether the resource is gone from the source but still in the cluster. */
            requiresPruning: boolean;
          }>;
        };
      };
    };
    /** Start returning an application to an earlier deployment from its history. Argo CD refuses this while auto-sync is on; revert the change in Git instead. Resources added since are left in place. Call get_application until operationInProgress is false. */
    "argocd.rollback_application": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /**
         * The ID of the deployment to return to, from get_application's history.
         * @minimum 0
         */
        historyId: number;
        /** Preview the rollback without changing the cluster. */
        dryRun?: boolean;
      };
      output: {
        /** The application. */
        application: {
          /** The application name. */
          name: string;
          /** The namespace holding the Application itself. */
          namespace: string | null;
          /** The project the application belongs to. */
          project: string | null;
          /** Labels on the application. */
          labels: Record<string, string>;
          /** Where the manifests come from. */
          sources: Array<{
            /** The Git, Helm or OCI repository URL. */
            repoURL: string;
            /** The directory inside a Git repository. */
            path: string | null;
            /** The chart name for a Helm repository. */
            chart: string | null;
            /** The branch, tag, commit or chart version being tracked. */
            targetRevision: string | null;
          }>;
          /** The cluster and namespace the application deploys to. */
          destination: {
            /** The cluster API server URL, when the cluster is selected by URL. */
            server: string | null;
            /** The cluster name, when the cluster is selected by name. */
            name: string | null;
            /** The default namespace for the application's resources. */
            namespace: string | null;
          };
          /** Whether Argo CD syncs this application by itself. Rollback is refused while it does. */
          autoSync: boolean;
          /** Whether the cluster matches the source: Synced, OutOfSync, Unknown. */
          syncStatus: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** When the health last changed. */
          healthChangedAt: string | null;
          /** Whether a sync or rollback is requested or running. */
          operationInProgress: boolean;
          /** The container images the application runs. */
          images: Array<string>;
        };
      };
    };
    /** Run an action on one resource, such as restarting a Deployment or promoting or aborting an Argo Rollout. Call list_resource_actions first to see what is available. With self-healing on, Argo CD may revert changes such as scale. */
    "argocd.run_resource_action": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /** The resource, as get_application or get_resource_tree reports it. */
        resource: {
          /** The API group, such as apps. Omit for core resources such as Pod and Service. */
          group?: string;
          /**
           * The API version, such as v1.
           * @minLength 1
           */
          version: string;
          /**
           * The resource kind, such as Deployment or Pod.
           * @minLength 1
           */
          kind: string;
          /**
           * The namespace holding the resource. Omit for cluster-scoped resources.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name: string;
        };
        /**
         * The action name, from list_resource_actions.
         * @minLength 1
         */
        action: string;
        /** Values for the action's parameters, such as { "replicas": "3" }. */
        parameters?: Record<string, string>;
      };
      output: {
        /** The application name. */
        application: string;
        /** The action that ran. */
        action: string;
        /** Whether Argo CD ran the action. */
        completed: boolean;
      };
    };
    /** Start deploying an application from its source. Resources removed from the source are left in place. Set dryRun to preview. The sync runs in the background: call get_application until operationInProgress is false. */
    "argocd.sync_application": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
        /**
         * Deploy this branch, tag, commit or chart version instead of the tracked one. Only for an application with one source, and refused while auto-sync is on.
         * @minLength 1
         */
        revision?: string;
        /**
         * Deploy these revisions instead of the tracked ones, for an application with multiple sources.
         * @minItems 1
         */
        sourceRevisions?: Array<{
          /**
           * Which source, counting from 1.
           * @exclusiveMinimum 0
           */
          position: number;
          /**
           * The branch, tag, commit or chart version to deploy.
           * @minLength 1
           */
          revision: string;
        }>;
        /**
         * Sync only these resources. A partial sync is not added to the deployment history.
         * @minItems 1
         */
        resources?: Array<{
          /** The API group, such as apps. Omit for core resources such as Pod and Service. */
          group?: string;
          /**
           * The resource kind, such as Deployment or Pod.
           * @minLength 1
           */
          kind: string;
          /**
           * The namespace holding the resource. Omit for cluster-scoped resources.
           * @minLength 1
           */
          namespace?: string;
          /**
           * The resource name.
           * @minLength 1
           */
          name: string;
        }>;
        /** Preview the sync without changing the cluster. */
        dryRun?: boolean;
      };
      output: {
        /** The application. */
        application: {
          /** The application name. */
          name: string;
          /** The namespace holding the Application itself. */
          namespace: string | null;
          /** The project the application belongs to. */
          project: string | null;
          /** Labels on the application. */
          labels: Record<string, string>;
          /** Where the manifests come from. */
          sources: Array<{
            /** The Git, Helm or OCI repository URL. */
            repoURL: string;
            /** The directory inside a Git repository. */
            path: string | null;
            /** The chart name for a Helm repository. */
            chart: string | null;
            /** The branch, tag, commit or chart version being tracked. */
            targetRevision: string | null;
          }>;
          /** The cluster and namespace the application deploys to. */
          destination: {
            /** The cluster API server URL, when the cluster is selected by URL. */
            server: string | null;
            /** The cluster name, when the cluster is selected by name. */
            name: string | null;
            /** The default namespace for the application's resources. */
            namespace: string | null;
          };
          /** Whether Argo CD syncs this application by itself. Rollback is refused while it does. */
          autoSync: boolean;
          /** Whether the cluster matches the source: Synced, OutOfSync, Unknown. */
          syncStatus: string | null;
          /** The health: Healthy, Progressing, Degraded, Suspended, Missing, Unknown. Null when Argo CD does not assess it. */
          healthStatus: string | null;
          /** Why the health is what it is, when Argo CD explains it. */
          healthMessage: string | null;
          /** When the health last changed. */
          healthChangedAt: string | null;
          /** Whether a sync or rollback is requested or running. */
          operationInProgress: boolean;
          /** The container images the application runs. */
          images: Array<string>;
        };
      };
    };
    /** Stop an application's running sync or rollback. Changes already applied are not undone. */
    "argocd.terminate_operation": {
      input: {
        /**
         * The application name.
         * @minLength 1
         * @maxLength 253
         * @pattern ^[a-z0-9]([-a-z0-9.]*[a-z0-9])?$
         */
        application: string;
        /**
         * The namespace holding the Application itself. Only needed for applications kept outside Argo CD's own namespace.
         * @minLength 1
         */
        appNamespace?: string;
        /**
         * The project the application must belong to. An application in another project is treated as not found.
         * @minLength 1
         */
        project?: string;
      };
      output: {
        /** The application name. */
        application: string;
        /** Whether Argo CD accepted the request to stop. */
        terminationRequested: boolean;
      };
    };
  }
}
