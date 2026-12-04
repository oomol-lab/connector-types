import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a lead in PersistIQ. */
    "persistiq.create_lead": {
      input: {
        /** Duplicate handling: "update" or "skip" */
        dup?: "update" | "skip";
        /**
         * Hashed user ID of the lead creator
         * @minLength 1
         */
        creator_id?: string;
        /** Lead data fields (email, first_name, last_name, company_name, etc.) */
        lead: Record<string, unknown>;
      };
      output: {
        /** The upstream response status. */
        status?: string;
        /** Upstream error details. */
        error?: Record<string, unknown> | null;
        /** The lead, including custom data fields. */
        lead?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Get a lead in PersistIQ. */
    "persistiq.get_lead": {
      input: {
        /**
         * Lead hashed ID or email address
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** The upstream response status. */
        status?: string;
        /** Upstream error details. */
        error?: Record<string, unknown> | null;
        /** The lead, including custom data fields. */
        lead?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List campaigns in PersistIQ. */
    "persistiq.list_campaigns": {
      input: {
        /** Page number for pagination */
        page?: number;
        /**
         * Filter by campaign name
         * @minLength 1
         */
        name?: string;
        /**
         * Filter by owner (user) hashed ID
         * @minLength 1
         */
        owner_id?: string;
        /**
         * Filter campaigns containing this lead (hashed ID)
         * @minLength 1
         */
        lead_id?: string;
      };
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned campaigns. */
        campaigns?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List events in PersistIQ. */
    "persistiq.list_events": {
      input: {
        /** Page number for pagination */
        page?: number;
        /**
         * Filter by event group
         * @minLength 1
         */
        group?: string;
        /**
         * Filter by campaign hashed ID
         * @minLength 1
         */
        campaign?: string;
        /**
         * Filter by lead hashed ID
         * @minLength 1
         */
        lead?: string;
        /**
         * Filter by user hashed ID
         * @minLength 1
         */
        user?: string;
        /**
         * Filter events after this ISO 8601 timestamp
         * @minLength 1
         */
        start_at?: string;
        /**
         * Filter events before this ISO 8601 timestamp
         * @minLength 1
         */
        end_at?: string;
      };
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned events. */
        events?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List lead fields in PersistIQ. */
    "persistiq.list_lead_fields": {
      input: Record<string, never>;
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned lead fields. */
        lead_fields?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List lead statuses in PersistIQ. */
    "persistiq.list_lead_statuses": {
      input: Record<string, never>;
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned lead statuses. */
        lead_statuses?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List leads in PersistIQ. */
    "persistiq.list_leads": {
      input: {
        /** Page number for pagination */
        page?: number;
        /**
         * Filter by lead status name
         * @minLength 1
         */
        status?: string;
        /**
         * Filter by lead status ID
         * @minLength 1
         */
        status_id?: string;
        /**
         * Filter leads updated after this ISO 8601 timestamp
         * @minLength 1
         */
        updated_after?: string;
        /**
         * Filter leads created after this ISO 8601 timestamp
         * @minLength 1
         */
        created_after?: string;
        /**
         * Filter by lead email
         * @minLength 1
         */
        email?: string;
      };
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned leads. */
        leads?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List tags in PersistIQ. */
    "persistiq.list_tags": {
      input: {
        /** Page number for pagination */
        page?: number;
      };
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned tags. */
        tags?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List all users in PersistIQ. */
    "persistiq.list_users": {
      input: {
        /** Page number for pagination */
        page?: number;
      };
      output: {
        /** Whether more pages are available. */
        has_more?: boolean;
        /** The upstream next-page URL, or null on the last page. Use its page number in the next call. */
        next_page?: string | null;
        /** The upstream response status. */
        status?: string;
        /** Upstream error messages. */
        errors?: Array<string>;
        /** The returned users. */
        users?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Update a lead in PersistIQ. */
    "persistiq.update_lead": {
      input: {
        /**
         * Lead hashed ID or email address
         * @minLength 1
         */
        id: string;
        /**
         * Lead status name
         * @minLength 1
         */
        status?: string;
        /**
         * Lead status hashed ID
         * @minLength 1
         */
        status_id?: string;
        /**
         * New owner (user) hashed ID
         * @minLength 1
         */
        owner_id?: string;
        /** Whether the lead email has bounced. */
        bounced?: boolean;
        /** Whether the lead has opted out. */
        optedout?: boolean;
        /** Lead data fields to update */
        data?: Record<string, unknown>;
      };
      output: {
        /** The upstream response status. */
        status?: string;
        /** Upstream error details. */
        error?: Record<string, unknown> | null;
        /** The lead, including custom data fields. */
        lead?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
