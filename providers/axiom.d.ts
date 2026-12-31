import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Replace all labels of one dashboard, dataset, monitor, or notifier. A label that is not in the list is removed from it, so read the current ones with get_label_assignments first. Axiom skips a label ID that does not exist, so compare labelIds in the answer. The token needs the update capability of the resource, such as monitors|update, and none for labels. */
    "axiom.assign_labels": {
      input: {
        /**
         * IDs of all labels that the resource should have, as list_labels returns them. An empty list removes all labels.
         * @maxItems 500
         */
        labelIds: Array<string>;
        /** The resource. Set type and id, or type, templateId, and dataset. */
        target: Record<string, unknown>;
      };
      output: {
        /** The labels of one resource. */
        assignment: {
          /** The resource. */
          target?: {
            /** Kind of the resource. */
            type?: "dashboard" | "integration_dashboard" | "dataset" | "monitor" | "notifier";
            /** The uid of a dashboard or an integration dashboard, the name of a dataset, or the ID of a monitor or a notifier. */
            id?: string;
            /** Dataset name of an integration dashboard that has a templateId. */
            dataset?: string;
            /**
             * Template key, such as k8s.stats, of an integration dashboard that the Axiom console generates. It has no spaces.
             * @maxLength 128
             */
            templateId?: string;
            [key: string]: unknown;
          };
          /** IDs of the assigned labels, in no fixed order. */
          labelIds?: Array<string>;
          [key: string]: unknown;
        };
      };
    };
    /** Create an annotation, which marks an event, such as a deployment, on the charts of one or more datasets. The datasets must exist. Without time, Axiom uses the time of the request. */
    "axiom.create_annotation": {
      input: {
        /**
         * Names of the datasets whose charts show the annotation.
         * @minItems 1
         */
        datasets: Array<string>;
        /**
         * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
         * @minLength 1
         * @maxLength 256
         * @pattern ^[a-z0-9-]+$
         */
        type: string;
        /**
         * Short text that the charts show.
         * @maxLength 256
         */
        title?: string;
        /**
         * Longer text about the event.
         * @maxLength 512
         */
        description?: string;
        /**
         * Link to more about the event, such as a pull request.
         * @maxLength 512
         */
        url?: string;
        /**
         * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
         * @format date-time
         */
        time?: string;
        /**
         * End of an event that lasted, in RFC 3339. It must not be before time.
         * @format date-time
         */
        endTime?: string;
      };
      output: {
        /** The annotation. */
        annotation: {
          /** Annotation ID. */
          id?: string;
          /**
           * Names of the datasets whose charts show the annotation.
           * @minItems 1
           */
          datasets?: Array<string>;
          /**
           * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
           * @minLength 1
           * @maxLength 256
           * @pattern ^[a-z0-9-]+$
           */
          type?: string;
          /**
           * Short text that the charts show.
           * @maxLength 256
           */
          title?: string;
          /**
           * Longer text about the event.
           * @maxLength 512
           */
          description?: string;
          /**
           * Link to more about the event, such as a pull request.
           * @maxLength 512
           */
          url?: string;
          /**
           * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
           * @format date-time
           */
          time?: string;
          /**
           * End of the event.
           * @format date-time
           */
          endTime?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Create an API token and get its secret in the field token. Axiom shows the secret only in this answer, so store it in a safe place at once. The secret also becomes part of this conversation. To avoid that, a user can create the token in Axiom under Settings > API tokens. Grant at least one capability, and only capabilities that this connection has itself. The capabilities of a token cannot be changed later. */
    "axiom.create_api_token": {
      input: {
        /**
         * Token name.
         * @minLength 1
         */
        name: string;
        /** Token description. */
        description?: string;
        /**
         * Time in RFC 3339 when the token stops working, such as 2027-01-01T00:00:00Z. Without it, the token does not expire.
         * @format date-time
         */
        expiresAt?: string | null;
        /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
        datasetCapabilities?: Record<string, {
            /** Add events. */
            ingest?: Array<"create">;
            /** Run queries. */
            query?: Array<"read">;
            /** Share the dataset with others. */
            share?: Array<"create" | "read" | "delete">;
            /** Saved queries. */
            starredQueries?: Array<"create" | "read" | "update" | "delete">;
            /** Delete old data. */
            trim?: Array<"update">;
            /** Delete fields from the schema. */
            vacuum?: Array<"update">;
            /** Fields that Axiom computes in a query. */
            virtualFields?: Array<"create" | "read" | "update" | "delete">;
          }>;
        /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
        orgCapabilities?: {
          /** Permissions for annotations. */
          annotations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for api tokens. */
          apiTokens?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for audit log. */
          auditLog?: Array<"read">;
          /** Plan and billing settings. */
          billing?: Array<"read" | "update">;
          /** Permissions for dashboards. */
          dashboards?: Array<"create" | "read" | "update" | "delete">;
          /** Datasets and their fields. Access to the events is in datasetCapabilities. */
          datasets?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for endpoints. */
          endpoints?: Array<"create" | "read" | "update" | "delete">;
          /** Apps that are connected to Axiom. */
          integrations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for labels. */
          labels?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for monitors. */
          monitors?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for notifiers. */
          notifiers?: Array<"create" | "read" | "update" | "delete">;
          /** Roles and groups. */
          rbac?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for shared access keys. */
          sharedAccessKeys?: Array<"read" | "update">;
          /** Members of the organization and their roles. */
          users?: Array<"create" | "read" | "update" | "delete">;
          /** Views themselves. Access to their data is in viewCapabilities. */
          views?: Array<"create" | "read" | "update" | "delete">;
        };
        /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
        viewCapabilities?: Record<string, {
            /** Run queries. */
            query?: Array<"read">;
            /** Share the view with others. */
            share?: Array<"create" | "read" | "delete">;
          }>;
      };
      output: {
        /** The new API token with its secret. */
        apiToken: {
          /** API token ID. */
          id?: string;
          /** Token name. */
          name?: string;
          /** Token description. */
          description?: string;
          /**
           * Time when the token stops working.
           * @format date-time
           */
          expiresAt?: string | null;
          /**
           * Time of the last request that did not add events.
           * @format date-time
           */
          apiLastUsed?: string | null;
          /**
           * Time of the last request that added events.
           * @format date-time
           */
          ingestLastUsed?: string | null;
          /** Identity of the token in the audit log. */
          auditIdentity?: string;
          /** Whether the token has a SAML sign-in. */
          samlAuthenticated?: boolean;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          /** Secret of the token, which programs send to Axiom. Axiom shows it only in this answer. */
          token?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a correlation group, which tells Axiom which logs, traces, and metrics datasets belong together. Set at least one dataset. Axiom refuses a slug or a dataset that another group has. */
    "axiom.create_correlation_group": {
      input: Record<string, unknown>;
      output: {
        /** A correlation group. */
        correlationGroup: {
          /** ID of the correlation group. The actions use slug instead. */
          id?: string;
          /**
           * Display name of the correlation group.
           * @minLength 1
           * @maxLength 255
           */
          name?: string;
          /**
           * Slug of the correlation group, such as checkout. An update with a different slug renames the group.
           * @minLength 1
           * @maxLength 255
           * @pattern ^[a-z0-9_-]+$
           */
          slug?: string;
          /**
           * Name of the logs dataset.
           * @minLength 1
           * @maxLength 80
           */
          logsDataset?: string;
          /**
           * Name of the traces dataset.
           * @minLength 1
           * @maxLength 80
           */
          tracesDataset?: string;
          /**
           * Name of the metrics dataset.
           * @minLength 1
           * @maxLength 80
           */
          metricsDataset?: string;
          /** Time of the creation in RFC 3339. */
          createdAt?: string;
          /** Time of the last change in RFC 3339. */
          updatedAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a dashboard. Read an existing dashboard with get_dashboard first, because its document shows what each chart type needs. Axiom refuses a uid that another dashboard has. */
    "axiom.create_dashboard": {
      input: {
        /** The dashboard document. The full schema is https://axiom.co/docs/schemas/dashboard.json. Axiom refuses a top-level field that the schema does not have. */
        dashboard: {
          /**
           * Dashboard name.
           * @minLength 1
           * @maxLength 100
           */
          name: string;
          /** User ID of the owner, or X-AXIOM-EVERYONE to share the dashboard with the whole organization. An API token can only read shared dashboards. */
          owner: string;
          /**
           * Dashboard description.
           * @maxLength 1000
           */
          description?: string;
          /**
           * The charts.
           * @maxItems 200
           */
          charts: Array<{
            /**
             * ID of the chart, which is unique in the dashboard.
             * @minLength 1
             * @maxLength 200
             */
            id: string;
            /** Chart type. */
            type: "TimeSeries" | "Heatmap" | "LogStream" | "Pie" | "Scatter" | "Table" | "TopK" | "Statistic" | "Gauge" | "Note" | "MonitorList" | "SmartFilter" | "Spacer" | "Visualize";
            /**
             * Title of the chart. A Note has none.
             * @minLength 1
             * @maxLength 500
             */
            name?: string;
            /** Query of the chart. Set either apl or mpl. Note, MonitorList, SmartFilter, and Spacer have no query. */
            query?: {
              /**
               * APL query for logs, traces, or events.
               * @minLength 1
               * @maxLength 500000
               */
              apl?: string;
              /**
               * MPL query for metrics.
               * @minLength 1
               * @maxLength 500000
               */
              mpl?: string;
              [key: string]: unknown;
            };
            /**
             * ID of the section that contains the chart. Without it, the chart is above the first section. A SmartFilter cannot have one.
             * @format uuid
             */
            sectionId?: string;
            [key: string]: unknown;
          }>;
          /**
           * Position and size of the charts on a grid of 12 columns. Every chart needs exactly one entry.
           * @maxItems 200
           */
          layout: Array<{
            /**
             * ID of the chart.
             * @minLength 1
             * @maxLength 200
             */
            i: string;
            /**
             * Column where the chart starts.
             * @minimum 0
             * @maximum 11
             */
            x: number;
            /**
             * Row where the chart starts.
             * @minimum 0
             */
            y: number | null;
            /**
             * Width in columns.
             * @minimum 1
             * @maximum 12
             */
            w: number;
            /**
             * Height in rows.
             * @minimum 0.5
             * @maximum 100
             */
            h: number;
            [key: string]: unknown;
          }>;
          /**
           * Sections that group charts, from top to bottom.
           * @maxItems 1000
           */
          sections?: Array<{
            /**
             * ID of the section, a UUID.
             * @format uuid
             */
            id: string;
            /**
             * Section title.
             * @minLength 1
             * @maxLength 200
             */
            title: string;
            /** Whether the section is closed when the dashboard opens. */
            defaultCollapsed?: boolean;
            [key: string]: unknown;
          }>;
          /** Seconds between two automatic refreshes. 0 turns them off. */
          refreshTime: 0 | 15 | 60 | 300;
          /** Version of the document format. */
          schemaVersion: 2;
          /**
           * Start of the time range. It is relative, such as qr-now-1h, or Unix time in milliseconds as a string.
           * @minLength 1
           * @maxLength 100
           */
          timeWindowStart: string;
          /**
           * End of the time range. It is qr-now for a relative start, or Unix time in milliseconds as a string.
           * @minLength 1
           * @maxLength 100
           */
          timeWindowEnd: string;
          /** How far back the period is that the charts compare with, such as -1d. Leave it out for no comparison, or when againstTimestamp is set. */
          against?: "-1h" | "-3h" | "-6h" | "-12h" | "-1d" | "-3d" | "-7d" | "-1w" | "-2w" | "-3w" | "-30d" | "-60d" | "-90d";
          /**
           * Time that the charts compare with, in ISO 8601, relative such as now-1d, or as Unix time in milliseconds. Leave it out when against is set.
           * @maxLength 100
           */
          againstTimestamp?: string;
          /**
           * UID of the dashboard. Leave it out of a document that you copy to a new dashboard.
           * @pattern ^[A-Za-z0-9_-]{1,128}$
           */
          uid?: string;
          [key: string]: unknown;
        };
        /**
         * UID for the new dashboard, with letters, digits, underscores, and hyphens. Axiom generates one when you leave it out.
         * @minLength 1
         */
        uid?: string;
        /**
         * IDs of the labels that the resource gets. The list replaces the labels that are assigned now, and an empty list removes them. Leave it out to keep them.
         * @maxItems 500
         */
        labelIds?: Array<string>;
        /** Short note about the change. */
        message?: string;
      };
      output: {
        /** What Axiom saved. */
        result: {
          /** Whether the dashboard is new. */
          status?: "created" | "updated";
          /** Whether the save overwrote a dashboard. */
          overwritten?: boolean;
          /** A dashboard. */
          dashboard?: {
            /** UID, which other actions take as dashboard_uid. */
            uid?: string;
            /** Dashboard ID. The actions use uid instead. */
            id?: string;
            /** A managed dashboard is a saved one. An integration dashboard is one that Axiom generates for a dataset, and nobody can change it. */
            type?: "managed" | "integration";
            /** The dashboard document, in the form that update_dashboard takes. */
            dashboard?: Record<string, unknown>;
            /** Version of the last save. An integration dashboard has none. */
            version?: number | null;
            /** Time of the creation in RFC 3339. An integration dashboard has none. */
            createdAt?: string | null;
            /** Who created the dashboard. An integration dashboard has none. */
            createdBy?: string | null;
            /** Time of the last save in RFC 3339. An integration dashboard has none. */
            updatedAt?: string | null;
            /** Who saved the dashboard last. An integration dashboard has none. */
            updatedBy?: string | null;
            /** Whether the last save came from the MCP server of Axiom. */
            updatedByAgent?: boolean;
            /** IDs of the assigned labels. */
            labelIds?: Array<string>;
            /** Names of the assigned labels. */
            labelNames?: Array<string>;
            /** The assigned labels. Absent with exclude set to labels. */
            labels?: Array<{
              /** Label ID, which starts with lbl_. */
              id?: string;
              /** Label name. */
              name?: string;
              /** Label description. */
              description?: string | null;
              /** Color of the label. */
              color?: {
                /** Color source for this label. */
                type?: "palette";
                /** Name. */
                name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
                [key: string]: unknown;
              };
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Create an Axiom dataset. Its region cannot be changed later. */
    "axiom.create_dataset": {
      input: {
        /**
         * The unique Axiom dataset name.
         * @minLength 1
         */
        name: string;
        /** The dataset description. */
        description?: string;
        /**
         * The region that stores the data, such as cloud.us-east-1.aws. Without it, Axiom uses the default region of the organization. Another region needs an add-on.
         * @minLength 1
         */
        edgeDeployment?: string;
        /** The Axiom dataset kind. The default is axiom:events:v1. */
        kind?: "otel:metrics:v1" | "otel:traces:v1" | "otel:logs:v1" | "axiom:events:v1";
        /** The number of days Axiom should retain data in the dataset. It cannot be more than the plan allows. */
        retentionDays?: number;
        /** Axiom ignores it. Set retentionDays instead. */
        useRetentionPeriod?: boolean;
        /**
         * Optional referrer slug sent as the create dataset query parameter.
         * @minLength 1
         */
        referrer?: string;
      };
      output: {
        /** An Axiom dataset resource. */
        dataset?: {
          /** Whether the dataset can accept writes with the current token. */
          canWrite?: boolean;
          /** The RFC3339-formatted time when the dataset was created. */
          created?: string;
          /** The dataset description. */
          description?: string;
          /** The edge deployment assigned to the dataset. */
          edgeDeployment?: string;
          /** The Axiom dataset ID. */
          id?: string;
          /** The Axiom dataset kind. */
          kind?: string;
          /** Map fields configured on the dataset. Null when it has none. */
          mapFields?: Array<string> | null;
          /** The unique Axiom dataset name. */
          name?: string;
          /** The number of days Axiom retains data in the dataset. */
          retentionDays?: number;
          /** The organization ID that shared this dataset when applicable. */
          sharedByOrg?: string;
          /** The RFC3339-formatted time when the dataset was last updated. */
          updatedAt?: string;
          /** Whether the dataset uses a retention period. */
          useRetentionPeriod?: boolean;
          /** The display name of the dataset creator. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a group. Its members get the roles of the group in addition to their own role. All roles must exist, and nobody can add themselves as a member. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.create_group": {
      input: {
        /**
         * Group name. It must be unique.
         * @minLength 1
         */
        name: string;
        /** Group description. */
        description?: string;
        /** IDs of the users in the group, as list_users returns them. */
        members?: Array<string>;
        /** IDs of the roles that every member gets: custom roles, as list_roles returns them, or the built-in roles axiom-owner, axiom-admin, axiom-user, axiom-read-only, and axiom-none. */
        roles?: Array<string>;
      };
      output: {
        /** A group. */
        group: {
          /** Group ID. */
          id?: string;
          /** Group name. */
          name?: string;
          /** Group description. */
          description?: string;
          /** IDs of the users in the group. */
          members?: Array<string>;
          /** IDs of the roles that every member gets. */
          roles?: Array<string>;
          /** Whether the group comes from an identity provider. Axiom does not delete such a group or change its members. */
          isManaged?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Create a label. Use assign_labels to put it on a resource. */
    "axiom.create_label": {
      input: {
        /**
         * Label name. No other label may have it.
         * @minLength 1
         * @maxLength 128
         */
        name: string;
        /**
         * Label description.
         * @maxLength 512
         */
        description?: string | null;
        /** Color of the label. The type is always palette. */
        color?: {
          /** Color source for this label. */
          type: "palette";
          /** Name. */
          name: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
        };
      };
      output: {
        /** A label. */
        label: {
          /** Label ID, which starts with lbl_. */
          id?: string;
          /** Label name. */
          name?: string;
          /** Label description. */
          description?: string | null;
          /** Color of the label. */
          color?: {
            /** Color source for this label. */
            type?: "palette";
            /** Name. */
            name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
            [key: string]: unknown;
          };
          /** How many resources carry the label. */
          resources_count?: {
            /** Number of dashboards. */
            dashboards?: number;
            /** Number of datasets. */
            datasets?: number;
            /** Number of monitors. */
            monitors?: number;
            /** Number of notifiers. */
            notifiers?: number;
            /** Number of all resources. */
            total?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Turn a field into a map field. Only events that arrive afterwards are stored that way. */
    "axiom.create_map_field": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Field name.
         * @minLength 1
         */
        name: string;
      };
      output: {
        /** The map field. */
        mapField: {
          /** Field name. */
          name?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a monitor, which runs a query at an interval and notifies its notifiers when the result meets a condition. Set aplQuery or mplQuery, and the fields that belong to the type. Axiom runs the query once before it saves the monitor, and saves nothing when the query fails. */
    "axiom.create_monitor": {
      input: Record<string, unknown>;
      output: {
        /** The monitor. */
        monitor: {
          /** Monitor ID. */
          id?: string;
          /**
           * Monitor name.
           * @minLength 1
           */
          name?: string;
          /** What triggers the monitor. Threshold compares a number with threshold. MatchEvent looks for matching events. AnomalyDetection looks for values that differ from those of earlier days. NewValues looks for values in the column trackedValue that did not occur before, and sends one notification for each of them. */
          type?: "Threshold" | "MatchEvent" | "AnomalyDetection" | "NewValues";
          /** Monitor description. */
          description?: string;
          /** The APL query that the monitor runs on an events dataset, such as ['web-logs'] | where status >= 500 | summarize count(). */
          aplQuery?: string;
          /** The MPL query that the monitor runs on a metrics dataset, in place of aplQuery. Read get_mpl_reference for the language. */
          mplQuery?: string;
          /** Column of the query result that the monitor checks. */
          columnName?: string;
          /**
           * Minutes between two runs.
           * @minimum 1
           */
          intervalMinutes?: number;
          /**
           * How many minutes of data each run reads. For a NewValues monitor, the default is intervalMinutes, and a lower value is not allowed.
           * @minimum 1
           */
          rangeMinutes?: number;
          /**
           * Seconds by which the time range of each run moves back, so that data that arrives late counts too. With 60, a run at 12:00 reads data up to 11:59.
           * @maximum 86400
           */
          secondDelay?: number;
          /** For Threshold monitors. How the value is compared with threshold: Below (<), BelowOrEqual (<=), Above (>), or AboveOrEqual (>=). AboveOrBelow triggers when the value is outside a range. */
          operator?: "Below" | "BelowOrEqual" | "Above" | "AboveOrEqual" | "AboveOrBelow";
          /** For Threshold monitors. The number that the value is compared with. */
          threshold?: number;
          /**
           * For AnomalyDetection monitors. How many earlier days the value is compared with.
           * @maximum 7
           */
          compareDays?: number;
          /**
           * For AnomalyDetection monitors. By how many percent the value may differ before the monitor triggers.
           * @maximum 100
           */
          tolerance?: number;
          /** For NewValues monitors only, and required for them. Column of the query result that the monitor checks for new values. */
          trackedValue?: string;
          /**
           * For NewValues monitors only. A value is new when it did not occur in this number of days.
           * @minimum 1
           */
          lookbackDays?: number;
          /** For NewValues monitors only. Values from this number of days before the first run count as known, so they do not trigger the monitor. It must not be more than lookbackDays. 0 turns this off. */
          backfillDays?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the latest runs count, with the current one. It works only together with triggerAfterNPositiveResults. */
          triggerFromNRuns?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the runs in triggerFromNRuns must meet the condition, and the current run must be one of them. With 3 in both fields, the monitor triggers after 3 such runs in a row. With 0 or without it, one run is enough. Axiom lowers a value that is above triggerFromNRuns. */
          triggerAfterNPositiveResults?: number;
          /** Whether the monitor also alerts when there is no data. */
          alertOnNoData?: boolean;
          /** IDs of the notifiers that get the notifications, as list_notifiers returns them. Without a notifier, the monitor sends nothing. */
          notifierIds?: Array<string>;
          /** Whether the monitor notifies by group of the query result. */
          notifyByGroup?: boolean;
          /** Whether every run sends a notification. */
          notifyEveryRun?: boolean;
          /** Whether a notification contains a chart of the query. */
          includeChart?: boolean;
          /** Whether a person can resolve the alert by hand. */
          resolvable?: boolean;
          /** Whether the monitor skips resolved alerts. */
          skipResolved?: boolean;
          /** Whether the monitor is off. */
          disabled?: boolean;
          /**
           * Time in RFC 3339 until which the monitor is off, such as 2026-12-01T00:00:00Z. Null means no such time.
           * @format date-time
           */
          disabledUntil?: string | null;
          /** Names of the datasets that the query reads. */
          datasets?: Array<string>;
          /** The latest error of a run. */
          lastError?: string;
          /** User ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Create a notifier, which sends the notifications of monitors to one channel, such as Slack or email. A monitor uses it when its notifierIds contain the ID. Axiom refuses a channel that is not enabled for the organization, and the Personal plan has only email and Discord. The answer contains the settings of the channel, such as webhook URLs and keys. */
    "axiom.create_notifier": {
      input: {
        /**
         * Notifier name.
         * @minLength 1
         */
        name: string;
        /** The channel and its settings. Set exactly one channel. */
        properties: {
          /** Email. */
          email?: {
            /** Email addresses that get the notifications. */
            emails?: Array<string>;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Slack, with an incoming webhook. */
          slack?: {
            /** URL of the incoming webhook. */
            slackUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Discord, with a bot. */
          discord?: {
            /** ID of the Discord channel. */
            discordChannel?: string;
            /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
            discordToken?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Discord, with a webhook. */
          discordWebhook?: {
            /** URL of the Discord webhook. */
            discordWebhookUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Microsoft Teams, with a webhook. */
          microsoftTeams?: {
            /** URL of the Microsoft Teams webhook. */
            microsoftTeamsUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** PagerDuty. */
          pagerduty?: {
            /** Integration key that decides where PagerDuty sends the alert. */
            routingKey?: string;
            /** API token of PagerDuty. */
            token?: string;
          };
          /** Opsgenie. */
          opsgenie?: {
            /** API key of Opsgenie. */
            apiKey?: string;
            /** Whether the Opsgenie account is in the EU region. */
            isEU?: boolean;
          };
          /** Alerts in Jira Service Management. */
          jiraServiceManagement?: {
            /**
             * API key of an API integration in Jira Service Management.
             * @minLength 1
             */
            apiKey: string;
          };
          /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
          webhook?: {
            /** URL that gets the notifications. */
            url?: string;
          };
          /** A webhook with your own headers and body. */
          customWebhook?: {
            /**
             * URL that gets the notifications. It must use HTTPS.
             * @minLength 1
             */
            url: string;
            /**
             * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
             * @minLength 1
             */
            body: string;
            /** HTTP headers of the request, by name. */
            headers?: Record<string, string>;
            /** HTTP headers with secret values, such as Authorization, by name. */
            secretHeaders?: Record<string, string>;
          };
          /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
          amp?: {
            /**
             * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
             * @minLength 1
             */
            webhookUrl: string;
          };
          /** The API channel of a published ChatGPT workspace agent. */
          chatgptWorkspaceAgent?: {
            /**
             * Trigger ID of the API channel, which starts with agtch_.
             * @minLength 1
             */
            triggerId: string;
            /**
             * Access token of ChatGPT. It needs the scope Workspace Agents.
             * @minLength 1
             */
            token: string;
          };
          /** A Claude Code routine. */
          claudeCode?: {
            /**
             * Routine ID from the API trigger of the routine.
             * @minLength 1
             */
            routineId: string;
            /**
             * Bearer token of the routine.
             * @minLength 1
             */
            token: string;
          };
          /** A Cursor automation. */
          cursor?: {
            /**
             * Webhook URL of the automation.
             * @minLength 1
             */
            webhookUrl: string;
            /**
             * Bearer token of the webhook.
             * @minLength 1
             */
            token: string;
          };
        };
        /**
         * Time in RFC 3339 until which the notifier is off, such as 2026-12-01T00:00:00Z. Without it, the notifier is on.
         * @format date-time
         */
        disabledUntil?: string;
        /**
         * IDs of the labels that the resource gets. The list replaces the labels that are assigned now, and an empty list removes them. Leave it out to keep them.
         * @maxItems 500
         */
        labelIds?: Array<string>;
      };
      output: {
        /** The notifier. */
        notifier: {
          /** Notifier ID. */
          id?: string;
          /** Notifier name. */
          name?: string;
          /** The channel and its settings, which can be secret. */
          properties?: {
            /** Email. */
            email?: {
              /** Email addresses that get the notifications. */
              emails?: Array<string>;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Slack, with an incoming webhook. */
            slack?: {
              /** URL of the incoming webhook. */
              slackUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a bot. */
            discord?: {
              /** ID of the Discord channel. */
              discordChannel?: string;
              /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
              discordToken?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a webhook. */
            discordWebhook?: {
              /** URL of the Discord webhook. */
              discordWebhookUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Microsoft Teams, with a webhook. */
            microsoftTeams?: {
              /** URL of the Microsoft Teams webhook. */
              microsoftTeamsUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** PagerDuty. */
            pagerduty?: {
              /** Integration key that decides where PagerDuty sends the alert. */
              routingKey?: string;
              /** API token of PagerDuty. */
              token?: string;
              [key: string]: unknown;
            };
            /** Opsgenie. */
            opsgenie?: {
              /** API key of Opsgenie. */
              apiKey?: string;
              /** Whether the Opsgenie account is in the EU region. */
              isEU?: boolean;
              [key: string]: unknown;
            };
            /** Alerts in Jira Service Management. */
            jiraServiceManagement?: {
              /**
               * API key of an API integration in Jira Service Management.
               * @minLength 1
               */
              apiKey: string;
              [key: string]: unknown;
            };
            /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
            webhook?: {
              /** URL that gets the notifications. */
              url?: string;
              [key: string]: unknown;
            };
            /** A webhook with your own headers and body. */
            customWebhook?: {
              /**
               * URL that gets the notifications. It must use HTTPS.
               * @minLength 1
               */
              url: string;
              /**
               * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
               * @minLength 1
               */
              body: string;
              /** HTTP headers of the request, by name. */
              headers?: Record<string, string>;
              /** HTTP headers with secret values, such as Authorization, by name. */
              secretHeaders?: Record<string, string>;
              [key: string]: unknown;
            };
            /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
            amp?: {
              /**
               * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
               * @minLength 1
               */
              webhookUrl: string;
              [key: string]: unknown;
            };
            /** The API channel of a published ChatGPT workspace agent. */
            chatgptWorkspaceAgent?: {
              /**
               * Trigger ID of the API channel, which starts with agtch_.
               * @minLength 1
               */
              triggerId: string;
              /**
               * Access token of ChatGPT. It needs the scope Workspace Agents.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Claude Code routine. */
            claudeCode?: {
              /**
               * Routine ID from the API trigger of the routine.
               * @minLength 1
               */
              routineId: string;
              /**
               * Bearer token of the routine.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Cursor automation. */
            cursor?: {
              /**
               * Webhook URL of the automation.
               * @minLength 1
               */
              webhookUrl: string;
              /**
               * Bearer token of the webhook.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Whether Axiom turned the notifier off because deliveries failed again and again. It is false when a user set disabledUntil. */
          disabled?: boolean;
          /** Time until which the notifier is off. Null when it is on. */
          disabledUntil?: string | null;
          /** The error for which Axiom turned the notifier off. Always empty for email. */
          lastError?: string;
          /** Email address or user ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Create an organization on the Personal plan. The user who owns the token becomes its owner. Axiom limits how many organizations a user can have. The other actions keep working in the organization of this connection, not in the new one. Needs a connection with a personal access token. */
    "axiom.create_organization": {
      input: {
        /**
         * Organization name.
         * @minLength 1
         */
        name: string;
        /**
         * Edge deployment that stores the data of the organization, such as cloud.us-east-1.aws. It cannot be changed later.
         * @minLength 1
         */
        edgeDeployment?: string;
      };
      output: {
        /** An organization. */
        organization: {
          /** Organization ID. */
          id?: string;
          /** Organization name. */
          name?: string;
          /** Role of the user in the organization. */
          role?: string;
          /** Main email address of the organization. */
          primaryEmail?: string;
          /** Edge deployment that stores the data of a new dataset. */
          defaultEdgeDeployment?: string;
          /** Plan, such as personal, axiomCloud, or enterprise. */
          plan?: string;
          /** Time when the plan started. */
          planCreated?: string;
          /** State of the payments: na, success, failed, or blocked. */
          paymentStatus?: string;
          /** Time of the first failed payment. */
          firstFailedPayment?: string;
          /** Time when Axiom last updated the usage. */
          lastUsageSync?: string;
          /** What the plan includes, and its limits. */
          license?: {
            /** License ID. */
            id?: string;
            /** Plan of the license. */
            tier?: string;
            /** Who issued the license. */
            issuer?: string;
            /** Who the license is for. */
            issuedTo?: string;
            /**
             * Time when the license was issued.
             * @format date-time
             */
            issuedAt?: string;
            /**
             * Time when the license starts.
             * @format date-time
             */
            validFrom?: string;
            /**
             * Time when the license ends.
             * @format date-time
             */
            expiresAt?: string | null;
            /**
             * Start of the billing period.
             * @format date-time
             */
            billingPeriodStart?: string;
            /**
             * End of the billing period.
             * @format date-time
             */
            billingPeriodEnd?: string;
            /** Data that can be added in a month, in GB. */
            monthlyIngestGb?: number;
            /** Query compute in a month, in GB-hours. */
            monthlyQueryGbHours?: number;
            /** Storage in GB. */
            storageAllowanceGB?: number;
            /** API requests in a second. */
            apiRateLimitPerSecond?: number;
            /** Number of users. */
            maxUsers?: number;
            /** Number of datasets. */
            maxDatasets?: number;
            /** Number of fields in a dataset. */
            maxFields?: number;
            /** Number of monitors. */
            maxMonitors?: number;
            /** Number of endpoints. */
            maxEndpoints?: number;
            /** Longest time range of a query, in seconds. */
            maxQueryWindowSeconds?: number;
            /** Longest time range of the audit log, in seconds. */
            maxAuditWindowSeconds?: number;
            /** Sign-in methods. */
            withAuths?: Array<string>;
            /** Whether each feature is on, by feature name. */
            features?: Record<string, boolean>;
            /** Edge deployment that is the default. */
            defaultEdgeDeployment?: string;
            /** Edge deployments that the organization can use. */
            edgeDeployments?: Array<string>;
            [key: string]: unknown;
          };
          /** Time when the organization was created. */
          metaCreated?: string;
          /** Time when the organization was last changed. */
          metaModified?: string;
          /** Version of the organization record. */
          metaVersion?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a custom role, which is a set of capabilities. Give it to a user with update_user_role, or to a group with create_group or update_group. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.create_role": {
      input: {
        /**
         * Role name. It must be unique and must not start with axiom-.
         * @minLength 1
         */
        name: string;
        /** Role description. */
        description?: string;
        /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
        datasetCapabilities?: Record<string, {
            /** Add events. */
            ingest?: Array<"create">;
            /** Run queries. */
            query?: Array<"read">;
            /** Share the dataset with others. */
            share?: Array<"create" | "read" | "delete">;
            /** Saved queries. */
            starredQueries?: Array<"create" | "read" | "update" | "delete">;
            /** Delete old data. */
            trim?: Array<"update">;
            /** Delete fields from the schema. */
            vacuum?: Array<"update">;
            /** Fields that Axiom computes in a query. */
            virtualFields?: Array<"create" | "read" | "update" | "delete">;
          }>;
        /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
        orgCapabilities?: {
          /** Permissions for annotations. */
          annotations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for api tokens. */
          apiTokens?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for audit log. */
          auditLog?: Array<"read">;
          /** Plan and billing settings. */
          billing?: Array<"read" | "update">;
          /** Permissions for dashboards. */
          dashboards?: Array<"create" | "read" | "update" | "delete">;
          /** Datasets and their fields. Access to the events is in datasetCapabilities. */
          datasets?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for endpoints. */
          endpoints?: Array<"create" | "read" | "update" | "delete">;
          /** Apps that are connected to Axiom. */
          integrations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for labels. */
          labels?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for monitors. */
          monitors?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for notifiers. */
          notifiers?: Array<"create" | "read" | "update" | "delete">;
          /** Roles and groups. */
          rbac?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for shared access keys. */
          sharedAccessKeys?: Array<"read" | "update">;
          /** Members of the organization and their roles. */
          users?: Array<"create" | "read" | "update" | "delete">;
          /** Views themselves. Access to their data is in viewCapabilities. */
          views?: Array<"create" | "read" | "update" | "delete">;
        };
        /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
        viewCapabilities?: Record<string, {
            /** Run queries. */
            query?: Array<"read">;
            /** Share the view with others. */
            share?: Array<"create" | "read" | "delete">;
          }>;
      };
      output: {
        /** A custom role. */
        role: {
          /** Role ID. */
          id?: string;
          /** Role name. */
          name?: string;
          /** Role description. */
          description?: string;
          /** IDs of the users who have the role directly, not through a group. */
          members?: Array<string>;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        };
      };
    };
    /** Save an APL query under a name. It belongs to the user of the token. */
    "axiom.create_saved_query": {
      input: {
        /**
         * Name of the saved query.
         * @minLength 1
         */
        name: string;
        /** The query and its options. */
        query: {
          /**
           * The APL query.
           * @minLength 1
           */
          apl: string;
          /** Start of the time range, in RFC 3339 or relative such as now-1h. */
          startTime?: string;
          /** End of the time range, in RFC 3339 or relative such as now. */
          endTime?: string;
          [key: string]: unknown;
        };
        /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
        dataset?: string;
        /** Texts to store with the query, by name. */
        metadata?: Record<string, string>;
      };
      output: {
        /** A saved query. */
        savedQuery: {
          /** ID of the saved query. */
          id?: string;
          /**
           * Name of the saved query.
           * @minLength 1
           */
          name?: string;
          /** The query and its options. */
          query?: {
            /**
             * The APL query.
             * @minLength 1
             */
            apl: string;
            /** Start of the time range, in RFC 3339 or relative such as now-1h. */
            startTime?: string;
            /** End of the time range, in RFC 3339 or relative such as now. */
            endTime?: string;
            [key: string]: unknown;
          };
          /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
          dataset?: string;
          /** Texts to store with the query, by name. */
          metadata?: Record<string, string>;
          /** Query language, which is apl. */
          kind?: string;
          /** User who saved the query. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Add a user to the organization. Axiom sends an invitation to the email address. Axiom refuses an address that is already a member, and a user above the limit of the plan. To give the role owner, the connection needs the personal access token of an owner. */
    "axiom.create_user": {
      input: {
        /**
         * Full name. It has no effect when the email address already has an Axiom account.
         * @minLength 1
         */
        name: string;
        /**
         * Email address, which gets the invitation.
         * @format email
         */
        email: string;
        /**
         * Role of the user: the ID of a custom role, as list_roles returns it, or one of the built-in roles owner, admin, user, read-only, and none. The names of the built-in roles have the prefix axiom- only in groups. The role.id in list_users shows the roles that members have now.
         * @minLength 1
         */
        role: string;
      };
      output: {
        /** A user. */
        user: {
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Store an APL query as a view. Other queries then use the name of the view in the place of a dataset. The token must be able to query the datasets of the view. The name cannot change later. */
    "axiom.create_view": {
      input: {
        /**
         * Name of the view. The first and the last character must be a letter or a digit. Between them, the characters -, _, and . are allowed too. No dataset or other view may have the name, and Axiom reserves some names, such as axiom-audit.
         * @minLength 1
         * @maxLength 80
         */
        name: string;
        /**
         * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
         * @minLength 1
         */
        aplQuery: string;
        /** View description. */
        description?: string;
      };
      output: {
        /** A view. */
        view: {
          /** Name of the view, which is also its ID. */
          name?: string;
          /**
           * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
           * @minLength 1
           */
          aplQuery?: string;
          /** View description. */
          description?: string;
          /** Datasets that the query reads. */
          datasets?: Array<string>;
          /** Region of the datasets. */
          edgeDeployment?: string;
          /** URL of the edge deployment that holds the datasets. */
          edgeDeploymentUrl?: string;
          /** ID of the organization that shares the view with this one. */
          sharedByOrg?: string;
          /** Name of the organization that shares the view with this one. */
          sharedByOrgName?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Add a virtual field to a dataset. Queries can then use its name instead of the expression. Axiom refuses a name that another virtual field of the dataset has, and an expression that is not valid APL. */
    "axiom.create_virtual_field": {
      input: {
        /**
         * Dataset name.
         * @minLength 1
         */
        dataset: string;
        /**
         * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
         * @minLength 1
         */
        name: string;
        /**
         * APL expression that computes the value, such as status >= 500.
         * @minLength 1
         */
        expression: string;
        /** Field description. */
        description?: string;
        /** Field type, such as string or integer. */
        type?: string;
        /** Unit of the values, such as ms or decbytes. */
        unit?: string;
      };
      output: {
        /** A virtual field. */
        virtualField: {
          /** ID of the virtual field. */
          id?: string;
          /**
           * Dataset name.
           * @minLength 1
           */
          dataset?: string;
          /**
           * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
           * @minLength 1
           */
          name?: string;
          /**
           * APL expression that computes the value, such as status >= 500.
           * @minLength 1
           */
          expression?: string;
          /** Field description. */
          description?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values, such as ms or decbytes. */
          unit?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Delete an annotation for good. */
    "axiom.delete_annotation": {
      input: {
        /**
         * Annotation ID, which starts with ann_.
         * @minLength 1
         * @pattern ^ann_
         */
        annotation_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete an API token for good. Every program that uses the token loses access. This includes this connection when it uses that token. */
    "axiom.delete_api_token": {
      input: {
        /**
         * API token ID, as list_api_tokens returns it.
         * @minLength 1
         */
        token_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a correlation group. The datasets stay, and a new group can use them and the slug. */
    "axiom.delete_correlation_group": {
      input: {
        /**
         * Current slug of the correlation group.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[a-z0-9_-]+$
         */
        correlation_slug: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a dashboard for good. An integration dashboard cannot be deleted. */
    "axiom.delete_dashboard": {
      input: {
        /**
         * UID of the dashboard, as list_dashboards returns it.
         * @minLength 1
         */
        dashboard_uid: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete an Axiom dataset by ID or unique name, with all of its data, for good. A dataset that another organization shares is only removed from this organization. */
    "axiom.delete_dataset": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted?: boolean;
      };
    };
    /** Delete one field from the schema of a dataset. This cannot be undone: queries no longer find the values that are stored now. New events with the field create it again. The deletion runs in the background and can take hours. Axiom refuses system fields such as _time, map fields, and metrics datasets. It accepts one deletion in 5 minutes for each dataset, so use delete_dataset_fields for several fields. */
    "axiom.delete_dataset_field": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Field name, such as status or geo.city.
         * @minLength 1
         */
        field_id: string;
      };
      output: {
        /** The job that deletes the fields. */
        job: {
          /** Job ID. */
          jobId?: string;
          /** Names of the fields that the job deletes. */
          fields?: Array<string>;
          [key: string]: unknown;
        };
      };
    };
    /** Delete several fields from the schema of a dataset. This cannot be undone: queries no longer find the values that are stored now. New events with the fields create them again. The deletion runs in the background and can take hours. Axiom refuses system fields such as _time, map fields, and metrics datasets. It accepts one deletion in 5 minutes for each dataset. */
    "axiom.delete_dataset_fields": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Names of the fields.
         * @minItems 1
         */
        fields: Array<string>;
      };
      output: {
        /** The job that deletes the fields. */
        job: {
          /** Job ID. */
          jobId?: string;
          /** Names of the fields that the job deletes. */
          fields?: Array<string>;
          [key: string]: unknown;
        };
      };
    };
    /** Delete a group for good. Its members lose the roles that the group gave them, and everyone in the organization gets access to the dashboards that the group owned. Axiom refuses to delete a group that has isManaged set to true. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.delete_group": {
      input: {
        /**
         * Group ID, as list_groups returns it.
         * @minLength 1
         */
        group_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a label and remove it from every resource that carries it. The resources stay. */
    "axiom.delete_label": {
      input: {
        /**
         * Label ID, as list_labels returns it.
         * @pattern ^lbl_
         */
        label_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Turn a map field back into a normal field. The field and its data stay. */
    "axiom.delete_map_field": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Name of the map field.
         * @minLength 1
         */
        map_field_name: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a monitor for good. The token also needs query access to the datasets of the monitor. */
    "axiom.delete_monitor": {
      input: {
        /**
         * Monitor ID, as list_monitors returns it.
         * @minLength 1
         */
        monitor_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a notifier for good. Axiom refuses it while a monitor uses the notifier, so take the ID out of the notifierIds of every monitor first. */
    "axiom.delete_notifier": {
      input: {
        /**
         * Notifier ID, as list_notifiers returns it.
         * @minLength 1
         */
        notifier_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a custom role for good. Users who have the role directly get the built-in role none, which allows nothing. Groups lose the role. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.delete_role": {
      input: {
        /**
         * ID of a custom role, as list_roles returns it.
         * @minLength 1
         */
        role_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a saved query. A personal access token can only delete queries of its own user. */
    "axiom.delete_saved_query": {
      input: {
        /**
         * ID of the saved query, as list_saved_queries returns it.
         * @minLength 1
         */
        saved_query_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Remove a user from the organization. The Axiom account of the user stays. API tokens that the user created can keep working, so delete them with delete_api_token when they must stop. Axiom refuses to remove the last member. A personal access token can remove an owner only when it belongs to an owner too. */
    "axiom.delete_user": {
      input: {
        /**
         * User ID, as list_users returns it.
         * @minLength 1
         */
        user_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a view. The datasets stay, but a query that reads the view fails afterwards. The token must be able to query the datasets of the view. */
    "axiom.delete_view": {
      input: {
        /**
         * Name of the view.
         * @minLength 1
         */
        view_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Delete a virtual field. The events stay, but a query that uses the field no longer finds it. */
    "axiom.delete_virtual_field": {
      input: {
        /**
         * ID of the virtual field, as list_virtual_fields returns it. It is the dataset name and the field name, such as web-logs.is_error.
         * @minLength 1
         */
        virtual_field_id: string;
      };
      output: {
        /** Whether the delete request completed successfully. */
        deleted: boolean;
      };
    };
    /** Find the metrics of a metrics dataset that have a tag with a given value, such as the name of a service. */
    "axiom.find_metrics": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /** Tag value to look for. Only a value of the same type matches. */
        value: string | number | boolean;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
        /** Whether to search the newest data too, which Axiom has not stored for good yet. */
        "search-ingest"?: boolean;
      };
      output: {
        /** The metrics by name, each with the names of the tags that have the value. */
        metrics: Record<string, Array<string>>;
      };
    };
    /** Get one annotation, which marks an event on the charts of datasets. */
    "axiom.get_annotation": {
      input: {
        /**
         * Annotation ID, which starts with ann_.
         * @minLength 1
         * @pattern ^ann_
         */
        annotation_id: string;
      };
      output: {
        /** The annotation. */
        annotation: {
          /** Annotation ID. */
          id?: string;
          /**
           * Names of the datasets whose charts show the annotation.
           * @minItems 1
           */
          datasets?: Array<string>;
          /**
           * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
           * @minLength 1
           * @maxLength 256
           * @pattern ^[a-z0-9-]+$
           */
          type?: string;
          /**
           * Short text that the charts show.
           * @maxLength 256
           */
          title?: string;
          /**
           * Longer text about the event.
           * @maxLength 512
           */
          description?: string;
          /**
           * Link to more about the event, such as a pull request.
           * @maxLength 512
           */
          url?: string;
          /**
           * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
           * @format date-time
           */
          time?: string;
          /**
           * End of the event.
           * @format date-time
           */
          endTime?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Get an active API token with its capabilities and the time of its last use. The secret is not in the answer. */
    "axiom.get_api_token": {
      input: {
        /**
         * API token ID, as list_api_tokens returns it.
         * @minLength 1
         */
        token_id: string;
      };
      output: {
        /** An API token without its secret. */
        apiToken: {
          /** API token ID. */
          id?: string;
          /** Token name. */
          name?: string;
          /** Token description. */
          description?: string;
          /**
           * Time when the token stops working.
           * @format date-time
           */
          expiresAt?: string | null;
          /**
           * Time of the last request that did not add events.
           * @format date-time
           */
          apiLastUsed?: string | null;
          /**
           * Time of the last request that added events.
           * @format date-time
           */
          ingestLastUsed?: string | null;
          /** Identity of the token in the audit log. */
          auditIdentity?: string;
          /** Whether the token has a SAML sign-in. */
          samlAuthenticated?: boolean;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        };
      };
    };
    /** Get the name and the datasets of a correlation group. */
    "axiom.get_correlation_group": {
      input: {
        /**
         * Current slug of the correlation group.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[a-z0-9_-]+$
         */
        correlation_slug: string;
      };
      output: {
        /** A correlation group. */
        correlationGroup: {
          /** ID of the correlation group. The actions use slug instead. */
          id?: string;
          /**
           * Display name of the correlation group.
           * @minLength 1
           * @maxLength 255
           */
          name?: string;
          /**
           * Slug of the correlation group, such as checkout. An update with a different slug renames the group.
           * @minLength 1
           * @maxLength 255
           * @pattern ^[a-z0-9_-]+$
           */
          slug?: string;
          /**
           * Name of the logs dataset.
           * @minLength 1
           * @maxLength 80
           */
          logsDataset?: string;
          /**
           * Name of the traces dataset.
           * @minLength 1
           * @maxLength 80
           */
          tracesDataset?: string;
          /**
           * Name of the metrics dataset.
           * @minLength 1
           * @maxLength 80
           */
          metricsDataset?: string;
          /** Time of the creation in RFC 3339. */
          createdAt?: string;
          /** Time of the last change in RFC 3339. */
          updatedAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get the user who owns the token of this connection, with the role in the organization. Needs a connection with a personal access token. */
    "axiom.get_current_user": {
      input: Record<string, never>;
      output: {
        /** A user. */
        user: {
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Get a dashboard with its document and its version. Read it before you call update_dashboard or update_dashboard_chart. An API token sees only dashboards that are shared with the organization or a group. */
    "axiom.get_dashboard": {
      input: {
        /**
         * UID of the dashboard, as list_dashboards returns it.
         * @minLength 1
         */
        dashboard_uid: string;
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
      };
      output: {
        /** A dashboard. */
        dashboard: {
          /** UID, which other actions take as dashboard_uid. */
          uid?: string;
          /** Dashboard ID. The actions use uid instead. */
          id?: string;
          /** A managed dashboard is a saved one. An integration dashboard is one that Axiom generates for a dataset, and nobody can change it. */
          type?: "managed" | "integration";
          /** The dashboard document, in the form that update_dashboard takes. */
          dashboard?: Record<string, unknown>;
          /** Version of the last save. An integration dashboard has none. */
          version?: number | null;
          /** Time of the creation in RFC 3339. An integration dashboard has none. */
          createdAt?: string | null;
          /** Who created the dashboard. An integration dashboard has none. */
          createdBy?: string | null;
          /** Time of the last save in RFC 3339. An integration dashboard has none. */
          updatedAt?: string | null;
          /** Who saved the dashboard last. An integration dashboard has none. */
          updatedBy?: string | null;
          /** Whether the last save came from the MCP server of Axiom. */
          updatedByAgent?: boolean;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Get an Axiom dataset by ID or unique name. */
    "axiom.get_dataset": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
      };
      output: {
        /** An Axiom dataset resource. */
        dataset?: {
          /** Whether the dataset can accept writes with the current token. */
          canWrite?: boolean;
          /** The RFC3339-formatted time when the dataset was created. */
          created?: string;
          /** The dataset description. */
          description?: string;
          /** The edge deployment assigned to the dataset. */
          edgeDeployment?: string;
          /** The Axiom dataset ID. */
          id?: string;
          /** The Axiom dataset kind. */
          kind?: string;
          /** Map fields configured on the dataset. Null when it has none. */
          mapFields?: Array<string> | null;
          /** The unique Axiom dataset name. */
          name?: string;
          /** The number of days Axiom retains data in the dataset. */
          retentionDays?: number;
          /** The organization ID that shared this dataset when applicable. */
          sharedByOrg?: string;
          /** The RFC3339-formatted time when the dataset was last updated. */
          updatedAt?: string;
          /** Whether the dataset uses a retention period. */
          useRetentionPeriod?: boolean;
          /** The display name of the dataset creator. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get the type, unit, description, and visibility of one field of a dataset. */
    "axiom.get_dataset_field": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Field name, such as status or geo.city.
         * @minLength 1
         */
        field_id: string;
      };
      output: {
        /** A field in the schema of a dataset. */
        field: {
          /** Field name. */
          name?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values. */
          unit?: string;
          /** Field description. */
          description?: string;
          /** Whether Axiom hides the field in its console. */
          hidden?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Get a group with its roles and members. */
    "axiom.get_group": {
      input: {
        /**
         * Group ID, as list_groups returns it.
         * @minLength 1
         */
        group_id: string;
      };
      output: {
        /** A group. */
        group: {
          /** Group ID. */
          id?: string;
          /** Group name. */
          name?: string;
          /** Group description. */
          description?: string;
          /** IDs of the users in the group. */
          members?: Array<string>;
          /** IDs of the roles that every member gets. */
          roles?: Array<string>;
          /** Whether the group comes from an identity provider. Axiom does not delete such a group or change its members. */
          isManaged?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Get a label with the list of resources that carry it. */
    "axiom.get_label": {
      input: {
        /**
         * Label ID, as list_labels returns it.
         * @pattern ^lbl_
         */
        label_id: string;
      };
      output: {
        /** The label. */
        label: {
          /** Label ID, which starts with lbl_. */
          id?: string;
          /** Label name. */
          name?: string;
          /** Label description. */
          description?: string | null;
          /** Color of the label. */
          color?: {
            /** Color source for this label. */
            type?: "palette";
            /** Name. */
            name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
            [key: string]: unknown;
          };
          /** How many resources carry the label. */
          resources_count?: {
            /** Number of dashboards. */
            dashboards?: number;
            /** Number of datasets. */
            datasets?: number;
            /** Number of monitors. */
            monitors?: number;
            /** Number of notifiers. */
            notifiers?: number;
            /** Number of all resources. */
            total?: number;
            [key: string]: unknown;
          };
          /** The resources that carry the label. */
          assigned_resources?: Array<{
            /** Kind of the resource. */
            type?: "dashboard" | "integration_dashboard" | "dataset" | "monitor" | "notifier";
            /** The uid of a dashboard or an integration dashboard, the name of a dataset, or the ID of a monitor or a notifier. */
            id?: string;
            /** Dataset name of an integration dashboard that has a templateId. */
            dataset?: string;
            /**
             * Template key, such as k8s.stats, of an integration dashboard that the Axiom console generates. It has no spaces.
             * @maxLength 128
             */
            templateId?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Get the label IDs of several dashboards, datasets, monitors, or notifiers. An empty list can also mean that the resource does not exist or that the token may not read it. */
    "axiom.get_label_assignments": {
      input: {
        /**
         * The resources.
         * @minItems 1
         * @maxItems 500
         */
        targets: Array<Record<string, unknown>>;
      };
      output: {
        /** The labels of each resource, in the order of targets. */
        assignments: Array<{
          /** The resource. */
          target?: {
            /** Kind of the resource. */
            type?: "dashboard" | "integration_dashboard" | "dataset" | "monitor" | "notifier";
            /** The uid of a dashboard or an integration dashboard, the name of a dataset, or the ID of a monitor or a notifier. */
            id?: string;
            /** Dataset name of an integration dashboard that has a templateId. */
            dataset?: string;
            /**
             * Template key, such as k8s.stats, of an integration dashboard that the Axiom console generates. It has no spaces.
             * @maxLength 128
             */
            templateId?: string;
            [key: string]: unknown;
          };
          /** IDs of the assigned labels, in no fixed order. */
          labelIds?: Array<string>;
          [key: string]: unknown;
        }>;
      };
    };
    /** Get the settings and the latest error of one monitor. The token also needs query access to the datasets of the monitor. Without it, Axiom answers that the monitor does not exist. */
    "axiom.get_monitor": {
      input: {
        /**
         * Monitor ID, as list_monitors returns it.
         * @minLength 1
         */
        monitor_id: string;
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
      };
      output: {
        /** The monitor. */
        monitor: {
          /** Monitor ID. */
          id?: string;
          /**
           * Monitor name.
           * @minLength 1
           */
          name?: string;
          /** What triggers the monitor. Threshold compares a number with threshold. MatchEvent looks for matching events. AnomalyDetection looks for values that differ from those of earlier days. NewValues looks for values in the column trackedValue that did not occur before, and sends one notification for each of them. */
          type?: "Threshold" | "MatchEvent" | "AnomalyDetection" | "NewValues";
          /** Monitor description. */
          description?: string;
          /** The APL query that the monitor runs on an events dataset, such as ['web-logs'] | where status >= 500 | summarize count(). */
          aplQuery?: string;
          /** The MPL query that the monitor runs on a metrics dataset, in place of aplQuery. Read get_mpl_reference for the language. */
          mplQuery?: string;
          /** Column of the query result that the monitor checks. */
          columnName?: string;
          /**
           * Minutes between two runs.
           * @minimum 1
           */
          intervalMinutes?: number;
          /**
           * How many minutes of data each run reads. For a NewValues monitor, the default is intervalMinutes, and a lower value is not allowed.
           * @minimum 1
           */
          rangeMinutes?: number;
          /**
           * Seconds by which the time range of each run moves back, so that data that arrives late counts too. With 60, a run at 12:00 reads data up to 11:59.
           * @maximum 86400
           */
          secondDelay?: number;
          /** For Threshold monitors. How the value is compared with threshold: Below (<), BelowOrEqual (<=), Above (>), or AboveOrEqual (>=). AboveOrBelow triggers when the value is outside a range. */
          operator?: "Below" | "BelowOrEqual" | "Above" | "AboveOrEqual" | "AboveOrBelow";
          /** For Threshold monitors. The number that the value is compared with. */
          threshold?: number;
          /**
           * For AnomalyDetection monitors. How many earlier days the value is compared with.
           * @maximum 7
           */
          compareDays?: number;
          /**
           * For AnomalyDetection monitors. By how many percent the value may differ before the monitor triggers.
           * @maximum 100
           */
          tolerance?: number;
          /** For NewValues monitors only, and required for them. Column of the query result that the monitor checks for new values. */
          trackedValue?: string;
          /**
           * For NewValues monitors only. A value is new when it did not occur in this number of days.
           * @minimum 1
           */
          lookbackDays?: number;
          /** For NewValues monitors only. Values from this number of days before the first run count as known, so they do not trigger the monitor. It must not be more than lookbackDays. 0 turns this off. */
          backfillDays?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the latest runs count, with the current one. It works only together with triggerAfterNPositiveResults. */
          triggerFromNRuns?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the runs in triggerFromNRuns must meet the condition, and the current run must be one of them. With 3 in both fields, the monitor triggers after 3 such runs in a row. With 0 or without it, one run is enough. Axiom lowers a value that is above triggerFromNRuns. */
          triggerAfterNPositiveResults?: number;
          /** Whether the monitor also alerts when there is no data. */
          alertOnNoData?: boolean;
          /** IDs of the notifiers that get the notifications, as list_notifiers returns them. Without a notifier, the monitor sends nothing. */
          notifierIds?: Array<string>;
          /** Whether the monitor notifies by group of the query result. */
          notifyByGroup?: boolean;
          /** Whether every run sends a notification. */
          notifyEveryRun?: boolean;
          /** Whether a notification contains a chart of the query. */
          includeChart?: boolean;
          /** Whether a person can resolve the alert by hand. */
          resolvable?: boolean;
          /** Whether the monitor skips resolved alerts. */
          skipResolved?: boolean;
          /** Whether the monitor is off. */
          disabled?: boolean;
          /**
           * Time in RFC 3339 until which the monitor is off, such as 2026-12-01T00:00:00Z. Null means no such time.
           * @format date-time
           */
          disabledUntil?: string | null;
          /** Names of the datasets that the query reads. */
          datasets?: Array<string>;
          /** The latest error of a run. */
          lastError?: string;
          /** User ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** List the notifications that a monitor sent in a time range, its runs, or both. A monitor without a notifier has no notifications, so ask for its runs. The token also needs query access to the datasets of the monitor. */
    "axiom.get_monitor_history": {
      input: {
        /**
         * Monitor ID, as list_monitors returns it.
         * @minLength 1
         */
        monitor_id: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        startTime: string;
        /**
         * End of the time range in RFC 3339. It must not be before startTime.
         * @format date-time
         */
        endTime: string;
        /** What to list. The default is notification, which gives one entry for each notifier, and for email one for each address, even when the delivery failed. run gives one entry for each run, or for each group of a run, and at most the latest 1,000. With both, the latest entry comes first. */
        kind?: Array<"notification" | "run">;
      };
      output: {
        /** The notifications and runs. */
        history: Array<{
          /** Monitor ID. */
          checkId?: string;
          /** What the entry is. */
          kind?: "notification" | "run";
          /** Title of the notification, such as Triggered: High error rate. For a run, the monitor name. */
          name?: string;
          /** For a notification, open when the monitor triggered and closed when it resolved. For a run, the state of the alert after it, or error when the run failed. */
          state?: "open" | "closed" | "error";
          /**
           * Time of the run, or time at which Axiom recorded the delivery of the notification.
           * @format date-time
           */
          timestamp?: string;
          /** The run. Absent for a notification. */
          run?: {
            /** Run ID. The entries for the groups of one run share it. */
            runId?: string;
            /** The value that the run checked. */
            matchingValue?: number;
            /** Values that identify the group. Absent when the monitor does not group its results. */
            groupValues?: string;
            /** Why the run failed. */
            error?: string;
            /**
             * Start of the time range that the run read.
             * @format date-time
             */
            queryStartTime?: string | null;
            /**
             * End of the time range that the run read.
             * @format date-time
             */
            queryEndTime?: string | null;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** Get the reference of the Metrics Processing Language (MPL) as Markdown, about 37 KB. Read it before you write a query for run_mpl_query. */
    "axiom.get_mpl_reference": {
      input: Record<string, never>;
      output: {
        /** The reference in Markdown. */
        reference: string;
      };
    };
    /** Get one notifier. The answer contains the settings of the channel, such as webhook URLs and keys. */
    "axiom.get_notifier": {
      input: {
        /**
         * Notifier ID, as list_notifiers returns it.
         * @minLength 1
         */
        notifier_id: string;
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
      };
      output: {
        /** The notifier. */
        notifier: {
          /** Notifier ID. */
          id?: string;
          /** Notifier name. */
          name?: string;
          /** The channel and its settings, which can be secret. */
          properties?: {
            /** Email. */
            email?: {
              /** Email addresses that get the notifications. */
              emails?: Array<string>;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Slack, with an incoming webhook. */
            slack?: {
              /** URL of the incoming webhook. */
              slackUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a bot. */
            discord?: {
              /** ID of the Discord channel. */
              discordChannel?: string;
              /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
              discordToken?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a webhook. */
            discordWebhook?: {
              /** URL of the Discord webhook. */
              discordWebhookUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Microsoft Teams, with a webhook. */
            microsoftTeams?: {
              /** URL of the Microsoft Teams webhook. */
              microsoftTeamsUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** PagerDuty. */
            pagerduty?: {
              /** Integration key that decides where PagerDuty sends the alert. */
              routingKey?: string;
              /** API token of PagerDuty. */
              token?: string;
              [key: string]: unknown;
            };
            /** Opsgenie. */
            opsgenie?: {
              /** API key of Opsgenie. */
              apiKey?: string;
              /** Whether the Opsgenie account is in the EU region. */
              isEU?: boolean;
              [key: string]: unknown;
            };
            /** Alerts in Jira Service Management. */
            jiraServiceManagement?: {
              /**
               * API key of an API integration in Jira Service Management.
               * @minLength 1
               */
              apiKey: string;
              [key: string]: unknown;
            };
            /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
            webhook?: {
              /** URL that gets the notifications. */
              url?: string;
              [key: string]: unknown;
            };
            /** A webhook with your own headers and body. */
            customWebhook?: {
              /**
               * URL that gets the notifications. It must use HTTPS.
               * @minLength 1
               */
              url: string;
              /**
               * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
               * @minLength 1
               */
              body: string;
              /** HTTP headers of the request, by name. */
              headers?: Record<string, string>;
              /** HTTP headers with secret values, such as Authorization, by name. */
              secretHeaders?: Record<string, string>;
              [key: string]: unknown;
            };
            /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
            amp?: {
              /**
               * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
               * @minLength 1
               */
              webhookUrl: string;
              [key: string]: unknown;
            };
            /** The API channel of a published ChatGPT workspace agent. */
            chatgptWorkspaceAgent?: {
              /**
               * Trigger ID of the API channel, which starts with agtch_.
               * @minLength 1
               */
              triggerId: string;
              /**
               * Access token of ChatGPT. It needs the scope Workspace Agents.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Claude Code routine. */
            claudeCode?: {
              /**
               * Routine ID from the API trigger of the routine.
               * @minLength 1
               */
              routineId: string;
              /**
               * Bearer token of the routine.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Cursor automation. */
            cursor?: {
              /**
               * Webhook URL of the automation.
               * @minLength 1
               */
              webhookUrl: string;
              /**
               * Bearer token of the webhook.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Whether Axiom turned the notifier off because deliveries failed again and again. It is false when a user set disabledUntil. */
          disabled?: boolean;
          /** Time until which the notifier is off. Null when it is on. */
          disabledUntil?: string | null;
          /** The error for which Axiom turned the notifier off. Always empty for email. */
          lastError?: string;
          /** Email address or user ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Get an organization with its plan and limits. The user who owns the token must be a member. Needs a connection with a personal access token. */
    "axiom.get_organization": {
      input: {
        /**
         * Organization ID, as list_organizations returns it, such as my-org-a1b2.
         * @minLength 1
         */
        organization_id: string;
      };
      output: {
        /** An organization. */
        organization: {
          /** Organization ID. */
          id?: string;
          /** Organization name. */
          name?: string;
          /** Role of the user in the organization. */
          role?: string;
          /** Main email address of the organization. */
          primaryEmail?: string;
          /** Edge deployment that stores the data of a new dataset. */
          defaultEdgeDeployment?: string;
          /** Plan, such as personal, axiomCloud, or enterprise. */
          plan?: string;
          /** Time when the plan started. */
          planCreated?: string;
          /** State of the payments: na, success, failed, or blocked. */
          paymentStatus?: string;
          /** Time of the first failed payment. */
          firstFailedPayment?: string;
          /** Time when Axiom last updated the usage. */
          lastUsageSync?: string;
          /** What the plan includes, and its limits. */
          license?: {
            /** License ID. */
            id?: string;
            /** Plan of the license. */
            tier?: string;
            /** Who issued the license. */
            issuer?: string;
            /** Who the license is for. */
            issuedTo?: string;
            /**
             * Time when the license was issued.
             * @format date-time
             */
            issuedAt?: string;
            /**
             * Time when the license starts.
             * @format date-time
             */
            validFrom?: string;
            /**
             * Time when the license ends.
             * @format date-time
             */
            expiresAt?: string | null;
            /**
             * Start of the billing period.
             * @format date-time
             */
            billingPeriodStart?: string;
            /**
             * End of the billing period.
             * @format date-time
             */
            billingPeriodEnd?: string;
            /** Data that can be added in a month, in GB. */
            monthlyIngestGb?: number;
            /** Query compute in a month, in GB-hours. */
            monthlyQueryGbHours?: number;
            /** Storage in GB. */
            storageAllowanceGB?: number;
            /** API requests in a second. */
            apiRateLimitPerSecond?: number;
            /** Number of users. */
            maxUsers?: number;
            /** Number of datasets. */
            maxDatasets?: number;
            /** Number of fields in a dataset. */
            maxFields?: number;
            /** Number of monitors. */
            maxMonitors?: number;
            /** Number of endpoints. */
            maxEndpoints?: number;
            /** Longest time range of a query, in seconds. */
            maxQueryWindowSeconds?: number;
            /** Longest time range of the audit log, in seconds. */
            maxAuditWindowSeconds?: number;
            /** Sign-in methods. */
            withAuths?: Array<string>;
            /** Whether each feature is on, by feature name. */
            features?: Record<string, boolean>;
            /** Edge deployment that is the default. */
            defaultEdgeDeployment?: string;
            /** Edge deployments that the organization can use. */
            edgeDeployments?: Array<string>;
            [key: string]: unknown;
          };
          /** Time when the organization was created. */
          metaCreated?: string;
          /** Time when the organization was last changed. */
          metaModified?: string;
          /** Version of the organization record. */
          metaVersion?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get a custom role with its capabilities and members. Axiom answers 404 for a built-in role such as axiom-admin. */
    "axiom.get_role": {
      input: {
        /**
         * ID of a custom role, as list_roles returns it.
         * @minLength 1
         */
        role_id: string;
      };
      output: {
        /** A custom role. */
        role: {
          /** Role ID. */
          id?: string;
          /** Role name. */
          name?: string;
          /** Role description. */
          description?: string;
          /** IDs of the users who have the role directly, not through a group. */
          members?: Array<string>;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        };
      };
    };
    /** Get a saved query. To run it, send its APL text and time range to run_apl_query. */
    "axiom.get_saved_query": {
      input: {
        /**
         * ID of the saved query, as list_saved_queries returns it.
         * @minLength 1
         */
        saved_query_id: string;
      };
      output: {
        /** A saved query. */
        savedQuery: {
          /** ID of the saved query. */
          id?: string;
          /**
           * Name of the saved query.
           * @minLength 1
           */
          name?: string;
          /** The query and its options. */
          query?: {
            /**
             * The APL query.
             * @minLength 1
             */
            apl: string;
            /** Start of the time range, in RFC 3339 or relative such as now-1h. */
            startTime?: string;
            /** End of the time range, in RFC 3339 or relative such as now. */
            endTime?: string;
            [key: string]: unknown;
          };
          /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
          dataset?: string;
          /** Texts to store with the query, by name. */
          metadata?: Record<string, string>;
          /** Query language, which is apl. */
          kind?: string;
          /** User who saved the query. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get one member of the organization with the role. */
    "axiom.get_user": {
      input: {
        /**
         * User ID, as list_users returns it.
         * @minLength 1
         */
        user_id: string;
      };
      output: {
        /** A user. */
        user: {
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Get a view with its APL query. The token must be able to query the datasets of the view. */
    "axiom.get_view": {
      input: {
        /**
         * Name of the view.
         * @minLength 1
         */
        view_id: string;
      };
      output: {
        /** A view. */
        view: {
          /** Name of the view, which is also its ID. */
          name?: string;
          /**
           * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
           * @minLength 1
           */
          aplQuery?: string;
          /** View description. */
          description?: string;
          /** Datasets that the query reads. */
          datasets?: Array<string>;
          /** Region of the datasets. */
          edgeDeployment?: string;
          /** URL of the edge deployment that holds the datasets. */
          edgeDeploymentUrl?: string;
          /** ID of the organization that shares the view with this one. */
          sharedByOrg?: string;
          /** Name of the organization that shares the view with this one. */
          sharedByOrgName?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get the expression, type, unit, and description of a virtual field. */
    "axiom.get_virtual_field": {
      input: {
        /**
         * ID of the virtual field, as list_virtual_fields returns it. It is the dataset name and the field name, such as web-logs.is_error.
         * @minLength 1
         */
        virtual_field_id: string;
      };
      output: {
        /** A virtual field. */
        virtualField: {
          /** ID of the virtual field. */
          id?: string;
          /**
           * Dataset name.
           * @minLength 1
           */
          dataset?: string;
          /**
           * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
           * @minLength 1
           */
          name?: string;
          /**
           * APL expression that computes the value, such as status >= 500.
           * @minLength 1
           */
          expression?: string;
          /** Field description. */
          description?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values, such as ms or decbytes. */
          unit?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Add events to an events or logs dataset. Needs a connection with an API token, because Axiom accepts no personal access token here. Axiom refuses an event with a time before 1970 or more than 24 hours in the future. It keeps the good events when others fail, so check failed and failures in the result. Check messages too: in a dataset that has reached its limit of fields, Axiom stores the event but drops its new fields for good. Added events cannot be removed one by one. */
    "axiom.ingest_events": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * The events. The field _time is the time of the event in RFC 3339. Axiom uses the time of the request without it.
         * @minItems 1
         * @maxItems 10000
         */
        events: Array<Record<string, unknown>>;
        /**
         * Field that holds the time of the event when it is not _time.
         * @minLength 1
         */
        "timestamp-field"?: string;
        /**
         * Layout of the time in timestamp-field when it is not RFC 3339, written as the Go reference time, such as 2006-01-02 15:04:05.
         * @minLength 1
         */
        "timestamp-format"?: string;
      };
      output: {
        /** What Axiom stored. */
        result: {
          /** Number of stored events. */
          ingested?: number;
          /** Number of refused events. */
          failed?: number;
          /** Why events were refused. */
          failures?: Array<{
            /** Time of the refused event. */
            timestamp?: string;
            /** Reason. */
            error?: string;
            [key: string]: unknown;
          }>;
          /** Warnings, such as new fields that Axiom dropped. Absent when there are none. */
          messages?: Array<{
            /** Kind of the warning. */
            code?: string;
            /** The warning. */
            msg?: string;
            [key: string]: unknown;
          }>;
          /** Number of bytes that Axiom processed. */
          processedBytes?: number;
          [key: string]: unknown;
        };
      };
    };
    /** List the annotations. An annotation marks an event, such as a deployment, on the charts of datasets. Annotations that are older than the longest data retention of the organization are not in the list. */
    "axiom.list_annotations": {
      input: {
        /** Return only annotations of these dataset names. */
        datasets?: Array<string>;
        /** Return only annotations of these types, such as deploy. */
        types?: Array<string>;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z. It needs end.
         * @format date-time
         */
        start?: string;
        /**
         * End of the time range in RFC 3339. It needs start and must not be before it.
         * @format date-time
         */
        end?: string;
      };
      output: {
        /** The annotations. */
        annotations: Array<{
          /** Annotation ID. */
          id?: string;
          /**
           * Names of the datasets whose charts show the annotation.
           * @minItems 1
           */
          datasets?: Array<string>;
          /**
           * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
           * @minLength 1
           * @maxLength 256
           * @pattern ^[a-z0-9-]+$
           */
          type?: string;
          /**
           * Short text that the charts show.
           * @maxLength 256
           */
          title?: string;
          /**
           * Longer text about the event.
           * @maxLength 512
           */
          description?: string;
          /**
           * Link to more about the event, such as a pull request.
           * @maxLength 512
           */
          url?: string;
          /**
           * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
           * @format date-time
           */
          time?: string;
          /**
           * End of the event.
           * @format date-time
           */
          endTime?: string | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the active API tokens of the organization with their capabilities and the time of their last use. Secrets, expired tokens, and personal access tokens are not in the list. */
    "axiom.list_api_tokens": {
      input: Record<string, never>;
      output: {
        /** The active API tokens. */
        apiTokens: Array<{
          /** API token ID. */
          id?: string;
          /** Token name. */
          name?: string;
          /** Token description. */
          description?: string;
          /**
           * Time when the token stops working.
           * @format date-time
           */
          expiresAt?: string | null;
          /**
           * Time of the last request that did not add events.
           * @format date-time
           */
          apiLastUsed?: string | null;
          /**
           * Time of the last request that added events.
           * @format date-time
           */
          ingestLastUsed?: string | null;
          /** Identity of the token in the audit log. */
          auditIdentity?: string;
          /** Whether the token has a SAML sign-in. */
          samlAuthenticated?: boolean;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the correlation groups, sorted by name. A correlation group tells Axiom which logs, traces, and metrics datasets belong together. */
    "axiom.list_correlation_groups": {
      input: Record<string, never>;
      output: {
        /** The correlation groups. */
        correlationGroups: Array<{
          /** ID of the correlation group. The actions use slug instead. */
          id?: string;
          /**
           * Display name of the correlation group.
           * @minLength 1
           * @maxLength 255
           */
          name?: string;
          /**
           * Slug of the correlation group, such as checkout. An update with a different slug renames the group.
           * @minLength 1
           * @maxLength 255
           * @pattern ^[a-z0-9_-]+$
           */
          slug?: string;
          /**
           * Name of the logs dataset.
           * @minLength 1
           * @maxLength 80
           */
          logsDataset?: string;
          /**
           * Name of the traces dataset.
           * @minLength 1
           * @maxLength 80
           */
          tracesDataset?: string;
          /**
           * Name of the metrics dataset.
           * @minLength 1
           * @maxLength 80
           */
          metricsDataset?: string;
          /** Time of the creation in RFC 3339. */
          createdAt?: string;
          /** Time of the last change in RFC 3339. */
          updatedAt?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the dashboards, sorted by name. Each entry holds the complete document, so a small limit keeps the answer short. An API token sees only dashboards that are shared with the organization or a group. */
    "axiom.list_dashboards": {
      input: {
        /**
         * How many entries to return at most. The default is 100.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * How many entries to skip. The default is 0.
         * @minimum 0
         */
        offset?: number;
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
        /**
         * Return only what carries all of these label IDs.
         * @minItems 1
         * @maxItems 500
         */
        labelIds?: Array<string>;
      };
      output: {
        /** The dashboards. */
        dashboards: Array<{
          /** UID, which other actions take as dashboard_uid. */
          uid?: string;
          /** Dashboard ID. The actions use uid instead. */
          id?: string;
          /** A managed dashboard is a saved one. An integration dashboard is one that Axiom generates for a dataset, and nobody can change it. */
          type?: "managed" | "integration";
          /** The dashboard document, in the form that update_dashboard takes. */
          dashboard?: Record<string, unknown>;
          /** Version of the last save. An integration dashboard has none. */
          version?: number | null;
          /** Time of the creation in RFC 3339. An integration dashboard has none. */
          createdAt?: string | null;
          /** Who created the dashboard. An integration dashboard has none. */
          createdBy?: string | null;
          /** Time of the last save in RFC 3339. An integration dashboard has none. */
          updatedAt?: string | null;
          /** Who saved the dashboard last. An integration dashboard has none. */
          updatedBy?: string | null;
          /** Whether the last save came from the MCP server of Axiom. */
          updatedByAgent?: boolean;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the fields of a dataset with their types. Use it before you write an APL query. A token without datasets|read can run the APL query ['web-logs'] | getschema instead. For a metrics dataset, use list_metrics. */
    "axiom.list_dataset_fields": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
      };
      output: {
        /** The fields. */
        fields: Array<{
          /** Field name. */
          name?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values. */
          unit?: string;
          /** Field description. */
          description?: string;
          /** Whether Axiom hides the field in its console. */
          hidden?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the values that a tag has across all metrics of a metrics dataset in a time range. */
    "axiom.list_dataset_metric_tag_values": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Tag name, such as service.name.
         * @minLength 1
         */
        tag: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
      };
      output: {
        /** The values. */
        values: Array<unknown>;
      };
    };
    /** List the tags that the metrics of a metrics dataset have in a time range. */
    "axiom.list_dataset_metric_tags": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
      };
      output: {
        /** Tag names. */
        tags: Array<string>;
      };
    };
    /** List Axiom datasets visible to the current token. */
    "axiom.list_datasets": {
      input: Record<string, never>;
      output: {
        /** The datasets returned by Axiom. */
        datasets?: Array<{
          /** Whether the dataset can accept writes with the current token. */
          canWrite?: boolean;
          /** The RFC3339-formatted time when the dataset was created. */
          created?: string;
          /** The dataset description. */
          description?: string;
          /** The edge deployment assigned to the dataset. */
          edgeDeployment?: string;
          /** The Axiom dataset ID. */
          id?: string;
          /** The Axiom dataset kind. */
          kind?: string;
          /** Map fields configured on the dataset. Null when it has none. */
          mapFields?: Array<string> | null;
          /** The unique Axiom dataset name. */
          name?: string;
          /** The number of days Axiom retains data in the dataset. */
          retentionDays?: number;
          /** The organization ID that shared this dataset when applicable. */
          sharedByOrg?: string;
          /** The RFC3339-formatted time when the dataset was last updated. */
          updatedAt?: string;
          /** Whether the dataset uses a retention period. */
          useRetentionPeriod?: boolean;
          /** The display name of the dataset creator. */
          who?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the groups of the organization with their roles and members. */
    "axiom.list_groups": {
      input: Record<string, never>;
      output: {
        /** The groups. */
        groups: Array<{
          /** Group ID. */
          id?: string;
          /** Group name. */
          name?: string;
          /** Group description. */
          description?: string;
          /** IDs of the users in the group. */
          members?: Array<string>;
          /** IDs of the roles that every member gets. */
          roles?: Array<string>;
          /** Whether the group comes from an identity provider. Axiom does not delete such a group or change its members. */
          isManaged?: boolean;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the labels of the organization and how many resources carry each one. Dashboards, datasets, monitors, and notifiers can carry labels. */
    "axiom.list_labels": {
      input: {
        /**
         * Return only labels that match this name.
         * @minLength 1
         */
        name?: string;
      };
      output: {
        /** The labels. */
        labels: Array<{
          /** Label ID, which starts with lbl_. */
          id?: string;
          /** Label name. */
          name?: string;
          /** Label description. */
          description?: string | null;
          /** Color of the label. */
          color?: {
            /** Color source for this label. */
            type?: "palette";
            /** Name. */
            name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
            [key: string]: unknown;
          };
          /** How many resources carry the label. */
          resources_count?: {
            /** Number of dashboards. */
            dashboards?: number;
            /** Number of datasets. */
            datasets?: number;
            /** Number of monitors. */
            monitors?: number;
            /** Number of notifiers. */
            notifiers?: number;
            /** Number of all resources. */
            total?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List the map fields of a dataset. A map field stores its nested keys as one field, which keeps the number of fields low. */
    "axiom.list_map_fields": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
      };
      output: {
        /** Names of the map fields. */
        mapFields: Array<string>;
      };
    };
    /** List the values that a tag of one metric has in a time range. */
    "axiom.list_metric_tag_values": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Metric name, as list_metrics returns it.
         * @minLength 1
         */
        metric: string;
        /**
         * Tag name, such as service.name.
         * @minLength 1
         */
        tag: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
      };
      output: {
        /** The values. */
        values: Array<unknown>;
      };
    };
    /** List the tags of one metric that have data in a time range. */
    "axiom.list_metric_tags": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Metric name, as list_metrics returns it.
         * @minLength 1
         */
        metric: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
      };
      output: {
        /** Tag names. */
        tags: Array<string>;
      };
    };
    /** List the metrics of a metrics dataset that have data in a time range, with their type and unit. */
    "axiom.list_metrics": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Start of the time range in RFC 3339, such as 2026-12-01T00:00:00Z.
         * @format date-time
         */
        start: string;
        /**
         * End of the time range in RFC 3339.
         * @format date-time
         */
        end: string;
      };
      output: {
        /** The metrics by name. */
        metrics: Record<string, {
            /** Metric type, such as Gauge or Histogram. */
            type?: string;
            /** How the values add up, such as Cumulative. */
            temporality?: string | null;
            /** Unit of the values. It is empty or null when the metric defines none. */
            unit?: string | null;
            [key: string]: unknown;
          }>;
      };
    };
    /** List the monitors with their settings and their latest error, sorted by name. The list has only monitors with at least one dataset that the token may query, so an empty list can mean that the token has no query access. With label and labelIds together, a monitor must match both. */
    "axiom.list_monitors": {
      input: {
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
        /**
         * Return only what carries these label names. Upper and lower case are the same.
         * @minItems 1
         * @maxItems 500
         */
        label?: Array<string>;
        /** Whether one of the names in label is enough (any, the default) or all are needed (all). */
        labelMatch?: "any" | "all";
        /**
         * Return only what carries all of these label IDs.
         * @minItems 1
         * @maxItems 500
         */
        labelIds?: Array<string>;
      };
      output: {
        /** The monitors. */
        monitors: Array<{
          /** Monitor ID. */
          id?: string;
          /**
           * Monitor name.
           * @minLength 1
           */
          name?: string;
          /** What triggers the monitor. Threshold compares a number with threshold. MatchEvent looks for matching events. AnomalyDetection looks for values that differ from those of earlier days. NewValues looks for values in the column trackedValue that did not occur before, and sends one notification for each of them. */
          type?: "Threshold" | "MatchEvent" | "AnomalyDetection" | "NewValues";
          /** Monitor description. */
          description?: string;
          /** The APL query that the monitor runs on an events dataset, such as ['web-logs'] | where status >= 500 | summarize count(). */
          aplQuery?: string;
          /** The MPL query that the monitor runs on a metrics dataset, in place of aplQuery. Read get_mpl_reference for the language. */
          mplQuery?: string;
          /** Column of the query result that the monitor checks. */
          columnName?: string;
          /**
           * Minutes between two runs.
           * @minimum 1
           */
          intervalMinutes?: number;
          /**
           * How many minutes of data each run reads. For a NewValues monitor, the default is intervalMinutes, and a lower value is not allowed.
           * @minimum 1
           */
          rangeMinutes?: number;
          /**
           * Seconds by which the time range of each run moves back, so that data that arrives late counts too. With 60, a run at 12:00 reads data up to 11:59.
           * @maximum 86400
           */
          secondDelay?: number;
          /** For Threshold monitors. How the value is compared with threshold: Below (<), BelowOrEqual (<=), Above (>), or AboveOrEqual (>=). AboveOrBelow triggers when the value is outside a range. */
          operator?: "Below" | "BelowOrEqual" | "Above" | "AboveOrEqual" | "AboveOrBelow";
          /** For Threshold monitors. The number that the value is compared with. */
          threshold?: number;
          /**
           * For AnomalyDetection monitors. How many earlier days the value is compared with.
           * @maximum 7
           */
          compareDays?: number;
          /**
           * For AnomalyDetection monitors. By how many percent the value may differ before the monitor triggers.
           * @maximum 100
           */
          tolerance?: number;
          /** For NewValues monitors only, and required for them. Column of the query result that the monitor checks for new values. */
          trackedValue?: string;
          /**
           * For NewValues monitors only. A value is new when it did not occur in this number of days.
           * @minimum 1
           */
          lookbackDays?: number;
          /** For NewValues monitors only. Values from this number of days before the first run count as known, so they do not trigger the monitor. It must not be more than lookbackDays. 0 turns this off. */
          backfillDays?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the latest runs count, with the current one. It works only together with triggerAfterNPositiveResults. */
          triggerFromNRuns?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the runs in triggerFromNRuns must meet the condition, and the current run must be one of them. With 3 in both fields, the monitor triggers after 3 such runs in a row. With 0 or without it, one run is enough. Axiom lowers a value that is above triggerFromNRuns. */
          triggerAfterNPositiveResults?: number;
          /** Whether the monitor also alerts when there is no data. */
          alertOnNoData?: boolean;
          /** IDs of the notifiers that get the notifications, as list_notifiers returns them. Without a notifier, the monitor sends nothing. */
          notifierIds?: Array<string>;
          /** Whether the monitor notifies by group of the query result. */
          notifyByGroup?: boolean;
          /** Whether every run sends a notification. */
          notifyEveryRun?: boolean;
          /** Whether a notification contains a chart of the query. */
          includeChart?: boolean;
          /** Whether a person can resolve the alert by hand. */
          resolvable?: boolean;
          /** Whether the monitor skips resolved alerts. */
          skipResolved?: boolean;
          /** Whether the monitor is off. */
          disabled?: boolean;
          /**
           * Time in RFC 3339 until which the monitor is off, such as 2026-12-01T00:00:00Z. Null means no such time.
           * @format date-time
           */
          disabledUntil?: string | null;
          /** Names of the datasets that the query reads. */
          datasets?: Array<string>;
          /** The latest error of a run. */
          lastError?: string;
          /** User ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the notifiers, sorted by name. A notifier sends the notifications of monitors to one channel, such as Slack or email. The answer contains the settings of the channel, such as webhook URLs and keys. */
    "axiom.list_notifiers": {
      input: {
        /** Set it to labels to leave the label objects out of the answer. The label IDs stay. */
        exclude?: "labels";
        /**
         * Return only what carries these label names. Upper and lower case are the same.
         * @minItems 1
         * @maxItems 500
         */
        label?: Array<string>;
        /** Whether one of the names in label is enough (any, the default) or all are needed (all). */
        labelMatch?: "any" | "all";
      };
      output: {
        /** The notifiers. */
        notifiers: Array<{
          /** Notifier ID. */
          id?: string;
          /** Notifier name. */
          name?: string;
          /** The channel and its settings, which can be secret. */
          properties?: {
            /** Email. */
            email?: {
              /** Email addresses that get the notifications. */
              emails?: Array<string>;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Slack, with an incoming webhook. */
            slack?: {
              /** URL of the incoming webhook. */
              slackUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a bot. */
            discord?: {
              /** ID of the Discord channel. */
              discordChannel?: string;
              /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
              discordToken?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a webhook. */
            discordWebhook?: {
              /** URL of the Discord webhook. */
              discordWebhookUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Microsoft Teams, with a webhook. */
            microsoftTeams?: {
              /** URL of the Microsoft Teams webhook. */
              microsoftTeamsUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** PagerDuty. */
            pagerduty?: {
              /** Integration key that decides where PagerDuty sends the alert. */
              routingKey?: string;
              /** API token of PagerDuty. */
              token?: string;
              [key: string]: unknown;
            };
            /** Opsgenie. */
            opsgenie?: {
              /** API key of Opsgenie. */
              apiKey?: string;
              /** Whether the Opsgenie account is in the EU region. */
              isEU?: boolean;
              [key: string]: unknown;
            };
            /** Alerts in Jira Service Management. */
            jiraServiceManagement?: {
              /**
               * API key of an API integration in Jira Service Management.
               * @minLength 1
               */
              apiKey: string;
              [key: string]: unknown;
            };
            /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
            webhook?: {
              /** URL that gets the notifications. */
              url?: string;
              [key: string]: unknown;
            };
            /** A webhook with your own headers and body. */
            customWebhook?: {
              /**
               * URL that gets the notifications. It must use HTTPS.
               * @minLength 1
               */
              url: string;
              /**
               * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
               * @minLength 1
               */
              body: string;
              /** HTTP headers of the request, by name. */
              headers?: Record<string, string>;
              /** HTTP headers with secret values, such as Authorization, by name. */
              secretHeaders?: Record<string, string>;
              [key: string]: unknown;
            };
            /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
            amp?: {
              /**
               * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
               * @minLength 1
               */
              webhookUrl: string;
              [key: string]: unknown;
            };
            /** The API channel of a published ChatGPT workspace agent. */
            chatgptWorkspaceAgent?: {
              /**
               * Trigger ID of the API channel, which starts with agtch_.
               * @minLength 1
               */
              triggerId: string;
              /**
               * Access token of ChatGPT. It needs the scope Workspace Agents.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Claude Code routine. */
            claudeCode?: {
              /**
               * Routine ID from the API trigger of the routine.
               * @minLength 1
               */
              routineId: string;
              /**
               * Bearer token of the routine.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Cursor automation. */
            cursor?: {
              /**
               * Webhook URL of the automation.
               * @minLength 1
               */
              webhookUrl: string;
              /**
               * Bearer token of the webhook.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Whether Axiom turned the notifier off because deliveries failed again and again. It is false when a user set disabledUntil. */
          disabled?: boolean;
          /** Time until which the notifier is off. Null when it is on. */
          disabledUntil?: string | null;
          /** The error for which Axiom turned the notifier off. Always empty for email. */
          lastError?: string;
          /** Email address or user ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organizations of the user who owns the token, with their plans and limits. An organization that requires SAML sign-in is only in the list when the token has a SAML sign-in. Needs a connection with a personal access token. */
    "axiom.list_organizations": {
      input: Record<string, never>;
      output: {
        /** The organizations. */
        organizations: Array<{
          /** Organization ID. */
          id?: string;
          /** Organization name. */
          name?: string;
          /** Role of the user in the organization. */
          role?: string;
          /** Main email address of the organization. */
          primaryEmail?: string;
          /** Edge deployment that stores the data of a new dataset. */
          defaultEdgeDeployment?: string;
          /** Plan, such as personal, axiomCloud, or enterprise. */
          plan?: string;
          /** Time when the plan started. */
          planCreated?: string;
          /** State of the payments: na, success, failed, or blocked. */
          paymentStatus?: string;
          /** Time of the first failed payment. */
          firstFailedPayment?: string;
          /** Time when Axiom last updated the usage. */
          lastUsageSync?: string;
          /** What the plan includes, and its limits. */
          license?: {
            /** License ID. */
            id?: string;
            /** Plan of the license. */
            tier?: string;
            /** Who issued the license. */
            issuer?: string;
            /** Who the license is for. */
            issuedTo?: string;
            /**
             * Time when the license was issued.
             * @format date-time
             */
            issuedAt?: string;
            /**
             * Time when the license starts.
             * @format date-time
             */
            validFrom?: string;
            /**
             * Time when the license ends.
             * @format date-time
             */
            expiresAt?: string | null;
            /**
             * Start of the billing period.
             * @format date-time
             */
            billingPeriodStart?: string;
            /**
             * End of the billing period.
             * @format date-time
             */
            billingPeriodEnd?: string;
            /** Data that can be added in a month, in GB. */
            monthlyIngestGb?: number;
            /** Query compute in a month, in GB-hours. */
            monthlyQueryGbHours?: number;
            /** Storage in GB. */
            storageAllowanceGB?: number;
            /** API requests in a second. */
            apiRateLimitPerSecond?: number;
            /** Number of users. */
            maxUsers?: number;
            /** Number of datasets. */
            maxDatasets?: number;
            /** Number of fields in a dataset. */
            maxFields?: number;
            /** Number of monitors. */
            maxMonitors?: number;
            /** Number of endpoints. */
            maxEndpoints?: number;
            /** Longest time range of a query, in seconds. */
            maxQueryWindowSeconds?: number;
            /** Longest time range of the audit log, in seconds. */
            maxAuditWindowSeconds?: number;
            /** Sign-in methods. */
            withAuths?: Array<string>;
            /** Whether each feature is on, by feature name. */
            features?: Record<string, boolean>;
            /** Edge deployment that is the default. */
            defaultEdgeDeployment?: string;
            /** Edge deployments that the organization can use. */
            edgeDeployments?: Array<string>;
            [key: string]: unknown;
          };
          /** Time when the organization was created. */
          metaCreated?: string;
          /** Time when the organization was last changed. */
          metaModified?: string;
          /** Version of the organization record. */
          metaVersion?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the custom roles of the organization with their capabilities and members. The built-in roles axiom-owner, axiom-admin, axiom-user, axiom-read-only, and axiom-none are not in the list. */
    "axiom.list_roles": {
      input: Record<string, never>;
      output: {
        /** The custom roles. */
        roles: Array<{
          /** Role ID. */
          id?: string;
          /** Role name. */
          name?: string;
          /** Role description. */
          description?: string;
          /** IDs of the users who have the role directly, not through a group. */
          members?: Array<string>;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List saved APL queries in the order of their names. A query is left out when the token may not read its dataset. The API of Axiom calls them starred queries. */
    "axiom.list_saved_queries": {
      input: {
        /**
         * How many entries to return at most. The default is 100.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * How many entries to skip. The default is 0.
         * @minimum 0
         */
        offset?: number;
        /**
         * Return only queries that are saved on this dataset.
         * @minLength 1
         */
        dataset?: string;
        /**
         * Whose queries to return: all for everybody, team for the other users of the organization, or your own user ID for yours. Axiom refuses any other value. A personal access token must set it.
         * @minLength 1
         */
        who?: string;
        /**
         * Return only queries with this text in the name. Upper and lower case are the same.
         * @minLength 1
         */
        qs?: string;
      };
      output: {
        /** The saved queries. */
        savedQueries: Array<{
          /** ID of the saved query. */
          id?: string;
          /**
           * Name of the saved query.
           * @minLength 1
           */
          name?: string;
          /** The query and its options. */
          query?: {
            /**
             * The APL query.
             * @minLength 1
             */
            apl: string;
            /** Start of the time range, in RFC 3339 or relative such as now-1h. */
            startTime?: string;
            /** End of the time range, in RFC 3339 or relative such as now. */
            endTime?: string;
            [key: string]: unknown;
          };
          /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
          dataset?: string;
          /** Texts to store with the query, by name. */
          metadata?: Record<string, string>;
          /** Query language, which is apl. */
          kind?: string;
          /** User who saved the query. */
          who?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the members of the organization with their roles. */
    "axiom.list_users": {
      input: Record<string, never>;
      output: {
        /** The members. */
        users: Array<{
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List the views, also those that another organization shares with this one. A view stores an APL query under a name, and other queries use that name in the place of a dataset. */
    "axiom.list_views": {
      input: Record<string, never>;
      output: {
        /** The views. */
        views: Array<{
          /** Name of the view, which is also its ID. */
          name?: string;
          /**
           * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
           * @minLength 1
           */
          aplQuery?: string;
          /** View description. */
          description?: string;
          /** Datasets that the query reads. */
          datasets?: Array<string>;
          /** Region of the datasets. */
          edgeDeployment?: string;
          /** URL of the edge deployment that holds the datasets. */
          edgeDeploymentUrl?: string;
          /** ID of the organization that shares the view with this one. */
          sharedByOrg?: string;
          /** Name of the organization that shares the view with this one. */
          sharedByOrgName?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the virtual fields of a dataset, sorted by the time of their creation. A virtual field is an APL expression that queries can use like a stored field. */
    "axiom.list_virtual_fields": {
      input: {
        /**
         * Dataset name.
         * @minLength 1
         */
        dataset: string;
      };
      output: {
        /** The virtual fields. */
        virtualFields: Array<{
          /** ID of the virtual field. */
          id?: string;
          /**
           * Dataset name.
           * @minLength 1
           */
          dataset?: string;
          /**
           * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
           * @minLength 1
           */
          name?: string;
          /**
           * APL expression that computes the value, such as status >= 500.
           * @minLength 1
           */
          expression?: string;
          /** Field description. */
          description?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values, such as ms or decbytes. */
          unit?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** Replace an API token with a new one that has the same capabilities, and get the new secret in the field token. Axiom shows the secret only in this answer, so store it in a safe place at once. The secret also becomes part of this conversation. Every program that uses the old secret loses access at existingTokenExpiresAt. This includes this connection when it uses that token. A token that has an expiration date cannot be regenerated, so use create_api_token for it. */
    "axiom.regenerate_api_token": {
      input: {
        /**
         * API token ID, as list_api_tokens returns it.
         * @minLength 1
         */
        token_id: string;
        /**
         * Time in RFC 3339 when the old secret stops working. Use the current time to end it at once, or a later time to keep both secrets working until programs have the new one.
         * @format date-time
         */
        existingTokenExpiresAt: string;
        /**
         * Time in RFC 3339 when the new token stops working. Axiom refuses the request when newToken.expiresAt is set too.
         * @format date-time
         */
        newTokenExpiresAt?: string | null;
        /** Settings of the new token. Leave it out to keep the capabilities of the old token. */
        newToken?: {
          /**
           * Token name.
           * @minLength 1
           */
          name: string;
          /** Token description. */
          description?: string;
          /**
           * Time in RFC 3339 when the token stops working, such as 2027-01-01T00:00:00Z. Without it, the token does not expire.
           * @format date-time
           */
          expiresAt?: string | null;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
            }>;
        };
      };
      output: {
        /** The new API token with its secret. */
        apiToken: {
          /** API token ID. */
          id?: string;
          /** Token name. */
          name?: string;
          /** Token description. */
          description?: string;
          /**
           * Time when the token stops working.
           * @format date-time
           */
          expiresAt?: string | null;
          /**
           * Time of the last request that did not add events.
           * @format date-time
           */
          apiLastUsed?: string | null;
          /**
           * Time of the last request that added events.
           * @format date-time
           */
          ingestLastUsed?: string | null;
          /** Identity of the token in the audit log. */
          auditIdentity?: string;
          /** Whether the token has a SAML sign-in. */
          samlAuthenticated?: boolean;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          /** Secret of the token, which programs send to Axiom. Axiom shows it only in this answer. */
          token?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the list of map fields of a dataset. A field that is not in the list stops being a map field. */
    "axiom.replace_map_fields": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /** Names of all fields that should be map fields. */
        mapFields: Array<string>;
      };
      output: {
        /** Names of the map fields. */
        mapFields: Array<string>;
      };
    };
    /** Run a query in the Axiom Processing Language (APL) on logs, traces, or events. The query runs in the region of the first dataset that it names, so one query cannot join datasets of two regions. A wildcard, as in union web*, finds only datasets in the default region of the organization. A query that names no dataset, such as one on a wildcard or a view, needs a connection with an edge deployment, unless the organization's own datasets are all in one region. Without limit or take, Axiom returns up to 1,000 rows. */
    "axiom.run_apl_query": {
      input: {
        /**
         * The APL query, such as ['web-logs'] | where status >= 500 | limit 100.
         * @minLength 1
         */
        apl: string;
        /** The Axiom query result format. */
        format?: "legacy" | "tabular";
        /** Whether Axiom should bypass cached query results. */
        nocache?: boolean;
        /**
         * Cursor for the next page. Use status.minCursor of the last answer when the query sorts by _time desc, or status.maxCursor when it sorts by _time asc. Keep the query and the time range the same.
         * @minLength 1
         */
        cursor?: string;
        /**
         * End of the time range, in RFC 3339 or relative such as now.
         * @minLength 1
         */
        endTime?: string;
        /** Whether the next page repeats the event at cursor. The default is false. */
        includeCursor?: boolean;
        /** Axiom query options passed through to the APL API. */
        queryOptions?: Record<string, unknown>;
        /**
         * Start of the time range, in RFC 3339 or relative such as now-1h.
         * @minLength 1
         */
        startTime?: string;
        /** Variables inserted into the APL query. */
        variables?: Record<string, Record<string, unknown>>;
      };
      output: {
        /** The raw Axiom query result. */
        result?: Record<string, unknown>;
        /** The dataset names included in the query result. */
        datasetNames?: Array<string>;
        /** The Axiom query result format. */
        format?: string;
        /** The Axiom query execution status. */
        status?: {
          /** The number of blocks served from cache. */
          blocksCached?: number;
          /** The number of blocks examined by the query. */
          blocksExamined?: number;
          /** The number of blocks matched by the query. */
          blocksMatched?: number;
          /** The Axiom cache status code for the query. */
          cacheStatus?: number;
          /** The query elapsed time in nanoseconds. */
          elapsedTime?: number;
          /** Whether Axiom returned a partial query result. */
          isPartial?: boolean;
          /** The latest block time scanned by the query. */
          maxBlockTime?: string;
          /** The maximum cursor returned by the query. */
          maxCursor?: string;
          /** The earliest block time scanned by the query. */
          minBlockTime?: string;
          /** The minimum cursor returned by the query. */
          minCursor?: string;
          /** The number of groups produced by the query. */
          numGroups?: number;
          /** The number of rows examined by the query. */
          rowsExamined?: number;
          /** The number of rows matched by the query. */
          rowsMatched?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Run a query in the Metrics Processing Language (MPL) on a metrics dataset, which has the kind otel:metrics:v1. Find the names with list_metrics and list_metric_tags first. */
    "axiom.run_mpl_query": {
      input: {
        /**
         * The MPL query, such as `my-metrics`:`http.server.duration` | align to 5m using avg. Read get_mpl_reference for the language.
         * @minLength 1
         */
        mpl: string;
        /**
         * Start of the time range, in RFC 3339 or relative such as now-1h.
         * @minLength 1
         */
        startTime: string;
        /**
         * End of the time range, in RFC 3339 or relative such as now.
         * @minLength 1
         */
        endTime: string;
        /** Values for the parameters that the query declares with param. Add param__ before the name of a parameter, and write its value as an MPL literal in a string, such as {"param__ds": "`my-metrics`", "param__host": "\"web-1\"", "param__window": "5m"}. */
        params?: Record<string, string>;
      };
      output: {
        /** The query result. */
        result: {
          /** One entry for each metric and combination of tags. */
          series?: Array<{
            /** Metric name. */
            metric?: string;
            /** Tags of the series. */
            tags?: Record<string, unknown>;
            /** Time of the first value in Unix seconds. */
            start?: number;
            /** Seconds between two values. */
            resolution?: number;
            /** Values in time order. A null means that the interval has no data. */
            data?: Array<unknown>;
            /** One value for the whole series. */
            summary?: number | null;
            [key: string]: unknown;
          }>;
          /** Facts about the query run. */
          metadata?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
    };
    /** Run several APL and MPL queries in one request. All queries must read datasets of the same region. A query that fails gives an error event and does not stop the others. */
    "axiom.run_query_batch": {
      input: {
        /**
         * The queries.
         * @minItems 1
         */
        queries: Array<Record<string, unknown>>;
        /**
         * How many queries run at the same time. The default is 10.
         * @minimum 1
         * @maximum 20
         */
        maxConcurrency?: number;
        /** Whether Axiom should bypass cached query results. */
        nocache?: boolean;
      };
      output: {
        /** One event for each query, in the order in which the queries finished. */
        events: Array<{
          /** Event name, which is result, or error for a failed query. */
          event?: string;
          /** The result, in the form that run_apl_query or run_mpl_query returns. */
          data?: unknown;
          [key: string]: unknown;
        }>;
      };
    };
    /** Delete the data of a dataset that is older than a given age. The deletion runs in the background. */
    "axiom.trim_dataset": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Age of the oldest data to keep, as a Go duration such as 720h for 30 days.
         * @minLength 1
         */
        maxDuration: string;
      };
      output: {
        /** The job that does the work. It can take hours. */
        job: {
          /** Job ID. */
          jobID?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Change the fields of an annotation that you send. All other fields stay. A field cannot be cleared, because Axiom ignores an empty value. */
    "axiom.update_annotation": {
      input: {
        /**
         * Annotation ID, which starts with ann_.
         * @minLength 1
         * @pattern ^ann_
         */
        annotation_id: string;
        /**
         * Names of the datasets whose charts show the annotation.
         * @minItems 1
         */
        datasets?: Array<string>;
        /**
         * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
         * @minLength 1
         * @maxLength 256
         * @pattern ^[a-z0-9-]+$
         */
        type?: string;
        /**
         * Short text that the charts show.
         * @maxLength 256
         */
        title?: string;
        /**
         * Longer text about the event.
         * @maxLength 512
         */
        description?: string;
        /**
         * Link to more about the event, such as a pull request.
         * @maxLength 512
         */
        url?: string;
        /**
         * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
         * @format date-time
         */
        time?: string;
        /**
         * End of an event that lasted, in RFC 3339. It must not be before time.
         * @format date-time
         */
        endTime?: string;
      };
      output: {
        /** The annotation. */
        annotation: {
          /** Annotation ID. */
          id?: string;
          /**
           * Names of the datasets whose charts show the annotation.
           * @minItems 1
           */
          datasets?: Array<string>;
          /**
           * Type of the event, such as deploy or config-change. Use only lowercase letters, digits, and hyphens.
           * @minLength 1
           * @maxLength 256
           * @pattern ^[a-z0-9-]+$
           */
          type?: string;
          /**
           * Short text that the charts show.
           * @maxLength 256
           */
          title?: string;
          /**
           * Longer text about the event.
           * @maxLength 512
           */
          description?: string;
          /**
           * Link to more about the event, such as a pull request.
           * @maxLength 512
           */
          url?: string;
          /**
           * Time of the event in RFC 3339, such as 2026-12-01T00:00:00Z. It must not be in the future.
           * @format date-time
           */
          time?: string;
          /**
           * End of the event.
           * @format date-time
           */
          endTime?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Replace a correlation group. Set at least one dataset. A dataset that you leave out is removed from the group. Axiom refuses a slug or a dataset that another group has. */
    "axiom.update_correlation_group": {
      input: Record<string, unknown>;
      output: {
        /** A correlation group. */
        correlationGroup: {
          /** ID of the correlation group. The actions use slug instead. */
          id?: string;
          /**
           * Display name of the correlation group.
           * @minLength 1
           * @maxLength 255
           */
          name?: string;
          /**
           * Slug of the correlation group, such as checkout. An update with a different slug renames the group.
           * @minLength 1
           * @maxLength 255
           * @pattern ^[a-z0-9_-]+$
           */
          slug?: string;
          /**
           * Name of the logs dataset.
           * @minLength 1
           * @maxLength 80
           */
          logsDataset?: string;
          /**
           * Name of the traces dataset.
           * @minLength 1
           * @maxLength 80
           */
          tracesDataset?: string;
          /**
           * Name of the metrics dataset.
           * @minLength 1
           * @maxLength 80
           */
          metricsDataset?: string;
          /** Time of the creation in RFC 3339. */
          createdAt?: string;
          /** Time of the last change in RFC 3339. */
          updatedAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Change the name of the user who owns the token of this connection. The answer does not contain the role. Needs a connection with a personal access token. */
    "axiom.update_current_user": {
      input: {
        /**
         * New full name.
         * @minLength 1
         */
        name: string;
      };
      output: {
        /** A user. */
        user: {
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Replace the document of a dashboard. What the new document leaves out is lost, so change the document that get_dashboard returned and send all of it, together with its version. Axiom then refuses the update when somebody else saved the dashboard in the meantime. When no dashboard has the UID, Axiom creates one. An integration dashboard cannot be changed. Use update_dashboard_chart to change one chart. */
    "axiom.update_dashboard": {
      input: {
        /**
         * UID of the dashboard, as list_dashboards returns it.
         * @minLength 1
         */
        dashboard_uid: string;
        /** The dashboard document. The full schema is https://axiom.co/docs/schemas/dashboard.json. Axiom refuses a top-level field that the schema does not have. */
        dashboard: {
          /**
           * Dashboard name.
           * @minLength 1
           * @maxLength 100
           */
          name: string;
          /** User ID of the owner, or X-AXIOM-EVERYONE to share the dashboard with the whole organization. An API token can only read shared dashboards. */
          owner: string;
          /**
           * Dashboard description.
           * @maxLength 1000
           */
          description?: string;
          /**
           * The charts.
           * @maxItems 200
           */
          charts: Array<{
            /**
             * ID of the chart, which is unique in the dashboard.
             * @minLength 1
             * @maxLength 200
             */
            id: string;
            /** Chart type. */
            type: "TimeSeries" | "Heatmap" | "LogStream" | "Pie" | "Scatter" | "Table" | "TopK" | "Statistic" | "Gauge" | "Note" | "MonitorList" | "SmartFilter" | "Spacer" | "Visualize";
            /**
             * Title of the chart. A Note has none.
             * @minLength 1
             * @maxLength 500
             */
            name?: string;
            /** Query of the chart. Set either apl or mpl. Note, MonitorList, SmartFilter, and Spacer have no query. */
            query?: {
              /**
               * APL query for logs, traces, or events.
               * @minLength 1
               * @maxLength 500000
               */
              apl?: string;
              /**
               * MPL query for metrics.
               * @minLength 1
               * @maxLength 500000
               */
              mpl?: string;
              [key: string]: unknown;
            };
            /**
             * ID of the section that contains the chart. Without it, the chart is above the first section. A SmartFilter cannot have one.
             * @format uuid
             */
            sectionId?: string;
            [key: string]: unknown;
          }>;
          /**
           * Position and size of the charts on a grid of 12 columns. Every chart needs exactly one entry.
           * @maxItems 200
           */
          layout: Array<{
            /**
             * ID of the chart.
             * @minLength 1
             * @maxLength 200
             */
            i: string;
            /**
             * Column where the chart starts.
             * @minimum 0
             * @maximum 11
             */
            x: number;
            /**
             * Row where the chart starts.
             * @minimum 0
             */
            y: number | null;
            /**
             * Width in columns.
             * @minimum 1
             * @maximum 12
             */
            w: number;
            /**
             * Height in rows.
             * @minimum 0.5
             * @maximum 100
             */
            h: number;
            [key: string]: unknown;
          }>;
          /**
           * Sections that group charts, from top to bottom.
           * @maxItems 1000
           */
          sections?: Array<{
            /**
             * ID of the section, a UUID.
             * @format uuid
             */
            id: string;
            /**
             * Section title.
             * @minLength 1
             * @maxLength 200
             */
            title: string;
            /** Whether the section is closed when the dashboard opens. */
            defaultCollapsed?: boolean;
            [key: string]: unknown;
          }>;
          /** Seconds between two automatic refreshes. 0 turns them off. */
          refreshTime: 0 | 15 | 60 | 300;
          /** Version of the document format. */
          schemaVersion: 2;
          /**
           * Start of the time range. It is relative, such as qr-now-1h, or Unix time in milliseconds as a string.
           * @minLength 1
           * @maxLength 100
           */
          timeWindowStart: string;
          /**
           * End of the time range. It is qr-now for a relative start, or Unix time in milliseconds as a string.
           * @minLength 1
           * @maxLength 100
           */
          timeWindowEnd: string;
          /** How far back the period is that the charts compare with, such as -1d. Leave it out for no comparison, or when againstTimestamp is set. */
          against?: "-1h" | "-3h" | "-6h" | "-12h" | "-1d" | "-3d" | "-7d" | "-1w" | "-2w" | "-3w" | "-30d" | "-60d" | "-90d";
          /**
           * Time that the charts compare with, in ISO 8601, relative such as now-1d, or as Unix time in milliseconds. Leave it out when against is set.
           * @maxLength 100
           */
          againstTimestamp?: string;
          /**
           * UID of the dashboard. Leave it out of a document that you copy to a new dashboard.
           * @pattern ^[A-Za-z0-9_-]{1,128}$
           */
          uid?: string;
          [key: string]: unknown;
        };
        /** The version that get_dashboard returned. Axiom refuses the change when somebody saved the dashboard after that. Required unless overwrite is true. */
        version?: number;
        /** Whether to save without the check of version, which can undo the change of somebody else. The default is false. */
        overwrite?: boolean;
        /**
         * IDs of the labels that the resource gets. The list replaces the labels that are assigned now, and an empty list removes them. Leave it out to keep them.
         * @maxItems 500
         */
        labelIds?: Array<string>;
        /** Short note about the change. */
        message?: string;
      };
      output: {
        /** What Axiom saved. */
        result: {
          /** Whether the dashboard is new. */
          status?: "created" | "updated";
          /** Whether the save overwrote a dashboard. */
          overwritten?: boolean;
          /** A dashboard. */
          dashboard?: {
            /** UID, which other actions take as dashboard_uid. */
            uid?: string;
            /** Dashboard ID. The actions use uid instead. */
            id?: string;
            /** A managed dashboard is a saved one. An integration dashboard is one that Axiom generates for a dataset, and nobody can change it. */
            type?: "managed" | "integration";
            /** The dashboard document, in the form that update_dashboard takes. */
            dashboard?: Record<string, unknown>;
            /** Version of the last save. An integration dashboard has none. */
            version?: number | null;
            /** Time of the creation in RFC 3339. An integration dashboard has none. */
            createdAt?: string | null;
            /** Who created the dashboard. An integration dashboard has none. */
            createdBy?: string | null;
            /** Time of the last save in RFC 3339. An integration dashboard has none. */
            updatedAt?: string | null;
            /** Who saved the dashboard last. An integration dashboard has none. */
            updatedBy?: string | null;
            /** Whether the last save came from the MCP server of Axiom. */
            updatedByAgent?: boolean;
            /** IDs of the assigned labels. */
            labelIds?: Array<string>;
            /** Names of the assigned labels. */
            labelNames?: Array<string>;
            /** The assigned labels. Absent with exclude set to labels. */
            labels?: Array<{
              /** Label ID, which starts with lbl_. */
              id?: string;
              /** Label name. */
              name?: string;
              /** Label description. */
              description?: string | null;
              /** Color of the label. */
              color?: {
                /** Color source for this label. */
                type?: "palette";
                /** Name. */
                name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
                [key: string]: unknown;
              };
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Change some fields of one chart in a dashboard. The other fields and the other charts stay. Send the version that get_dashboard returned. Axiom then refuses the change when somebody else saved the dashboard in the meantime. An integration dashboard cannot be changed. Use update_dashboard to add, remove, or move a chart. */
    "axiom.update_dashboard_chart": {
      input: {
        /**
         * UID of the dashboard, as list_dashboards returns it.
         * @minLength 1
         */
        dashboard_uid: string;
        /**
         * ID of the chart, as the document from get_dashboard lists it.
         * @minLength 1
         */
        chart_id: string;
        /** The fields to change, as a JSON merge patch, such as {"name":"Errors","query":{"apl":"['web-logs'] | count"}}. A null removes a field, and a list replaces the whole old list. Leave id out, because it cannot change. */
        chart: Record<string, unknown>;
        /** The version that get_dashboard returned. Axiom refuses the change when somebody saved the dashboard after that. Required unless overwrite is true. */
        version?: number;
        /** Whether to save without the check of version, which can undo the change of somebody else. The default is false. */
        overwrite?: boolean;
        /** Short note about the change. */
        message?: string;
      };
      output: {
        /** What Axiom saved. */
        result: {
          /** Whether the dashboard is new. */
          status?: "created" | "updated";
          /** Whether the save overwrote a dashboard. */
          overwritten?: boolean;
          /** A dashboard. */
          dashboard?: {
            /** UID, which other actions take as dashboard_uid. */
            uid?: string;
            /** Dashboard ID. The actions use uid instead. */
            id?: string;
            /** A managed dashboard is a saved one. An integration dashboard is one that Axiom generates for a dataset, and nobody can change it. */
            type?: "managed" | "integration";
            /** The dashboard document, in the form that update_dashboard takes. */
            dashboard?: Record<string, unknown>;
            /** Version of the last save. An integration dashboard has none. */
            version?: number | null;
            /** Time of the creation in RFC 3339. An integration dashboard has none. */
            createdAt?: string | null;
            /** Who created the dashboard. An integration dashboard has none. */
            createdBy?: string | null;
            /** Time of the last save in RFC 3339. An integration dashboard has none. */
            updatedAt?: string | null;
            /** Who saved the dashboard last. An integration dashboard has none. */
            updatedBy?: string | null;
            /** Whether the last save came from the MCP server of Axiom. */
            updatedByAgent?: boolean;
            /** IDs of the assigned labels. */
            labelIds?: Array<string>;
            /** Names of the assigned labels. */
            labelNames?: Array<string>;
            /** The assigned labels. Absent with exclude set to labels. */
            labels?: Array<{
              /** Label ID, which starts with lbl_. */
              id?: string;
              /** Label name. */
              name?: string;
              /** Label description. */
              description?: string | null;
              /** Color of the label. */
              color?: {
                /** Color source for this label. */
                type?: "palette";
                /** Name. */
                name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
                [key: string]: unknown;
              };
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Replace the description and the retention of a dataset. A description that you leave out is cleared, and a retention that you leave out goes back to the default of the plan, which can delete old data. */
    "axiom.update_dataset": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /** The dataset description. */
        description?: string;
        /**
         * The number of days Axiom should retain data in the dataset. 0 means the default of the plan.
         * @minimum 0
         */
        retentionDays?: number;
        /**
         * IDs of the labels that the resource gets. The list replaces the labels that are assigned now, and an empty list removes them. Leave it out to keep them.
         * @maxItems 500
         */
        labelIds?: Array<string>;
      };
      output: {
        /** An Axiom dataset resource. */
        dataset: {
          /** Whether the dataset can accept writes with the current token. */
          canWrite?: boolean;
          /** The RFC3339-formatted time when the dataset was created. */
          created?: string;
          /** The dataset description. */
          description?: string;
          /** The edge deployment assigned to the dataset. */
          edgeDeployment?: string;
          /** The Axiom dataset ID. */
          id?: string;
          /** The Axiom dataset kind. */
          kind?: string;
          /** Map fields configured on the dataset. Null when it has none. */
          mapFields?: Array<string> | null;
          /** The unique Axiom dataset name. */
          name?: string;
          /** The number of days Axiom retains data in the dataset. */
          retentionDays?: number;
          /** The organization ID that shared this dataset when applicable. */
          sharedByOrg?: string;
          /** The RFC3339-formatted time when the dataset was last updated. */
          updatedAt?: string;
          /** Whether the dataset uses a retention period. */
          useRetentionPeriod?: boolean;
          /** The display name of the dataset creator. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the unit, the description, and the visibility of a field. A setting that you leave out is cleared. */
    "axiom.update_dataset_field": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
        /**
         * Field name, such as status or geo.city.
         * @minLength 1
         */
        field_id: string;
        /** Unit of the values, such as ms or decbytes. */
        unit?: string;
        /** Field description. */
        description?: string;
        /** Whether Axiom hides the field in its console. */
        hidden?: boolean;
      };
      output: {
        /** A field in the schema of a dataset. */
        field: {
          /** Field name. */
          name?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values. */
          unit?: string;
          /** Field description. */
          description?: string;
          /** Whether Axiom hides the field in its console. */
          hidden?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the name, the description, the members, and the roles of a group. A setting that you leave out is cleared, so read the group with get_group first. The members stay the same when isManaged is true. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.update_group": {
      input: {
        /**
         * Group ID, as list_groups returns it.
         * @minLength 1
         */
        group_id: string;
        /**
         * Group name. It must be unique.
         * @minLength 1
         */
        name: string;
        /** Group description. */
        description?: string;
        /** IDs of the users in the group, as list_users returns them. */
        members?: Array<string>;
        /** IDs of the roles that every member gets: custom roles, as list_roles returns them, or the built-in roles axiom-owner, axiom-admin, axiom-user, axiom-read-only, and axiom-none. */
        roles?: Array<string>;
      };
      output: {
        /** A group. */
        group: {
          /** Group ID. */
          id?: string;
          /** Group name. */
          name?: string;
          /** Group description. */
          description?: string;
          /** IDs of the users in the group. */
          members?: Array<string>;
          /** IDs of the roles that every member gets. */
          roles?: Array<string>;
          /** Whether the group comes from an identity provider. Axiom does not delete such a group or change its members. */
          isManaged?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Change the name, the description, and the color of a label on every resource that carries it. Send all three, because Axiom does not say whether it keeps a description or a color that you leave out. */
    "axiom.update_label": {
      input: {
        /**
         * Label ID, as list_labels returns it.
         * @pattern ^lbl_
         */
        label_id: string;
        /**
         * Label name. No other label may have it.
         * @minLength 1
         * @maxLength 128
         */
        name: string;
        /**
         * Label description.
         * @maxLength 512
         */
        description?: string | null;
        /** Color of the label. The type is always palette. */
        color?: {
          /** Color source for this label. */
          type: "palette";
          /** Name. */
          name: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
        };
      };
      output: {
        /** A label. */
        label: {
          /** Label ID, which starts with lbl_. */
          id?: string;
          /** Label name. */
          name?: string;
          /** Label description. */
          description?: string | null;
          /** Color of the label. */
          color?: {
            /** Color source for this label. */
            type?: "palette";
            /** Name. */
            name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
            [key: string]: unknown;
          };
          /** How many resources carry the label. */
          resources_count?: {
            /** Number of dashboards. */
            dashboards?: number;
            /** Number of datasets. */
            datasets?: number;
            /** Number of monitors. */
            monitors?: number;
            /** Number of notifiers. */
            notifiers?: number;
            /** Number of all resources. */
            total?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Replace the settings of a monitor and clear the current state of its alert. A setting that you leave out goes back to its default, except the labels, so read the monitor with get_monitor and send all settings that must stay. Axiom runs the query once before it saves the monitor, and saves nothing when the query fails. */
    "axiom.update_monitor": {
      input: Record<string, unknown>;
      output: {
        /** The monitor. */
        monitor: {
          /** Monitor ID. */
          id?: string;
          /**
           * Monitor name.
           * @minLength 1
           */
          name?: string;
          /** What triggers the monitor. Threshold compares a number with threshold. MatchEvent looks for matching events. AnomalyDetection looks for values that differ from those of earlier days. NewValues looks for values in the column trackedValue that did not occur before, and sends one notification for each of them. */
          type?: "Threshold" | "MatchEvent" | "AnomalyDetection" | "NewValues";
          /** Monitor description. */
          description?: string;
          /** The APL query that the monitor runs on an events dataset, such as ['web-logs'] | where status >= 500 | summarize count(). */
          aplQuery?: string;
          /** The MPL query that the monitor runs on a metrics dataset, in place of aplQuery. Read get_mpl_reference for the language. */
          mplQuery?: string;
          /** Column of the query result that the monitor checks. */
          columnName?: string;
          /**
           * Minutes between two runs.
           * @minimum 1
           */
          intervalMinutes?: number;
          /**
           * How many minutes of data each run reads. For a NewValues monitor, the default is intervalMinutes, and a lower value is not allowed.
           * @minimum 1
           */
          rangeMinutes?: number;
          /**
           * Seconds by which the time range of each run moves back, so that data that arrives late counts too. With 60, a run at 12:00 reads data up to 11:59.
           * @maximum 86400
           */
          secondDelay?: number;
          /** For Threshold monitors. How the value is compared with threshold: Below (<), BelowOrEqual (<=), Above (>), or AboveOrEqual (>=). AboveOrBelow triggers when the value is outside a range. */
          operator?: "Below" | "BelowOrEqual" | "Above" | "AboveOrEqual" | "AboveOrBelow";
          /** For Threshold monitors. The number that the value is compared with. */
          threshold?: number;
          /**
           * For AnomalyDetection monitors. How many earlier days the value is compared with.
           * @maximum 7
           */
          compareDays?: number;
          /**
           * For AnomalyDetection monitors. By how many percent the value may differ before the monitor triggers.
           * @maximum 100
           */
          tolerance?: number;
          /** For NewValues monitors only, and required for them. Column of the query result that the monitor checks for new values. */
          trackedValue?: string;
          /**
           * For NewValues monitors only. A value is new when it did not occur in this number of days.
           * @minimum 1
           */
          lookbackDays?: number;
          /** For NewValues monitors only. Values from this number of days before the first run count as known, so they do not trigger the monitor. It must not be more than lookbackDays. 0 turns this off. */
          backfillDays?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the latest runs count, with the current one. It works only together with triggerAfterNPositiveResults. */
          triggerFromNRuns?: number;
          /** For Threshold and AnomalyDetection monitors. How many of the runs in triggerFromNRuns must meet the condition, and the current run must be one of them. With 3 in both fields, the monitor triggers after 3 such runs in a row. With 0 or without it, one run is enough. Axiom lowers a value that is above triggerFromNRuns. */
          triggerAfterNPositiveResults?: number;
          /** Whether the monitor also alerts when there is no data. */
          alertOnNoData?: boolean;
          /** IDs of the notifiers that get the notifications, as list_notifiers returns them. Without a notifier, the monitor sends nothing. */
          notifierIds?: Array<string>;
          /** Whether the monitor notifies by group of the query result. */
          notifyByGroup?: boolean;
          /** Whether every run sends a notification. */
          notifyEveryRun?: boolean;
          /** Whether a notification contains a chart of the query. */
          includeChart?: boolean;
          /** Whether a person can resolve the alert by hand. */
          resolvable?: boolean;
          /** Whether the monitor skips resolved alerts. */
          skipResolved?: boolean;
          /** Whether the monitor is off. */
          disabled?: boolean;
          /**
           * Time in RFC 3339 until which the monitor is off, such as 2026-12-01T00:00:00Z. Null means no such time.
           * @format date-time
           */
          disabledUntil?: string | null;
          /** Names of the datasets that the query reads. */
          datasets?: Array<string>;
          /** The latest error of a run. */
          lastError?: string;
          /** User ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the name, the channel, and disabledUntil of a notifier. A setting that you leave out is cleared, except the labels, so read the notifier with get_notifier and send all settings that must stay. The answer contains the settings of the channel, such as webhook URLs and keys. */
    "axiom.update_notifier": {
      input: {
        /**
         * Notifier ID, as list_notifiers returns it.
         * @minLength 1
         */
        notifier_id: string;
        /**
         * Notifier name.
         * @minLength 1
         */
        name: string;
        /** The channel and its settings. Set exactly one channel. */
        properties: {
          /** Email. */
          email?: {
            /** Email addresses that get the notifications. */
            emails?: Array<string>;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Slack, with an incoming webhook. */
          slack?: {
            /** URL of the incoming webhook. */
            slackUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Discord, with a bot. */
          discord?: {
            /** ID of the Discord channel. */
            discordChannel?: string;
            /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
            discordToken?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Discord, with a webhook. */
          discordWebhook?: {
            /** URL of the Discord webhook. */
            discordWebhookUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** Microsoft Teams, with a webhook. */
          microsoftTeams?: {
            /** URL of the Microsoft Teams webhook. */
            microsoftTeamsUrl?: string;
            /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
            messageTemplate?: {
              /** Template of the title, such as {{.Action}}: {{.Name}}. */
              title?: string;
              /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
              body?: string;
            };
          };
          /** PagerDuty. */
          pagerduty?: {
            /** Integration key that decides where PagerDuty sends the alert. */
            routingKey?: string;
            /** API token of PagerDuty. */
            token?: string;
          };
          /** Opsgenie. */
          opsgenie?: {
            /** API key of Opsgenie. */
            apiKey?: string;
            /** Whether the Opsgenie account is in the EU region. */
            isEU?: boolean;
          };
          /** Alerts in Jira Service Management. */
          jiraServiceManagement?: {
            /**
             * API key of an API integration in Jira Service Management.
             * @minLength 1
             */
            apiKey: string;
          };
          /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
          webhook?: {
            /** URL that gets the notifications. */
            url?: string;
          };
          /** A webhook with your own headers and body. */
          customWebhook?: {
            /**
             * URL that gets the notifications. It must use HTTPS.
             * @minLength 1
             */
            url: string;
            /**
             * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
             * @minLength 1
             */
            body: string;
            /** HTTP headers of the request, by name. */
            headers?: Record<string, string>;
            /** HTTP headers with secret values, such as Authorization, by name. */
            secretHeaders?: Record<string, string>;
          };
          /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
          amp?: {
            /**
             * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
             * @minLength 1
             */
            webhookUrl: string;
          };
          /** The API channel of a published ChatGPT workspace agent. */
          chatgptWorkspaceAgent?: {
            /**
             * Trigger ID of the API channel, which starts with agtch_.
             * @minLength 1
             */
            triggerId: string;
            /**
             * Access token of ChatGPT. It needs the scope Workspace Agents.
             * @minLength 1
             */
            token: string;
          };
          /** A Claude Code routine. */
          claudeCode?: {
            /**
             * Routine ID from the API trigger of the routine.
             * @minLength 1
             */
            routineId: string;
            /**
             * Bearer token of the routine.
             * @minLength 1
             */
            token: string;
          };
          /** A Cursor automation. */
          cursor?: {
            /**
             * Webhook URL of the automation.
             * @minLength 1
             */
            webhookUrl: string;
            /**
             * Bearer token of the webhook.
             * @minLength 1
             */
            token: string;
          };
        };
        /**
         * Time in RFC 3339 until which the notifier is off, such as 2026-12-01T00:00:00Z. Without it, the notifier is on.
         * @format date-time
         */
        disabledUntil?: string;
        /**
         * IDs of the labels that the resource gets. The list replaces the labels that are assigned now, and an empty list removes them. Leave it out to keep them.
         * @maxItems 500
         */
        labelIds?: Array<string>;
      };
      output: {
        /** The notifier. */
        notifier: {
          /** Notifier ID. */
          id?: string;
          /** Notifier name. */
          name?: string;
          /** The channel and its settings, which can be secret. */
          properties?: {
            /** Email. */
            email?: {
              /** Email addresses that get the notifications. */
              emails?: Array<string>;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Slack, with an incoming webhook. */
            slack?: {
              /** URL of the incoming webhook. */
              slackUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a bot. */
            discord?: {
              /** ID of the Discord channel. */
              discordChannel?: string;
              /** Token of the bot. The API documents of Axiom show it after the word Bot, such as Bot abc123. */
              discordToken?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Discord, with a webhook. */
            discordWebhook?: {
              /** URL of the Discord webhook. */
              discordWebhookUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** Microsoft Teams, with a webhook. */
            microsoftTeams?: {
              /** URL of the Microsoft Teams webhook. */
              microsoftTeamsUrl?: string;
              /** Go templates for the message. Without a title or a body, Axiom uses its own. The variables include {{.Title}}, {{.Body}}, {{.Name}}, {{.Action}}, {{.Value}}, {{.Threshold}}, {{.Labels}}, {{.Groups}}, and {{.MatchedEvent}}. When a template fails, Axiom sends its own message. */
              messageTemplate?: {
                /** Template of the title, such as {{.Action}}: {{.Name}}. */
                title?: string;
                /** Template of the text, such as The value is {{.Value}} and the limit is {{.Threshold}}. */
                body?: string;
              };
              [key: string]: unknown;
            };
            /** PagerDuty. */
            pagerduty?: {
              /** Integration key that decides where PagerDuty sends the alert. */
              routingKey?: string;
              /** API token of PagerDuty. */
              token?: string;
              [key: string]: unknown;
            };
            /** Opsgenie. */
            opsgenie?: {
              /** API key of Opsgenie. */
              apiKey?: string;
              /** Whether the Opsgenie account is in the EU region. */
              isEU?: boolean;
              [key: string]: unknown;
            };
            /** Alerts in Jira Service Management. */
            jiraServiceManagement?: {
              /**
               * API key of an API integration in Jira Service Management.
               * @minLength 1
               */
              apiKey: string;
              [key: string]: unknown;
            };
            /** A webhook with the message format of Axiom. Use customWebhook to set the headers and the body. */
            webhook?: {
              /** URL that gets the notifications. */
              url?: string;
              [key: string]: unknown;
            };
            /** A webhook with your own headers and body. */
            customWebhook?: {
              /**
               * URL that gets the notifications. It must use HTTPS.
               * @minLength 1
               */
              url: string;
              /**
               * Go template of the JSON body, such as {"text": {{jsonString .Title}}, "value": {{.Value}}}. The variables include .Action (Open or Closed), .Name, .Title, .Body, .Description, .Value, .Threshold, .MonitorURL, and .QueryURL. jsonString quotes a text. Use jsonObject for .MatchedEvent, and jsonArray for .GroupKeys, .GroupValues, and .Labels.
               * @minLength 1
               */
              body: string;
              /** HTTP headers of the request, by name. */
              headers?: Record<string, string>;
              /** HTTP headers with secret values, such as Authorization, by name. */
              secretHeaders?: Record<string, string>;
              [key: string]: unknown;
            };
            /** An Amp plugin. It must accept a JSON body such as {"text": "..."}. */
            amp?: {
              /**
               * The secret HTTPS URL that createWebhook of the Amp plugin gives. Answers contain it in encrypted form. Send that form back in update_notifier to keep the URL.
               * @minLength 1
               */
              webhookUrl: string;
              [key: string]: unknown;
            };
            /** The API channel of a published ChatGPT workspace agent. */
            chatgptWorkspaceAgent?: {
              /**
               * Trigger ID of the API channel, which starts with agtch_.
               * @minLength 1
               */
              triggerId: string;
              /**
               * Access token of ChatGPT. It needs the scope Workspace Agents.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Claude Code routine. */
            claudeCode?: {
              /**
               * Routine ID from the API trigger of the routine.
               * @minLength 1
               */
              routineId: string;
              /**
               * Bearer token of the routine.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            /** A Cursor automation. */
            cursor?: {
              /**
               * Webhook URL of the automation.
               * @minLength 1
               */
              webhookUrl: string;
              /**
               * Bearer token of the webhook.
               * @minLength 1
               */
              token: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Whether Axiom turned the notifier off because deliveries failed again and again. It is false when a user set disabledUntil. */
          disabled?: boolean;
          /** Time until which the notifier is off. Null when it is on. */
          disabledUntil?: string | null;
          /** The error for which Axiom turned the notifier off. Always empty for email. */
          lastError?: string;
          /** Email address or user ID of the creator. */
          createdBy?: string;
          /**
           * Time of the creation.
           * @format date-time
           */
          createdAt?: string;
          /** Whether the MCP server of Axiom created it. */
          createdByAgent?: boolean;
          /**
           * Time of the last change.
           * @format date-time
           */
          updatedAt?: string;
          /** IDs of the assigned labels. */
          labelIds?: Array<string>;
          /** Names of the assigned labels. */
          labelNames?: Array<string>;
          /** The assigned labels. Absent with exclude set to labels. */
          labels?: Array<{
            /** Label ID, which starts with lbl_. */
            id?: string;
            /** Label name. */
            name?: string;
            /** Label description. */
            description?: string | null;
            /** Color of the label. */
            color?: {
              /** Color source for this label. */
              type?: "palette";
              /** Name. */
              name?: "red" | "coral" | "orange" | "amber" | "yellow" | "lime" | "green" | "teal" | "blue" | "iris" | "purple" | "pink";
              [key: string]: unknown;
            };
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Rename an organization. The user who owns the token must be an owner of the organization. Needs a connection with a personal access token. */
    "axiom.update_organization": {
      input: {
        /**
         * Organization ID, as list_organizations returns it, such as my-org-a1b2.
         * @minLength 1
         */
        organization_id: string;
        /**
         * Organization name.
         * @minLength 1
         */
        name: string;
      };
      output: {
        /** An organization. */
        organization: {
          /** Organization ID. */
          id?: string;
          /** Organization name. */
          name?: string;
          /** Role of the user in the organization. */
          role?: string;
          /** Main email address of the organization. */
          primaryEmail?: string;
          /** Edge deployment that stores the data of a new dataset. */
          defaultEdgeDeployment?: string;
          /** Plan, such as personal, axiomCloud, or enterprise. */
          plan?: string;
          /** Time when the plan started. */
          planCreated?: string;
          /** State of the payments: na, success, failed, or blocked. */
          paymentStatus?: string;
          /** Time of the first failed payment. */
          firstFailedPayment?: string;
          /** Time when Axiom last updated the usage. */
          lastUsageSync?: string;
          /** What the plan includes, and its limits. */
          license?: {
            /** License ID. */
            id?: string;
            /** Plan of the license. */
            tier?: string;
            /** Who issued the license. */
            issuer?: string;
            /** Who the license is for. */
            issuedTo?: string;
            /**
             * Time when the license was issued.
             * @format date-time
             */
            issuedAt?: string;
            /**
             * Time when the license starts.
             * @format date-time
             */
            validFrom?: string;
            /**
             * Time when the license ends.
             * @format date-time
             */
            expiresAt?: string | null;
            /**
             * Start of the billing period.
             * @format date-time
             */
            billingPeriodStart?: string;
            /**
             * End of the billing period.
             * @format date-time
             */
            billingPeriodEnd?: string;
            /** Data that can be added in a month, in GB. */
            monthlyIngestGb?: number;
            /** Query compute in a month, in GB-hours. */
            monthlyQueryGbHours?: number;
            /** Storage in GB. */
            storageAllowanceGB?: number;
            /** API requests in a second. */
            apiRateLimitPerSecond?: number;
            /** Number of users. */
            maxUsers?: number;
            /** Number of datasets. */
            maxDatasets?: number;
            /** Number of fields in a dataset. */
            maxFields?: number;
            /** Number of monitors. */
            maxMonitors?: number;
            /** Number of endpoints. */
            maxEndpoints?: number;
            /** Longest time range of a query, in seconds. */
            maxQueryWindowSeconds?: number;
            /** Longest time range of the audit log, in seconds. */
            maxAuditWindowSeconds?: number;
            /** Sign-in methods. */
            withAuths?: Array<string>;
            /** Whether each feature is on, by feature name. */
            features?: Record<string, boolean>;
            /** Edge deployment that is the default. */
            defaultEdgeDeployment?: string;
            /** Edge deployments that the organization can use. */
            edgeDeployments?: Array<string>;
            [key: string]: unknown;
          };
          /** Time when the organization was created. */
          metaCreated?: string;
          /** Time when the organization was last changed. */
          metaModified?: string;
          /** Version of the organization record. */
          metaVersion?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the name, the description, and the capabilities of a custom role. A setting that you leave out is cleared, so read the role with get_role first. The members stay. Needs an Enterprise plan or the RBAC add-on. */
    "axiom.update_role": {
      input: {
        /**
         * ID of a custom role, as list_roles returns it.
         * @minLength 1
         */
        role_id: string;
        /**
         * Role name. It must be unique and must not start with axiom-.
         * @minLength 1
         */
        name: string;
        /** Role description. */
        description?: string;
        /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
        datasetCapabilities?: Record<string, {
            /** Add events. */
            ingest?: Array<"create">;
            /** Run queries. */
            query?: Array<"read">;
            /** Share the dataset with others. */
            share?: Array<"create" | "read" | "delete">;
            /** Saved queries. */
            starredQueries?: Array<"create" | "read" | "update" | "delete">;
            /** Delete old data. */
            trim?: Array<"update">;
            /** Delete fields from the schema. */
            vacuum?: Array<"update">;
            /** Fields that Axiom computes in a query. */
            virtualFields?: Array<"create" | "read" | "update" | "delete">;
          }>;
        /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
        orgCapabilities?: {
          /** Permissions for annotations. */
          annotations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for api tokens. */
          apiTokens?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for audit log. */
          auditLog?: Array<"read">;
          /** Plan and billing settings. */
          billing?: Array<"read" | "update">;
          /** Permissions for dashboards. */
          dashboards?: Array<"create" | "read" | "update" | "delete">;
          /** Datasets and their fields. Access to the events is in datasetCapabilities. */
          datasets?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for endpoints. */
          endpoints?: Array<"create" | "read" | "update" | "delete">;
          /** Apps that are connected to Axiom. */
          integrations?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for labels. */
          labels?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for monitors. */
          monitors?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for notifiers. */
          notifiers?: Array<"create" | "read" | "update" | "delete">;
          /** Roles and groups. */
          rbac?: Array<"create" | "read" | "update" | "delete">;
          /** Permissions for shared access keys. */
          sharedAccessKeys?: Array<"read" | "update">;
          /** Members of the organization and their roles. */
          users?: Array<"create" | "read" | "update" | "delete">;
          /** Views themselves. Access to their data is in viewCapabilities. */
          views?: Array<"create" | "read" | "update" | "delete">;
        };
        /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
        viewCapabilities?: Record<string, {
            /** Run queries. */
            query?: Array<"read">;
            /** Share the view with others. */
            share?: Array<"create" | "read" | "delete">;
          }>;
      };
      output: {
        /** A custom role. */
        role: {
          /** Role ID. */
          id?: string;
          /** Role name. */
          name?: string;
          /** Role description. */
          description?: string;
          /** IDs of the users who have the role directly, not through a group. */
          members?: Array<string>;
          /** What is allowed in each dataset, by dataset name, such as {"logs": {"query": ["read"]}}. */
          datasetCapabilities?: Record<string, {
              /** Add events. */
              ingest?: Array<"create">;
              /** Run queries. */
              query?: Array<"read">;
              /** Share the dataset with others. */
              share?: Array<"create" | "read" | "delete">;
              /** Saved queries. */
              starredQueries?: Array<"create" | "read" | "update" | "delete">;
              /** Delete old data. */
              trim?: Array<"update">;
              /** Delete fields from the schema. */
              vacuum?: Array<"update">;
              /** Fields that Axiom computes in a query. */
              virtualFields?: Array<"create" | "read" | "update" | "delete">;
              [key: string]: unknown;
            }>;
          /** What is allowed in the whole organization, by kind of resource, such as {"monitors": ["read"]}. */
          orgCapabilities?: {
            /** Permissions for annotations. */
            annotations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for api tokens. */
            apiTokens?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for audit log. */
            auditLog?: Array<"read">;
            /** Plan and billing settings. */
            billing?: Array<"read" | "update">;
            /** Permissions for dashboards. */
            dashboards?: Array<"create" | "read" | "update" | "delete">;
            /** Datasets and their fields. Access to the events is in datasetCapabilities. */
            datasets?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for endpoints. */
            endpoints?: Array<"create" | "read" | "update" | "delete">;
            /** Apps that are connected to Axiom. */
            integrations?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for labels. */
            labels?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for monitors. */
            monitors?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for notifiers. */
            notifiers?: Array<"create" | "read" | "update" | "delete">;
            /** Roles and groups. */
            rbac?: Array<"create" | "read" | "update" | "delete">;
            /** Permissions for shared access keys. */
            sharedAccessKeys?: Array<"read" | "update">;
            /** Members of the organization and their roles. */
            users?: Array<"create" | "read" | "update" | "delete">;
            /** Views themselves. Access to their data is in viewCapabilities. */
            views?: Array<"create" | "read" | "update" | "delete">;
            [key: string]: unknown;
          };
          /** What is allowed in each view, by view name, such as {"errors": {"query": ["read"]}}. */
          viewCapabilities?: Record<string, {
              /** Run queries. */
              query?: Array<"read">;
              /** Share the view with others. */
              share?: Array<"create" | "read" | "delete">;
              [key: string]: unknown;
            }>;
          [key: string]: unknown;
        };
      };
    };
    /** Replace the name, the query, the dataset, and the metadata of a saved query. Query options and metadata that you leave out are cleared. A personal access token can only change queries of its own user. */
    "axiom.update_saved_query": {
      input: {
        /**
         * ID of the saved query, as list_saved_queries returns it.
         * @minLength 1
         */
        saved_query_id: string;
        /**
         * Name of the saved query.
         * @minLength 1
         */
        name: string;
        /** The query and its options. */
        query: {
          /**
           * The APL query.
           * @minLength 1
           */
          apl: string;
          /** Start of the time range, in RFC 3339 or relative such as now-1h. */
          startTime?: string;
          /** End of the time range, in RFC 3339 or relative such as now. */
          endTime?: string;
          [key: string]: unknown;
        };
        /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
        dataset?: string;
        /** Texts to store with the query, by name. */
        metadata?: Record<string, string>;
      };
      output: {
        /** A saved query. */
        savedQuery: {
          /** ID of the saved query. */
          id?: string;
          /**
           * Name of the saved query.
           * @minLength 1
           */
          name?: string;
          /** The query and its options. */
          query?: {
            /**
             * The APL query.
             * @minLength 1
             */
            apl: string;
            /** Start of the time range, in RFC 3339 or relative such as now-1h. */
            startTime?: string;
            /** End of the time range, in RFC 3339 or relative such as now. */
            endTime?: string;
            [key: string]: unknown;
          };
          /** Dataset that the query is saved on. Without it, Axiom takes the dataset in the query that comes first in the alphabet. */
          dataset?: string;
          /** Texts to store with the query, by name. */
          metadata?: Record<string, string>;
          /** Query language, which is apl. */
          kind?: string;
          /** User who saved the query. */
          who?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Change the role of a member of the organization. Nobody can change their own role. To give or take away the role owner, the connection needs the personal access token of an owner. */
    "axiom.update_user_role": {
      input: {
        /**
         * User ID, as list_users returns it.
         * @minLength 1
         */
        user_id: string;
        /**
         * Role of the user: the ID of a custom role, as list_roles returns it, or one of the built-in roles owner, admin, user, read-only, and none. The names of the built-in roles have the prefix axiom- only in groups. The role.id in list_users shows the roles that members have now.
         * @minLength 1
         */
        role: string;
      };
      output: {
        /** A user. */
        user: {
          /** User ID. */
          id?: string;
          /** Full name. */
          name?: string;
          /** Email address. */
          email?: string;
          /** Role of the user in the organization, without the roles that come from groups. */
          role?: {
            /** Role ID. */
            id?: string;
            /** Role name. */
            name?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Replace the APL query and the description of a view. A description that you leave out is cleared. The token must be able to query the old and the new datasets of the view. */
    "axiom.update_view": {
      input: {
        /**
         * Name of the view.
         * @minLength 1
         */
        view_id: string;
        /**
         * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
         * @minLength 1
         */
        aplQuery: string;
        /** View description. */
        description?: string;
      };
      output: {
        /** A view. */
        view: {
          /** Name of the view, which is also its ID. */
          name?: string;
          /**
           * APL query that defines the view. It cannot read another view or use a wildcard for datasets, and all of its datasets must be in the same region.
           * @minLength 1
           */
          aplQuery?: string;
          /** View description. */
          description?: string;
          /** Datasets that the query reads. */
          datasets?: Array<string>;
          /** Region of the datasets. */
          edgeDeployment?: string;
          /** URL of the edge deployment that holds the datasets. */
          edgeDeploymentUrl?: string;
          /** ID of the organization that shares the view with this one. */
          sharedByOrg?: string;
          /** Name of the organization that shares the view with this one. */
          sharedByOrgName?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Replace a virtual field. A description, type, or unit that you leave out is cleared. A new name or dataset does not give the field a new ID, so keep using the old ID. */
    "axiom.update_virtual_field": {
      input: {
        /**
         * ID of the virtual field, as list_virtual_fields returns it. It is the dataset name and the field name, such as web-logs.is_error.
         * @minLength 1
         */
        virtual_field_id: string;
        /**
         * Dataset name.
         * @minLength 1
         */
        dataset: string;
        /**
         * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
         * @minLength 1
         */
        name: string;
        /**
         * APL expression that computes the value, such as status >= 500.
         * @minLength 1
         */
        expression: string;
        /** Field description. */
        description?: string;
        /** Field type, such as string or integer. */
        type?: string;
        /** Unit of the values, such as ms or decbytes. */
        unit?: string;
      };
      output: {
        /** A virtual field. */
        virtualField: {
          /** ID of the virtual field. */
          id?: string;
          /**
           * Dataset name.
           * @minLength 1
           */
          dataset?: string;
          /**
           * Name of the virtual field. The first and the last character must be a letter or a digit. Between them, the characters - and _ are allowed too.
           * @minLength 1
           */
          name?: string;
          /**
           * APL expression that computes the value, such as status >= 500.
           * @minLength 1
           */
          expression?: string;
          /** Field description. */
          description?: string;
          /** Field type, such as string or integer. */
          type?: string;
          /** Unit of the values, such as ms or decbytes. */
          unit?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Remove the fields from the schema of a dataset that no stored event has any more. Events are not deleted. It works once an hour for each dataset and not for metrics datasets. */
    "axiom.vacuum_dataset": {
      input: {
        /**
         * The Axiom dataset ID or unique dataset name.
         * @minLength 1
         */
        dataset_id: string;
      };
      output: {
        /** The job that does the work. It can take hours. */
        job: {
          /** Job ID. */
          jobID?: string;
          [key: string]: unknown;
        };
      };
    };
  }
}
