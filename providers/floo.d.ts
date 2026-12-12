import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Start a new deploy of a Floo application. */
    "floo.create_deploy": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /** Framework to use for this deploy. */
        framework?: string;
        /** Services to deploy. */
        services?: Array<string>;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
        /**
         * The Git branch to deploy.
         * @minLength 1
         */
        branch?: string;
        /**
         * The commit SHA to deploy.
         * @minLength 1
         */
        commit_sha?: string;
        /**
         * The Git ref to deploy.
         * @minLength 1
         */
        ref?: string;
        /**
         * The target environment, such as dev or prod.
         * @minLength 1
         */
        env?: string;
        /** Whether to rebuild without the build cache. */
        rebuild?: boolean;
        /** Whether to skip database migrations for this deploy. */
        skip_migrations?: boolean;
      };
      output: {
        /** A Floo deploy. */
        deploy?: {
          /** The Floo deploy ID. */
          id?: string;
          /** The ID of the application the deploy belongs to. */
          app_id?: string;
          /** The deploy status, such as queued, building, live, or failed. */
          status?: string;
          /** The URL the deploy serves at, or null before it is live. */
          url?: string | null;
          /** The commit SHA the deploy was built from, or null. */
          commit_sha?: string | null;
          /** When the deploy was created, in ISO 8601 format. */
          created_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve one Floo application by ID. */
    "floo.get_app": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
      };
      output: {
        /** A Floo application. */
        app?: {
          /** The Floo application ID. */
          id?: string;
          /** The application name. */
          name?: string;
          /** The ID of the organization that owns the application. */
          org_id?: string;
          /** The application status. */
          status?: string;
          /** The effective application status, or null when not reported. */
          effective_status?: string | null;
          /** The latest deploy status, or null when the app has not deployed. */
          deploy_status?: string | null;
          /** The ID of the deploy currently serving traffic, or null. */
          active_deploy_id?: string | null;
          /** The ID of the most recent deploy, or null. */
          last_deploy_id?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Read runtime logs for one Floo application. */
    "floo.get_logs": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /** Duration such as 1h or an ISO 8601 timestamp. */
        since?: string;
        /** Filter by cron job name. */
        cron?: string;
        /** Deployment ID or latest. */
        deployment?: string;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
        /**
         * The maximum number of log entries to return.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Only return entries with this severity.
         * @minLength 1
         */
        severity?: string;
        /**
         * Only return entries from this service.
         * @minLength 1
         */
        service?: string;
        /**
         * Only return entries whose message contains this text.
         * @minLength 1
         */
        search?: string;
        /**
         * The environment to read logs from, such as dev or prod.
         * @minLength 1
         */
        env?: string;
        /**
         * Cursor returned by the previous response to continue listing entries.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Log entries returned for the application. */
        logs?: Array<{
          /** When the log entry was emitted. */
          timestamp?: string;
          /** The log severity. */
          severity?: string;
          /** The log message. */
          message?: string;
          /** The service that emitted the entry, or null. */
          service_name?: string | null;
          /** The deploy that emitted the entry, or null. */
          deployment_id?: string | null;
          [key: string]: unknown;
        }>;
        /** The total number of matching log entries. */
        total?: number;
        /** The name of the application the logs belong to. */
        app_name?: string;
        /** The maximum number of entries returned. */
        limit?: number;
        /** Cursor for the next page, or null when there are no more entries. */
        next_cursor?: string | null;
        /** Whether more log entries are available. */
        has_more?: boolean;
      };
    };
    /** List Floo applications accessible to the API key. */
    "floo.list_apps": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /**
         * The page number to fetch.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * The maximum number of results to return per page.
         * @minimum 1
         * @maximum 100
         */
        per_page?: number;
      };
      output: {
        /** Applications accessible to the authenticated key. */
        apps?: Array<{
          /** The Floo application ID. */
          id?: string;
          /** The application name. */
          name?: string;
          /** The ID of the organization that owns the application. */
          org_id?: string;
          /** The application status. */
          status?: string;
          /** The effective application status, or null when not reported. */
          effective_status?: string | null;
          /** The latest deploy status, or null when the app has not deployed. */
          deploy_status?: string | null;
          /** The ID of the deploy currently serving traffic, or null. */
          active_deploy_id?: string | null;
          /** The ID of the most recent deploy, or null. */
          last_deploy_id?: string | null;
          [key: string]: unknown;
        }>;
        /** The total number of applications. */
        total?: number;
        /** The current page number. */
        page?: number;
        /** The number of results returned per page. */
        per_page?: number;
      };
    };
    /** List deploys for one Floo application. */
    "floo.list_deploys": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /**
         * Maximum deploys to return.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /** Opaque deploy pagination cursor. */
        cursor?: string;
        /** Filter by service ID. */
        service_id?: string;
        /** Filter by environment. */
        env?: string;
        /** Full lowercase Git commit SHA to filter by. */
        commit_sha?: string;
        /** Include build logs in every deploy row. */
        include_build_logs?: boolean;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
        /**
         * The page number to fetch.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * The maximum number of results to return per page.
         * @minimum 1
         * @maximum 100
         */
        per_page?: number;
      };
      output: {
        /** Maximum deploys to return. */
        limit?: number;
        /** Opaque deploy pagination cursor. */
        next_cursor?: string | null;
        /** Whether more deploys are available. */
        has_more?: boolean;
        /** Deploys returned for the application. */
        deploys?: Array<{
          /** The Floo deploy ID. */
          id?: string;
          /** The ID of the application the deploy belongs to. */
          app_id?: string;
          /** The deploy status, such as queued, building, live, or failed. */
          status?: string;
          /** The URL the deploy serves at, or null before it is live. */
          url?: string | null;
          /** The commit SHA the deploy was built from, or null. */
          commit_sha?: string | null;
          /** When the deploy was created, in ISO 8601 format. */
          created_at?: string;
          [key: string]: unknown;
        }>;
        /** The total number of deploys. */
        total?: number;
        /** The current page number. */
        page?: number;
        /** The number of results returned per page. */
        per_page?: number;
      };
    };
    /** List the Floo organizations the API key can access. */
    "floo.list_orgs": {
      input: Record<string, never>;
      output: {
        /** Organizations accessible to the authenticated key. */
        orgs?: Array<{
          /** The Floo organization ID. */
          id?: string;
          /** The organization name. */
          name?: string;
          /** The organization slug. */
          slug?: string;
          [key: string]: unknown;
        }>;
        /** The total number of organizations. */
        total?: number;
      };
    };
    /** Roll a Floo application back to a previous deploy. */
    "floo.rollback_app": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
        /**
         * The Floo deploy ID (UUID).
         * @minLength 1
         */
        deploy_id: string;
      };
      output: {
        /** A Floo deploy. */
        deploy?: {
          /** The Floo deploy ID. */
          id?: string;
          /** The ID of the application the deploy belongs to. */
          app_id?: string;
          /** The deploy status, such as queued, building, live, or failed. */
          status?: string;
          /** The URL the deploy serves at, or null before it is live. */
          url?: string | null;
          /** The commit SHA the deploy was built from, or null. */
          commit_sha?: string | null;
          /** When the deploy was created, in ISO 8601 format. */
          created_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Set an environment variable or secret on a Floo application. */
    "floo.set_env_var": {
      input: {
        /** Organization ID to select; omitted uses the key default. */
        org_id?: string;
        /** Target environment; defaults to dev. */
        env?: string;
        /** Preview environment selector. */
        preview?: string;
        /** Service ID, or null for app-level configuration. */
        service_id?: string | null;
        /**
         * Hosts allowed to receive this secret through the sandbox credentials broker; an empty list clears the restriction list.
         * @maxItems 20
         */
        allowed_hosts?: Array<string>;
        /**
         * The Floo app ID (UUID).
         * @minLength 1
         */
        app_id: string;
        /**
         * The environment variable name.
         * @minLength 1
         */
        key: string;
        /** The environment variable value. */
        value: string;
        /** Whether to store the value as a secret. */
        is_secret?: boolean;
      };
      output: {
        /** A Floo app environment variable. */
        env_var?: {
          /** The environment variable ID. */
          id?: string;
          /** The ID of the application the variable belongs to. */
          app_id?: string;
          /** The environment variable name. */
          key?: string;
          /** The masked variable value. */
          masked_value?: string;
          /** Whether the variable is stored as a secret. */
          is_secret?: boolean;
          [key: string]: unknown;
        };
      };
    };
  }
}
