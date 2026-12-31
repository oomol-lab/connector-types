import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Activate a workflow through the legacy endpoint. For newer instances use publish_workflow. */
    "n8n.activate_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * The specific workflow version ID to activate.
         * @minLength 1
         */
        versionId?: string;
        /**
         * An optional name for the workflow version.
         * @minLength 1
         */
        name?: string;
        /**
         * An optional description for the workflow version.
         * @minLength 1
         */
        description?: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Archive an n8n workflow. */
    "n8n.archive_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Cancel a running Evaluation test run. */
    "n8n.cancel_test_run": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        runId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /** Cancellation status. */
        status: "cancelled";
      };
    };
    /** Permanently delete all rows from an n8n data table while retaining its columns. */
    "n8n.clear_data_table_rows": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
      };
      output: {
        /**
         * The number of deleted rows.
         * @minimum 0
         */
        deletedCount: number;
      };
    };
    /** Create an n8n credential from write-only data and return metadata only. */
    "n8n.create_credential": {
      input: {
        /** New credential in a specified project or the caller's personal project. */
        credential: {
          /**
           * The credential name.
           * @minLength 1
           */
          name: string;
          /**
           * The registered n8n credential type, for example githubApi.
           * @minLength 1
           */
          type: string;
          /**
           * A plain-text description without secret values.
           * @maxLength 512
           */
          description?: string | null;
          /** Whether n8n may resolve this credential dynamically. */
          isResolvable?: boolean;
          /** Write-only credential fields matching get_credential_schema. Never embed these in a workflow. */
          data: Record<string, unknown>;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          projectId?: string;
          /**
           * Optional unused credential ID.
           * @minLength 1
           * @maxLength 16
           * @pattern ^[a-zA-Z0-9_-]+$
           */
          id?: string;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The credential name.
         * @minLength 1
         */
        name: string;
        /**
         * The registered n8n credential type, for example githubApi.
         * @minLength 1
         */
        type: string;
        /**
         * A plain-text description without secret values.
         * @maxLength 512
         */
        description?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether n8n manages this credential. */
        isManaged?: boolean;
        /** Whether the credential is available globally. */
        isGlobal?: boolean;
        /** Whether the credential has resolvable fields. */
        isResolvable?: boolean;
        /** Whether fallback is allowed. */
        resolvableAllowFallback?: boolean;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        resolverId?: string | null;
        /** Credential usage scope. */
        usageScope?: "project" | "instance";
        /** Projects sharing this credential. */
        shared?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Project name. */
          name?: string;
          /** Sharing role. */
          role?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Create an n8n data table with columns. */
    "n8n.create_data_table": {
      input: {
        /**
         * The data table name.
         * @minLength 1
         * @maxLength 128
         */
        name: string;
        /**
         * Columns to create in the table.
         * @minItems 1
         */
        columns: Array<{
          /**
           * The data table column name.
           * @minLength 1
           * @maxLength 63
           * @pattern ^[a-zA-Z][a-zA-Z0-9_]*$
           */
          name: string;
          /** The n8n data table column type. */
          type: "string" | "number" | "boolean" | "date";
        }>;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
      };
      output: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table name.
         * @minLength 1
         */
        name: string;
        /** Columns in the data table. */
        columns: Array<{
          /**
           * The n8n data table column identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The data table column name.
           * @minLength 1
           */
          name: string;
          /** The n8n data table column type. */
          type: "string" | "number" | "boolean" | "date";
          /**
           * The zero-based column position.
           * @minimum 0
           */
          index: number;
          [key: string]: unknown;
        }>;
        /** The project identifier that owns the data table. */
        projectId: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string;
        [key: string]: unknown;
      };
    };
    /** Add a column to an n8n data table. */
    "n8n.create_data_table_column": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /**
         * The data table column name.
         * @minLength 1
         * @maxLength 63
         * @pattern ^[a-zA-Z][a-zA-Z0-9_]*$
         */
        name: string;
        /** The n8n data table column type. */
        type: "string" | "number" | "boolean" | "date";
        /**
         * The zero-based column position.
         * @minimum 0
         */
        index?: number;
      };
      output: {
        /**
         * The n8n data table column identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table column name.
         * @minLength 1
         */
        name: string;
        /** The n8n data table column type. */
        type: "string" | "number" | "boolean" | "date";
        /** The zero-based column position. */
        index: number;
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        [key: string]: unknown;
      };
    };
    /** Create a top-level or nested folder in an n8n project. */
    "n8n.create_folder": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /** The new folder. */
        folder: {
          /**
           * The folder name.
           * @minLength 1
           * @maxLength 128
           */
          name: string;
          /**
           * Parent folder ID.
           * @maxLength 36
           */
          parentFolderId?: string;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The folder name.
         * @minLength 1
         * @maxLength 128
         */
        name?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        parentFolderId?: string | null;
        /**
         * Nested folders.
         * @minimum 0
         */
        totalSubFolders?: number;
        /**
         * Contained workflows.
         * @minimum 0
         */
        totalWorkflows?: number;
        [key: string]: unknown;
      };
    };
    /** Create an n8n team project. */
    "n8n.create_project": {
      input: {
        /** A new team project. */
        project: {
          /**
           * The project name.
           * @minLength 1
           * @maxLength 255
           */
          name: string;
          /**
           * Optional unused project ID.
           * @minLength 1
           * @maxLength 36
           */
          id?: string;
          /**
           * Project description.
           * @maxLength 512
           */
          description?: string | null;
          /** Project icon. */
          icon?: {
            /** Icon type. */
            type: "emoji" | "icon";
            /**
             * Icon value.
             * @minLength 1
             */
            value: string;
            /** Icon color. */
            color?: string;
          } | null;
          /** Custom project telemetry tags. */
          customTelemetryTags?: Array<{
            /**
             * Tag key.
             * @minLength 1
             */
            key: string;
            /** Tag value. */
            value: string;
          }>;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The project name.
         * @minLength 1
         * @maxLength 255
         */
        name: string;
        /** Project type. */
        type?: "personal" | "team";
        /** Project description. */
        description?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        [key: string]: unknown;
      };
    };
    /** Create an n8n tag. */
    "n8n.create_tag": {
      input: {
        /**
         * Tag name, up to 24 characters.
         * @minLength 1
         * @maxLength 24
         * @pattern \S
         */
        name: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The tag name.
         * @minLength 1
         */
        name: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
      };
    };
    /** Start an Evaluation test run for a workflow configured with an Evaluation Trigger. */
    "n8n.create_test_run": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /** An n8n evaluation test-run status. */
        status: "new" | "running" | "completed" | "error" | "cancelled";
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        [key: string]: unknown;
      };
    };
    /** Create an n8n variable for workflow runtime configuration. */
    "n8n.create_variable": {
      input: {
        /**
         * The variable key.
         * @minLength 1
         */
        key: string;
        /** The variable value. */
        value: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
      };
      output: {
        /**
         * The n8n variable identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The variable key.
         * @minLength 1
         */
        key: string;
        /** The variable value. */
        value: string;
        /** The variable type returned by n8n. */
        type?: string;
        /** The project identifier that owns the variable. */
        projectId?: string | null;
        /** The project that owns the variable when returned by n8n. */
        project?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Create a workflow in a project or folder without publishing it. */
    "n8n.create_workflow": {
      input: {
        /** New workflow definition. */
        workflow: {
          /**
           * The workflow name.
           * @minLength 1
           */
          name: string;
          /** Complete node list. Reference credentials by ID and name, not secret values. */
          nodes: Array<{
            /** Unique node name. */
            name?: string;
            /** The registered node type. */
            type?: string;
            /** Node type version. */
            typeVersion?: number;
            /** Canvas coordinates. */
            position?: Array<number>;
            /** Node-specific parameters. */
            parameters?: Record<string, unknown>;
            /** Credential references keyed by type. */
            credentials?: Record<string, unknown>;
            [key: string]: unknown;
          }>;
          /** Connections keyed by source node name. */
          connections: Record<string, unknown>;
          /** Workflow settings. Supply an empty object for defaults. */
          settings: Record<string, unknown>;
          /** The workflow description. */
          description?: string;
          /** Visual groups of nodes. */
          nodeGroups?: Array<{
            /**
             * An n8n resource identifier.
             * @minLength 1
             */
            id: string;
            /** The group name. */
            name: string;
            /** Grouped node IDs. */
            nodeIds: Array<string>;
            /**
             * Group description.
             * @maxLength 155
             */
            description?: string;
          }>;
          /** Stored workflow state. */
          staticData?: Record<string, unknown> | string | null;
          /** Pinned sample data keyed by node name. */
          pinData?: Record<string, unknown> | null;
          /**
           * The parent folder ID. Use null for the project root.
           * @minLength 1
           */
          parentFolderId?: string | null;
          /** Custom values keyed by field key. */
          customFields?: Record<string, unknown>;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          projectId?: string;
        };
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Deactivate a workflow through the legacy endpoint. For newer instances use unpublish_workflow. */
    "n8n.deactivate_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Delete a credential. Workflows using it may stop working. */
    "n8n.delete_credential": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The credential name.
         * @minLength 1
         */
        name: string;
        /**
         * The registered n8n credential type, for example githubApi.
         * @minLength 1
         */
        type: string;
        /**
         * A plain-text description without secret values.
         * @maxLength 512
         */
        description?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether n8n manages this credential. */
        isManaged?: boolean;
        /** Whether the credential is available globally. */
        isGlobal?: boolean;
        /** Whether the credential has resolvable fields. */
        isResolvable?: boolean;
        /** Whether fallback is allowed. */
        resolvableAllowFallback?: boolean;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        resolverId?: string | null;
        /** Credential usage scope. */
        usageScope?: "project" | "instance";
        /** Projects sharing this credential. */
        shared?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Project name. */
          name?: string;
          /** Sharing role. */
          role?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Delete an n8n data table. */
    "n8n.delete_data_table": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
      };
      output: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        id: string;
      };
    };
    /** Delete a column from an n8n data table. */
    "n8n.delete_data_table_column": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /**
         * The n8n data table column identifier.
         * @minLength 1
         */
        columnId: string;
      };
      output: {
        /**
         * The n8n data table column identifier.
         * @minLength 1
         */
        id: string;
      };
    };
    /** Delete rows matching a filter from an n8n data table, with optional preview and return data. */
    "n8n.delete_data_table_rows": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /** Structured n8n data table filter conditions. */
        filter: {
          /** Whether all filters or any filter must match. */
          type?: "and" | "or";
          /**
           * Filter conditions.
           * @minItems 1
           */
          filters: Array<{
            /**
             * The column name to filter.
             * @minLength 1
             */
            columnName: string;
            /** The filter comparison condition. */
            condition: "eq" | "neq" | "like" | "ilike" | "gt" | "gte" | "lt" | "lte";
            /** The value to compare against. */
            value: unknown;
          }>;
        };
        /** Whether to return the deleted rows. */
        returnData?: boolean;
        /** Preview matching rows without deleting them. */
        dryRun?: boolean;
      };
      output: boolean | Array<{
        /** The row identifier generated by n8n. */
        id: number;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        [key: string]: unknown;
      }> | Array<{
        /** The row identifier generated by n8n. */
        id: number | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string | null;
        /** State of the previewed row. */
        dryRunState: "before" | "after";
        [key: string]: unknown;
      }>;
    };
    /** Delete one n8n execution record. */
    "n8n.delete_execution": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
      };
      output: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        id: number | string;
        /** Detailed execution data included when requested. */
        data?: Record<string, unknown>;
        /** Whether the execution has finished. */
        finished?: boolean;
        /** An n8n execution mode. */
        mode?: "cli" | "error" | "integrated" | "internal" | "manual" | "retry" | "trigger" | "webhook" | "evaluation" | "chat" | "agent";
        /** Original execution ID for a retry. */
        retryOf?: number | string | null;
        /** ID of the successful retry. */
        retrySuccessId?: number | string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAt?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        stoppedAt?: string | null;
        /** The workflow ID associated with the execution. */
        workflowId?: number | string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        waitTill?: string | null;
        /** Custom execution data returned by n8n. */
        customData?: Record<string, unknown>;
        /** An n8n execution status. */
        status?: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
        [key: string]: unknown;
      };
    };
    /** Delete a folder. Without transferToFolderId n8n archives its workflows at the project root and deletes child folders. */
    "n8n.delete_folder": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        folderId: string;
        /**
         * Move contents to this folder before deletion.
         * @minLength 1
         * @maxLength 36
         */
        transferToFolderId?: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
      };
    };
    /** Delete an n8n project and its contents. */
    "n8n.delete_project": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
      };
    };
    /** Delete an n8n tag. */
    "n8n.delete_tag": {
      input: {
        /**
         * The n8n tag identifier.
         * @minLength 1
         */
        tagId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The tag name.
         * @minLength 1
         */
        name: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
      };
    };
    /** Delete an n8n variable. */
    "n8n.delete_variable": {
      input: {
        /**
         * The n8n variable identifier.
         * @minLength 1
         */
        variableId: string;
      };
      output: {
        /**
         * The n8n variable identifier.
         * @minLength 1
         */
        id: string;
      };
    };
    /** Permanently delete an n8n workflow. Check dependencies and archive it first if required by the instance. */
    "n8n.delete_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Discover API operations and optional request schemas visible to the current API key. */
    "n8n.discover_capabilities": {
      input: {
        /** Include additional capability data. */
        include?: "schemas";
        /**
         * Filter to one n8n API resource.
         * @minLength 1
         */
        resource?: string;
        /**
         * Filter to one n8n API operation.
         * @minLength 1
         */
        operation?: string;
      };
      output: {
        /** Capability map. */
        data: {
          /** Scopes granted by n8n. */
          scopes: Array<string>;
          /** Resources keyed by name. */
          resources: Record<string, {
              /** Allowed operations. */
              operations: Array<string>;
              /** Available API endpoints. */
              endpoints: Array<{
                /** HTTP method. */
                method: string;
                /** Endpoint path. */
                path: string;
                /** API operation ID. */
                operationId: string;
                /** Request schema if requested and available. */
                requestSchema?: Record<string, unknown>;
                [key: string]: unknown;
              }>;
              [key: string]: unknown;
            }>;
          /** Available filters. */
          filters?: Record<string, unknown>;
          /** URL of the API specification. */
          specUrl?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Generate a read-only security audit report for selected n8n categories. */
    "n8n.generate_audit": {
      input: {
        /**
         * Audit categories to run.
         * @minItems 1
         */
        categories?: Array<"credentials" | "database" | "nodes" | "filesystem" | "instance">;
        /**
         * Days after which an inactive workflow is considered abandoned.
         * @minimum 1
         */
        daysAbandonedWorkflow?: number;
      };
      output: Record<string, {
          /** Audit category. */
          risk: string;
          /** Findings and recommendations. */
          sections: Array<{
            /** Finding title. */
            title: string;
            /** Details. */
            description: string;
            /** Recommended action. */
            recommendation: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }> | Array<unknown>;
    };
    /** Get credential metadata by ID without stored values. */
    "n8n.get_credential": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The credential name.
         * @minLength 1
         */
        name: string;
        /**
         * The registered n8n credential type, for example githubApi.
         * @minLength 1
         */
        type: string;
        /**
         * A plain-text description without secret values.
         * @maxLength 512
         */
        description?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether n8n manages this credential. */
        isManaged?: boolean;
        /** Whether the credential is available globally. */
        isGlobal?: boolean;
        /** Whether the credential has resolvable fields. */
        isResolvable?: boolean;
        /** Whether fallback is allowed. */
        resolvableAllowFallback?: boolean;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        resolverId?: string | null;
        /** Credential usage scope. */
        usageScope?: "project" | "instance";
        /** Projects sharing this credential. */
        shared?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Project name. */
          name?: string;
          /** Sharing role. */
          role?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** List workflows and agents that use a credential before changing or deleting it. */
    "n8n.get_credential_dependencies": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Dependencies visible to the caller. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Relation to this resource. */
          type: "agent" | "credential" | "dataTable" | "errorWorkflow" | "errorWorkflowParent" | "parentWorkflow" | "subWorkflow";
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          projectId?: string;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
        /**
         * Linked resources hidden from the caller.
         * @minimum 0
         */
        inaccessibleCount: number;
      };
    };
    /** Get the JSON Schema for the fields of an n8n credential type. */
    "n8n.get_credential_schema": {
      input: {
        /**
         * The registered n8n credential type, for example githubApi.
         * @minLength 1
         */
        credentialTypeName: string;
      };
      output: {
        /** The credential schema type. */
        type: "object";
        /** Field definitions by name. */
        properties: Record<string, unknown>;
        /** Required fields. */
        required: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Retrieve one n8n data table by ID. Older IDs rejected by the detail route need dataTable:list for a filtered lookup. */
    "n8n.get_data_table": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
      };
      output: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table name.
         * @minLength 1
         */
        name: string;
        /** Columns in the data table. */
        columns: Array<{
          /**
           * The n8n data table column identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The data table column name.
           * @minLength 1
           */
          name: string;
          /** The n8n data table column type. */
          type: "string" | "number" | "boolean" | "date";
          /**
           * The zero-based column position.
           * @minimum 0
           */
          index: number;
          [key: string]: unknown;
        }>;
        /** The project identifier that owns the data table. */
        projectId: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string;
        [key: string]: unknown;
      };
    };
    /** List workflows using an n8n data table. */
    "n8n.get_data_table_dependencies": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Dependencies visible to the caller. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Relation to this resource. */
          type: "agent" | "credential" | "dataTable" | "errorWorkflow" | "errorWorkflowParent" | "parentWorkflow" | "subWorkflow";
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          projectId?: string;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
        /**
         * Linked resources hidden from the caller.
         * @minimum 0
         */
        inaccessibleCount: number;
      };
    };
    /** Retrieve one n8n execution by ID. */
    "n8n.get_execution": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
        /** Whether to include detailed execution data. */
        includeData?: boolean;
        /** Whether to redact execution data in the response. */
        redactExecutionData?: boolean;
        /** Whether to return execution data beyond the configured size limit. */
        ignoreDataSizeLimit?: boolean;
      };
      output: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        id: number | string;
        /** Detailed execution data included when requested. */
        data?: Record<string, unknown>;
        /** Whether the execution has finished. */
        finished?: boolean;
        /** An n8n execution mode. */
        mode?: "cli" | "error" | "integrated" | "internal" | "manual" | "retry" | "trigger" | "webhook" | "evaluation" | "chat" | "agent";
        /** Original execution ID for a retry. */
        retryOf?: number | string | null;
        /** ID of the successful retry. */
        retrySuccessId?: number | string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAt?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        stoppedAt?: string | null;
        /** The workflow ID associated with the execution. */
        workflowId?: number | string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        waitTill?: string | null;
        /** Custom execution data returned by n8n. */
        customData?: Record<string, unknown>;
        /** An n8n execution status. */
        status?: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
        [key: string]: unknown;
      };
    };
    /** Get annotation tags attached to an n8n execution. */
    "n8n.get_execution_tags": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
      };
      output: {
        /** Tags attached to the resource after the operation. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Read folder details and counts of contained workflows and subfolders. */
    "n8n.get_folder": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        folderId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The folder name.
         * @minLength 1
         * @maxLength 128
         */
        name?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        parentFolderId?: string | null;
        /**
         * Nested folders.
         * @minimum 0
         */
        totalSubFolders?: number;
        /**
         * Contained workflows.
         * @minimum 0
         */
        totalWorkflows?: number;
        [key: string]: unknown;
      };
    };
    /** Retrieve n8n insights summary metrics for a time range and project. */
    "n8n.get_insights_summary": {
      input: {
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startDate?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        endDate?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
      };
      output: {
        /** An n8n insight metric value. */
        total: {
          /** The metric value. */
          value: number;
          /** The metric deviation compared to the previous period. */
          deviation: number | null;
          /** The metric unit returned by n8n. */
          unit: string;
        };
        /** An n8n insight metric value. */
        failed: {
          /** The metric value. */
          value: number;
          /** The metric deviation compared to the previous period. */
          deviation: number | null;
          /** The metric unit returned by n8n. */
          unit: string;
        };
        /** An n8n insight metric value. */
        failureRate: {
          /** The metric value. */
          value: number;
          /** The metric deviation compared to the previous period. */
          deviation: number | null;
          /** The metric unit returned by n8n. */
          unit: string;
        };
        /** An n8n insight metric value. */
        timeSaved: {
          /** The metric value. */
          value: number;
          /** The metric deviation compared to the previous period. */
          deviation: number | null;
          /** The metric unit returned by n8n. */
          unit: string;
        };
        /** An n8n insight metric value. */
        averageRunTime: {
          /** The metric value. */
          value: number;
          /** The metric deviation compared to the previous period. */
          deviation: number | null;
          /** The metric unit returned by n8n. */
          unit: string;
        };
        [key: string]: unknown;
      };
    };
    /** Get an n8n tag by ID. */
    "n8n.get_tag": {
      input: {
        /**
         * The n8n tag identifier.
         * @minLength 1
         */
        tagId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The tag name.
         * @minLength 1
         */
        name: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
      };
    };
    /** Retrieve one Evaluation test run and its aggregated result. */
    "n8n.get_test_run": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        runId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /** An n8n evaluation test-run status. */
        status: "new" | "running" | "completed" | "error" | "cancelled";
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        runAt: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        completedAt: string | null;
        /** Aggregated evaluation metrics. */
        metrics: Record<string, unknown> | null;
        /** Evaluation error code. */
        errorCode: string | null;
        /** Evaluation error details. */
        errorDetails: Record<string, unknown> | null;
        /** Overall evaluation result. */
        finalResult: "success" | "error" | "warning" | null;
        /**
         * Number of test cases in the run.
         * @minimum 0
         */
        testCaseCount: number;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string;
        [key: string]: unknown;
      };
    };
    /** Look up an n8n user by ID or email, optionally including their role. */
    "n8n.get_user": {
      input: {
        /**
         * User ID or email address.
         * @minLength 1
         */
        userId: string;
        /** Whether to include the user's role. */
        includeRole?: boolean;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /** Email address. */
        email: string | null;
        /** First name. */
        firstName: string | null;
        /** Last name. */
        lastName: string | null;
        /** User or project role. */
        role?: string | null;
        [key: string]: unknown;
      };
    };
    /** Retrieve one n8n workflow by ID. */
    "n8n.get_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /** Avoid retrieving pinned data. */
        excludePinnedData?: boolean;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** List linked credentials, tables, workflows and agents for a workflow. */
    "n8n.get_workflow_dependencies": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Dependencies visible to the caller. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Relation to this resource. */
          type: "agent" | "credential" | "dataTable" | "errorWorkflow" | "errorWorkflowParent" | "parentWorkflow" | "subWorkflow";
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          projectId?: string;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
        /**
         * Linked resources hidden from the caller.
         * @minimum 0
         */
        inaccessibleCount: number;
      };
    };
    /** List saved versions of an n8n workflow with cursor pagination. */
    "n8n.get_workflow_history": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * The n8n workflow identifier.
           * @minLength 1
           */
          workflowId: string;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          versionId: string;
          /** Version authors. */
          authors: string;
          /** Version name. */
          name: string | null;
          /** Version description. */
          description: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt: string;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** Inspect trigger activation for the latest publication. Requires an instance with asynchronous publishing. */
    "n8n.get_workflow_publication_status": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /** Publication state. */
        status: "in_progress" | "published" | "partial" | "failed" | "not_published";
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        versionId: string | null;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        liveVersionId: string | null;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        pendingVersionId: string | null;
        /** Publication error, if any. */
        errorMessage: string | null;
        /** Activation results by trigger. */
        triggers: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          nodeId: string;
          /** Trigger status. */
          status: "activated" | "failed";
          /** Trigger error, if any. */
          errorMessage: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get tags attached to an n8n workflow. */
    "n8n.get_workflow_tags": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /** Tags attached to the resource after the operation. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Read a historical workflow version including its nodes and connections. */
    "n8n.get_workflow_version": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        workflowVersionId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        versionId: string;
        /** Version authors. */
        authors: string;
        /** Version name. */
        name: string | null;
        /** Version description. */
        description: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string;
        /** Complete node list. Reference credentials by ID and name, not secret values. */
        nodes: Array<{
          /** Unique node name. */
          name?: string;
          /** The registered node type. */
          type?: string;
          /** Node type version. */
          typeVersion?: number;
          /** Canvas coordinates. */
          position?: Array<number>;
          /** Node-specific parameters. */
          parameters?: Record<string, unknown>;
          /** Credential references keyed by type. */
          credentials?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Connections keyed by source node name. */
        connections: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Insert rows into an n8n data table. */
    "n8n.insert_data_table_rows": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /**
         * Rows to insert.
         * @minItems 1
         */
        data: Array<Record<string, string | number | boolean | null>>;
        /** How much data n8n should return after insertion. */
        returnType?: "count" | "id" | "all";
      };
      output: {
        /** Whether the insert succeeded. */
        success: true;
        /**
         * The number of inserted rows.
         * @minimum 0
         */
        insertedRows: number;
      } | {
        /**
         * The number of inserted rows.
         * @minimum 0
         */
        count: number;
      } | Array<{
        /** The row identifier generated by n8n. */
        id: number;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        [key: string]: unknown;
      } | number>;
    };
    /** List installed community node packages, their nodes and available updates. */
    "n8n.list_community_packages": {
      input: Record<string, never>;
      output: Array<{
        /** npm package name. */
        packageName: string;
        /** Installed version. */
        installedVersion: string;
        /** Installed nodes. */
        installedNodes: Array<Record<string, unknown>>;
        /** Available version. */
        updateAvailable?: string;
        /** Whether loading failed. */
        failedLoading?: boolean;
        [key: string]: unknown;
      }>;
    };
    /** List credential metadata and project shares without secret values. */
    "n8n.list_credentials": {
      input: {
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The credential name.
           * @minLength 1
           */
          name: string;
          /**
           * The registered n8n credential type, for example githubApi.
           * @minLength 1
           */
          type: string;
          /**
           * A plain-text description without secret values.
           * @maxLength 512
           */
          description?: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
          /** Whether n8n manages this credential. */
          isManaged?: boolean;
          /** Whether the credential is available globally. */
          isGlobal?: boolean;
          /** Whether the credential has resolvable fields. */
          isResolvable?: boolean;
          /** Whether fallback is allowed. */
          resolvableAllowFallback?: boolean;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          resolverId?: string | null;
          /** Credential usage scope. */
          usageScope?: "project" | "instance";
          /** Projects sharing this credential. */
          shared?: Array<{
            /**
             * An n8n resource identifier.
             * @minLength 1
             */
            id: string;
            /** Project name. */
            name?: string;
            /** Sharing role. */
            role?: string;
            /**
             * An ISO 8601 timestamp returned by n8n.
             * @format date-time
             */
            createdAt?: string;
            /**
             * An ISO 8601 timestamp returned by n8n.
             * @format date-time
             */
            updatedAt?: string;
          }>;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List columns in an n8n data table. Older IDs rejected by the columns route need dataTable:list for a filtered lookup. */
    "n8n.list_data_table_columns": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
      };
      output: Array<{
        /**
         * The n8n data table column identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table column name.
         * @minLength 1
         */
        name: string;
        /** The n8n data table column type. */
        type: "string" | "number" | "boolean" | "date";
        /** The zero-based column position. */
        index: number;
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        [key: string]: unknown;
      }>;
    };
    /** List rows in an n8n data table with filters, search, and sorting. */
    "n8n.list_data_table_rows": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /** Structured n8n data table filter conditions. */
        filter?: {
          /** Whether all filters or any filter must match. */
          type?: "and" | "or";
          /**
           * Filter conditions.
           * @minItems 1
           */
          filters: Array<{
            /**
             * The column name to filter.
             * @minLength 1
             */
            columnName: string;
            /** The filter comparison condition. */
            condition: "eq" | "neq" | "like" | "ilike" | "gt" | "gte" | "lt" | "lte";
            /** The value to compare against. */
            value: unknown;
          }>;
        };
        /**
         * Sort format such as columnName:asc or columnName:desc.
         * @minLength 1
         */
        sortBy?: string;
        /**
         * Search text across string columns.
         * @minLength 1
         */
        search?: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Rows returned for the requested page. */
        data?: Array<{
          /** The row identifier generated by n8n. */
          id: number;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** List n8n data tables with optional filters and cursor pagination. */
    "n8n.list_data_tables": {
      input: {
        /** Filter conditions accepted by n8n. */
        filter?: Record<string, unknown>;
        /**
         * Sort format such as field:asc or field:desc.
         * @minLength 1
         */
        sortBy?: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Data tables returned for the requested page. */
        data?: Array<{
          /**
           * The n8n data table identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The data table name.
           * @minLength 1
           */
          name: string;
          /** Columns in the data table. */
          columns: Array<{
            /**
             * The n8n data table column identifier.
             * @minLength 1
             */
            id: string;
            /**
             * The data table column name.
             * @minLength 1
             */
            name: string;
            /** The n8n data table column type. */
            type: "string" | "number" | "boolean" | "date";
            /**
             * The zero-based column position.
             * @minimum 0
             */
            index: number;
            [key: string]: unknown;
          }>;
          /** The project identifier that owns the data table. */
          projectId: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt: string;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** List n8n executions with optional status, workflow, project, time and data-size filters. */
    "n8n.list_executions": {
      input: {
        /** Whether to include detailed execution data. */
        includeData?: boolean;
        /** Whether to redact execution data in the response. */
        redactExecutionData?: boolean;
        /** An n8n execution status. */
        status?: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        workflowId?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAfter?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedBefore?: string;
        /** Whether to return execution data beyond the configured size limit. */
        ignoreDataSizeLimit?: boolean;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Executions returned for the requested page. */
        data?: Array<{
          /** The execution ID, as returned by n8n or as a positive integer. */
          id: number | string;
          /** Detailed execution data included when requested. */
          data?: Record<string, unknown>;
          /** Whether the execution has finished. */
          finished?: boolean;
          /** An n8n execution mode. */
          mode?: "cli" | "error" | "integrated" | "internal" | "manual" | "retry" | "trigger" | "webhook" | "evaluation" | "chat" | "agent";
          /** Original execution ID for a retry. */
          retryOf?: number | string | null;
          /** ID of the successful retry. */
          retrySuccessId?: number | string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          startedAt?: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          stoppedAt?: string | null;
          /** The workflow ID associated with the execution. */
          workflowId?: number | string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          waitTill?: string | null;
          /** Custom execution data returned by n8n. */
          customData?: Record<string, unknown>;
          /** An n8n execution status. */
          status?: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
          [key: string]: unknown;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** List folders in a project using filters, field selection, sorting and offset pagination. */
    "n8n.list_folders": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /** Match folders by parent, name or tags. */
        filter?: {
          /** Parent folder ID. */
          parentFolderId?: string;
          /** Folder name. */
          name?: string;
          /** Folder tags. */
          tags?: Array<string>;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          excludeFolderIdAndDescendants?: string;
        };
        /**
         * Folder fields to include.
         * @minItems 1
         */
        select?: Array<"id" | "name" | "createdAt" | "updatedAt" | "project" | "tags" | "parentFolder" | "workflowCount" | "agentCount" | "resourceType" | "subFolderCount" | "path">;
        /** Folder sort expression. */
        sortBy?: "name:asc" | "name:desc" | "createdAt:asc" | "createdAt:desc" | "updatedAt:asc" | "updatedAt:desc";
        /**
         * Number of folders to skip.
         * @minimum 0
         */
        skip?: number;
        /**
         * Number of folders to return.
         * @exclusiveMinimum 0
         */
        take?: number;
      };
      output: {
        /**
         * Total matching folders.
         * @minimum 0
         */
        count: number;
        /** Matching folders. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The folder name.
           * @minLength 1
           * @maxLength 128
           */
          name?: string;
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          parentFolderId?: string | null;
          /**
           * Nested folders.
           * @minimum 0
           */
          totalSubFolders?: number;
          /**
           * Contained workflows.
           * @minimum 0
           */
          totalWorkflows?: number;
          [key: string]: unknown;
        }>;
      };
    };
    /** List project members and their roles with cursor pagination. */
    "n8n.list_project_users": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Email address. */
          email: string | null;
          /** First name. */
          firstName: string | null;
          /** Last name. */
          lastName: string | null;
          /** User or project role. */
          role?: string | null;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List n8n projects with cursor pagination. */
    "n8n.list_projects": {
      input: {
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The project name.
           * @minLength 1
           * @maxLength 255
           */
          name: string;
          /** Project type. */
          type?: "personal" | "team";
          /** Project description. */
          description?: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List n8n tags with cursor pagination. */
    "n8n.list_tags": {
      input: {
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Tags returned for the requested page. */
        data?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** List per-case results for an Evaluation test run. */
    "n8n.list_test_cases": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        runId: string;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** An n8n evaluation test-case status. */
          status: "new" | "running" | "evaluation_running" | "success" | "error" | "warning" | "cancelled";
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          runAt: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          completedAt: string | null;
          /** Test-case metrics. */
          metrics: Record<string, unknown> | null;
          /** Test-case error code. */
          errorCode: string | null;
          /** Test-case error details. */
          errorDetails: Record<string, unknown> | null;
          /** Test-case input data. */
          inputs: Record<string, unknown> | null;
          /** Test-case output data. */
          outputs: Record<string, unknown> | null;
          /** The execution ID, as returned by n8n or as a positive integer. */
          executionId: number | string | null;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List Evaluation test runs for a workflow. */
    "n8n.list_test_runs": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /** An n8n evaluation test-run status. */
        status?: "new" | "running" | "completed" | "error" | "cancelled";
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** An n8n evaluation test-run status. */
          status: "new" | "running" | "completed" | "error" | "cancelled";
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          runAt: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          completedAt: string | null;
          /** Aggregated evaluation metrics. */
          metrics: Record<string, unknown> | null;
          /** Evaluation error code. */
          errorCode: string | null;
          /** Evaluation error details. */
          errorDetails: Record<string, unknown> | null;
          /** Overall evaluation result. */
          finalResult: "success" | "error" | "warning" | null;
          /**
           * Number of test cases in the run.
           * @minimum 0
           */
          testCaseCount: number;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt: string;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List n8n users with optional project filter and role information. */
    "n8n.list_users": {
      input: {
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
        /** Whether to include the user's role. */
        includeRole?: boolean;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Email address. */
          email: string | null;
          /** First name. */
          firstName: string | null;
          /** Last name. */
          lastName: string | null;
          /** User or project role. */
          role?: string | null;
          [key: string]: unknown;
        }>;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        nextCursor: string | null;
      };
    };
    /** List n8n variables with optional filters and cursor pagination. */
    "n8n.list_variables": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
        /** Filter variables by state. */
        state?: "empty";
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Variables returned for the requested page. */
        data?: Array<{
          /**
           * The n8n variable identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The variable key.
           * @minLength 1
           */
          key: string;
          /** The variable value. */
          value: string;
          /** The variable type returned by n8n. */
          type?: string;
          /** The project identifier that owns the variable. */
          projectId?: string | null;
          /** The project that owns the variable when returned by n8n. */
          project?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** List n8n workflows with optional filters, offset pagination and cursor pagination. */
    "n8n.list_workflows": {
      input: {
        /**
         * The number of workflows to skip before collecting results.
         * @minimum 0
         */
        offset?: number;
        /** Filter workflows by active state. */
        active?: boolean;
        /** Filter by archive state. */
        isArchived?: boolean;
        /** Include the parent folder reference. */
        includeParentFolder?: boolean;
        /** Workflow sort field. */
        sortBy?: "id" | "name" | "createdAt" | "updatedAt" | "active" | "isArchived" | "triggerCount" | "activeVersionId" | "versionId" | "versionCounter" | "description" | "sourceWorkflowId";
        /** Workflow sort direction. */
        sortOrder?: "asc" | "desc";
        /** Custom fields to match by key. */
        customFields?: Record<string, unknown>;
        /**
         * Filter workflows by a comma-separated set of tag names.
         * @minItems 1
         */
        tags?: Array<string>;
        /**
         * Filter workflows by name.
         * @minLength 1
         */
        name?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId?: string;
        /** Avoid retrieving pinned data. */
        excludePinnedData?: boolean;
        /**
         * The maximum number of items to return.
         * @minimum 1
         * @maximum 250
         */
        limit?: number;
        /**
         * The cursor returned by a previous n8n list response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Workflows returned for the requested page. */
        data?: Array<{
          /**
           * The n8n workflow identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The workflow name.
           * @minLength 1
           */
          name: string;
          /** Whether the workflow is active. */
          active?: boolean;
          /**
           * ID of the published version.
           * @minLength 1
           */
          activeVersionId?: string | null;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
          /** Whether the workflow is archived. */
          isArchived?: boolean;
          /**
           * The current workflow version identifier.
           * @minLength 1
           */
          versionId?: string;
          /** The number of active trigger nodes in the workflow. */
          triggerCount?: number;
          /** Workflow nodes returned by n8n. */
          nodes: Array<Record<string, unknown>>;
          /** Workflow connections keyed by node name. */
          connections: Record<string, unknown>;
          /** Workflow settings returned by n8n. */
          settings: Record<string, unknown> | null;
          /** Tags attached to the workflow. */
          tags?: Array<{
            /**
             * An n8n resource identifier.
             * @minLength 1
             */
            id?: string;
            /**
             * The tag name.
             * @minLength 1
             */
            name: string;
            /**
             * An ISO 8601 timestamp returned by n8n.
             * @format date-time
             */
            createdAt?: string;
            /**
             * An ISO 8601 timestamp returned by n8n.
             * @format date-time
             */
            updatedAt?: string;
          }>;
          [key: string]: unknown;
        }>;
        /** The cursor for the next page when present. */
        nextCursor?: string | null;
      };
    };
    /** Publish a workflow or a specific saved version. Check publication status for asynchronous trigger activation. */
    "n8n.publish_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * The specific workflow version ID to activate.
         * @minLength 1
         */
        versionId?: string;
        /**
         * An optional name for the workflow version.
         * @minLength 1
         */
        name?: string;
        /**
         * An optional description for the workflow version.
         * @minLength 1
         */
        description?: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Retry one n8n execution. */
    "n8n.retry_execution": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
        /** Whether to retry with the currently saved workflow instead of the workflow saved at execution time. */
        loadWorkflow?: boolean;
      };
      output: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        id: number | string;
        /** Detailed execution data included when requested. */
        data?: Record<string, unknown>;
        /** Whether the execution has finished. */
        finished?: boolean;
        /** An n8n execution mode. */
        mode?: "cli" | "error" | "integrated" | "internal" | "manual" | "retry" | "trigger" | "webhook" | "evaluation" | "chat" | "agent";
        /** Original execution ID for a retry. */
        retryOf?: number | string | null;
        /** ID of the successful retry. */
        retrySuccessId?: number | string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAt?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        stoppedAt?: string | null;
        /** The workflow ID associated with the execution. */
        workflowId?: number | string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        waitTill?: string | null;
        /** Custom execution data returned by n8n. */
        customData?: Record<string, unknown>;
        /** An n8n execution status. */
        status?: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
        [key: string]: unknown;
      };
    };
    /** Stop one running n8n execution. */
    "n8n.stop_execution": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
      };
      output: {
        /** An n8n execution mode. */
        mode: "cli" | "error" | "integrated" | "internal" | "manual" | "retry" | "trigger" | "webhook" | "evaluation" | "chat" | "agent";
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        stoppedAt?: string;
        /** Whether the execution ran to completion. */
        finished: boolean;
        /** An n8n execution status. */
        status: "canceled" | "crashed" | "error" | "new" | "queued" | "running" | "success" | "unknown" | "waiting";
        [key: string]: unknown;
      };
    };
    /** Stop multiple n8n executions using status and time filters. */
    "n8n.stop_executions": {
      input: {
        /**
         * Execution statuses to stop.
         * @minItems 1
         */
        status: Array<"queued" | "running" | "waiting">;
        /**
         * Limit stopping to one workflow. Omit this field or use `all` to stop matches across all accessible workflows.
         * @minLength 1
         * @pattern \S
         */
        workflowId?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedAfter?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        startedBefore?: string;
      };
      output: {
        /**
         * The number of executions stopped.
         * @minimum 0
         */
        stopped: number;
      };
    };
    /** Ask n8n to contact the external service using a stored credential. Returns only the test status. */
    "n8n.test_credential": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
      };
      output: {
        /** Connection status. */
        status: "OK" | "Error";
      };
    };
    /** Transfer a credential to another n8n project. */
    "n8n.transfer_credential": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        destinationProjectId: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        destinationProjectId: string;
      };
    };
    /** Transfer a workflow to another n8n project. */
    "n8n.transfer_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        destinationProjectId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        destinationProjectId: string;
      };
    };
    /** Unarchive an n8n workflow. */
    "n8n.unarchive_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Unpublish a workflow and stop its triggers. */
    "n8n.unpublish_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Patch credential metadata or rotate its data. Set credential.isPartialData to merge data instead of replacing it. */
    "n8n.update_credential": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        credentialId: string;
        /** Only include fields to change. Supplying data replaces stored values unless isPartialData is true. */
        credential: {
          /**
           * The credential name.
           * @minLength 1
           */
          name?: string;
          /**
           * The registered n8n credential type, for example githubApi.
           * @minLength 1
           */
          type?: string;
          /**
           * A plain-text description without secret values.
           * @maxLength 512
           */
          description?: string | null;
          /** Whether n8n may resolve this credential dynamically. */
          isResolvable?: boolean;
          /** Write-only credential fields matching get_credential_schema. Never embed these in a workflow. */
          data?: Record<string, unknown>;
          /** Whether the credential is available globally. */
          isGlobal?: boolean;
          /** Merge the supplied fields into the stored data instead of replacing it. */
          isPartialData?: boolean;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The credential name.
         * @minLength 1
         */
        name: string;
        /**
         * The registered n8n credential type, for example githubApi.
         * @minLength 1
         */
        type: string;
        /**
         * A plain-text description without secret values.
         * @maxLength 512
         */
        description?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether n8n manages this credential. */
        isManaged?: boolean;
        /** Whether the credential is available globally. */
        isGlobal?: boolean;
        /** Whether the credential has resolvable fields. */
        isResolvable?: boolean;
        /** Whether fallback is allowed. */
        resolvableAllowFallback?: boolean;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        resolverId?: string | null;
        /** Credential usage scope. */
        usageScope?: "project" | "instance";
        /** Projects sharing this credential. */
        shared?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id: string;
          /** Project name. */
          name?: string;
          /** Sharing role. */
          role?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Rename an n8n data table. */
    "n8n.update_data_table": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /**
         * The new data table name.
         * @minLength 1
         * @maxLength 128
         */
        name: string;
      };
      output: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table name.
         * @minLength 1
         */
        name: string;
        /** Columns in the data table. */
        columns: Array<{
          /**
           * The n8n data table column identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The data table column name.
           * @minLength 1
           */
          name: string;
          /** The n8n data table column type. */
          type: "string" | "number" | "boolean" | "date";
          /**
           * The zero-based column position.
           * @minimum 0
           */
          index: number;
          [key: string]: unknown;
        }>;
        /** The project identifier that owns the data table. */
        projectId: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string;
        [key: string]: unknown;
      };
    };
    /** Rename or reorder an n8n data table column. */
    "n8n.update_data_table_column": {
      input: Record<string, unknown>;
      output: {
        /**
         * The n8n data table column identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The data table column name.
         * @minLength 1
         */
        name: string;
        /** The n8n data table column type. */
        type: "string" | "number" | "boolean" | "date";
        /** The zero-based column position. */
        index: number;
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        [key: string]: unknown;
      };
    };
    /** Update rows in an n8n data table by filter. */
    "n8n.update_data_table_rows": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /** Structured n8n data table filter conditions. */
        filter: {
          /** Whether all filters or any filter must match. */
          type?: "and" | "or";
          /**
           * Filter conditions.
           * @minItems 1
           */
          filters: Array<{
            /**
             * The column name to filter.
             * @minLength 1
             */
            columnName: string;
            /** The filter comparison condition. */
            condition: "eq" | "neq" | "like" | "ilike" | "gt" | "gte" | "lt" | "lte";
            /** The value to compare against. */
            value: unknown;
          }>;
        };
        /** A data table row keyed by column name. */
        data: Record<string, string | number | boolean | null>;
        /** Whether n8n should return updated rows. */
        returnData?: boolean;
        /** Preview matching updates without persisting changes. */
        dryRun?: boolean;
      };
      output: boolean | Array<{
        /** The row identifier generated by n8n. */
        id: number;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        [key: string]: unknown;
      }> | Array<{
        /** The row identifier generated by n8n. */
        id: number | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string | null;
        /** State of the previewed row. */
        dryRunState: "before" | "after";
        [key: string]: unknown;
      }>;
    };
    /** Replace annotation tags attached to an n8n execution. */
    "n8n.update_execution_tags": {
      input: {
        /** The execution ID, as returned by n8n or as a positive integer. */
        executionId: number | string;
        /** Tag IDs to attach to the execution. */
        tagIds: Array<string>;
      };
      output: {
        /** Tags attached to the resource after the operation. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Rename a folder or move it to another parent within its project. */
    "n8n.update_folder": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        folderId: string;
        /** Rename or move the folder. */
        folder: {
          /**
           * The folder name.
           * @minLength 1
           * @maxLength 128
           */
          name?: string;
          /**
           * Parent folder ID.
           * @maxLength 36
           */
          parentFolderId?: string;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The folder name.
         * @minLength 1
         * @maxLength 128
         */
        name?: string;
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        parentFolderId?: string | null;
        /**
         * Nested folders.
         * @minimum 0
         */
        totalSubFolders?: number;
        /**
         * Contained workflows.
         * @minimum 0
         */
        totalWorkflows?: number;
        [key: string]: unknown;
      };
    };
    /** Rename an n8n project. */
    "n8n.update_project": {
      input: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        projectId: string;
        /** The new project name. */
        project: {
          /**
           * The project name.
           * @minLength 1
           * @maxLength 255
           */
          name: string;
        };
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The project name.
         * @minLength 1
         * @maxLength 255
         */
        name: string;
      };
    };
    /** Update an n8n tag. */
    "n8n.update_tag": {
      input: {
        /**
         * The n8n tag identifier.
         * @minLength 1
         */
        tagId: string;
        /**
         * Tag name, up to 24 characters.
         * @minLength 1
         * @maxLength 24
         * @pattern \S
         */
        name: string;
      };
      output: {
        /**
         * An n8n resource identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The tag name.
         * @minLength 1
         */
        name: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
      };
    };
    /** Update an n8n variable value. */
    "n8n.update_variable": {
      input: {
        /**
         * The n8n variable identifier.
         * @minLength 1
         */
        variableId: string;
        /**
         * The variable key.
         * @minLength 1
         */
        key: string;
        /** The variable value. */
        value: string;
      };
      output: {
        /**
         * The n8n variable identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The variable key.
         * @minLength 1
         */
        key: string;
        /** The variable value. */
        value: string;
        /** The variable type returned by n8n. */
        type?: string;
        /** The project identifier that owns the variable. */
        projectId?: string | null;
        /** The project that owns the variable when returned by n8n. */
        project?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Replace a workflow definition. Saves a draft by default; opt in to republish an already published workflow. */
    "n8n.update_workflow": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /** Full editable workflow definition, not a partial patch. */
        workflow: {
          /**
           * The workflow name.
           * @minLength 1
           */
          name: string;
          /** Complete node list. Reference credentials by ID and name, not secret values. */
          nodes: Array<{
            /** Unique node name. */
            name?: string;
            /** The registered node type. */
            type?: string;
            /** Node type version. */
            typeVersion?: number;
            /** Canvas coordinates. */
            position?: Array<number>;
            /** Node-specific parameters. */
            parameters?: Record<string, unknown>;
            /** Credential references keyed by type. */
            credentials?: Record<string, unknown>;
            [key: string]: unknown;
          }>;
          /** Connections keyed by source node name. */
          connections: Record<string, unknown>;
          /** Workflow settings. Supply an empty object for defaults. */
          settings: Record<string, unknown>;
          /** The workflow description. */
          description?: string;
          /** Visual groups of nodes. */
          nodeGroups?: Array<{
            /**
             * An n8n resource identifier.
             * @minLength 1
             */
            id: string;
            /** The group name. */
            name: string;
            /** Grouped node IDs. */
            nodeIds: Array<string>;
            /**
             * Group description.
             * @maxLength 155
             */
            description?: string;
          }>;
          /** Stored workflow state. */
          staticData?: Record<string, unknown> | string | null;
          /** Pinned sample data keyed by node name. */
          pinData?: Record<string, unknown> | null;
          /**
           * The parent folder ID. Use null for the project root.
           * @minLength 1
           */
          parentFolderId?: string | null;
          /** Custom values keyed by field key. */
          customFields?: Record<string, unknown>;
        };
        /**
         * Republish only if already published. Requires workflow:activate and the workflow:publish project permission.
         * @default false
         */
        publishIfActive?: boolean;
      };
      output: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The workflow name.
         * @minLength 1
         */
        name: string;
        /** Whether the workflow is active. */
        active?: boolean;
        /**
         * ID of the published version.
         * @minLength 1
         */
        activeVersionId?: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        /** Whether the workflow is archived. */
        isArchived?: boolean;
        /**
         * The current workflow version identifier.
         * @minLength 1
         */
        versionId?: string;
        /** The number of active trigger nodes in the workflow. */
        triggerCount?: number;
        /** Workflow nodes returned by n8n. */
        nodes: Array<Record<string, unknown>>;
        /** Workflow connections keyed by node name. */
        connections: Record<string, unknown>;
        /** Workflow settings returned by n8n. */
        settings: Record<string, unknown> | null;
        /** Tags attached to the workflow. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
        [key: string]: unknown;
      };
    };
    /** Replace tags attached to an n8n workflow. */
    "n8n.update_workflow_tags": {
      input: {
        /**
         * The n8n workflow identifier.
         * @minLength 1
         */
        workflowId: string;
        /** Tag IDs to attach to the workflow. */
        tagIds: Array<string>;
      };
      output: {
        /** Tags attached to the resource after the operation. */
        tags?: Array<{
          /**
           * An n8n resource identifier.
           * @minLength 1
           */
          id?: string;
          /**
           * The tag name.
           * @minLength 1
           */
          name: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          createdAt?: string;
          /**
           * An ISO 8601 timestamp returned by n8n.
           * @format date-time
           */
          updatedAt?: string;
        }>;
      };
    };
    /** Upsert one row in an n8n data table by filter. */
    "n8n.upsert_data_table_row": {
      input: {
        /**
         * The n8n data table identifier.
         * @minLength 1
         */
        dataTableId: string;
        /** Structured n8n data table filter conditions. */
        filter: {
          /** Whether all filters or any filter must match. */
          type?: "and" | "or";
          /**
           * Filter conditions.
           * @minItems 1
           */
          filters: Array<{
            /**
             * The column name to filter.
             * @minLength 1
             */
            columnName: string;
            /** The filter comparison condition. */
            condition: "eq" | "neq" | "like" | "ilike" | "gt" | "gte" | "lt" | "lte";
            /** The value to compare against. */
            value: unknown;
          }>;
        };
        /** A data table row keyed by column name. */
        data: Record<string, string | number | boolean | null>;
        /** Whether n8n should return the upserted row. */
        returnData?: boolean;
        /** Preview the upsert without persisting changes. */
        dryRun?: boolean;
      };
      output: boolean | Array<{
        /** The row identifier generated by n8n. */
        id: number;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt?: string;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt?: string;
        [key: string]: unknown;
      }> | Array<{
        /** The row identifier generated by n8n. */
        id: number | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        createdAt: string | null;
        /**
         * An ISO 8601 timestamp returned by n8n.
         * @format date-time
         */
        updatedAt: string | null;
        /** State of the previewed row. */
        dryRunState: "before" | "after";
        [key: string]: unknown;
      }>;
    };
  }
}
