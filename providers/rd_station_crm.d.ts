import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a CRM contact. */
    "rd_station_crm.create_contact": {
      input: {
        /** Fields for the new record. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a CRM deal. */
    "rd_station_crm.create_deal": {
      input: {
        /** Fields for the new record. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Initial deal status. */
          status?: "ongoing";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Deal assignment settings. */
          distribution_settings?: {
            /**
             * Pipeline stage ID.
             * @pattern ^[0-9a-f]{24}$
             */
            stage_id?: string;
            /** Assignment rule. */
            rule?: {
              /** Assignment target. */
              type: "user" | "team" | "all" | "all_users" | "all_admins" | "owner";
              /**
               * User or team ID.
               * @pattern ^[0-9a-f]{24}$
               */
              id?: string;
              /**
               * Assignee email.
               * @format email
               */
              email?: string;
            };
          };
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Deal status. */
          status?: "won" | "lost" | "ongoing" | "paused";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /**
           * Sales pipeline ID.
           * @pattern ^[0-9a-f]{24}$
           */
          pipeline_id?: string;
          /** Total price. */
          total_price?: number;
          /** Closing timestamp. */
          closed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Add a note to a CRM deal. */
    "rd_station_crm.create_deal_note": {
      input: {
        /**
         * Associated deal ID.
         * @pattern ^[0-9a-f]{24}$
         */
        deal_id: string;
        /** Note fields. */
        data: {
          /**
           * Note text.
           * @minLength 1
           * @maxLength 524288
           */
          description: string;
          /**
           * Note author ID.
           * @pattern ^[0-9a-f]{24}$
           */
          user_id?: string;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Note text.
           * @minLength 1
           * @maxLength 524288
           */
          description?: string;
          /**
           * Note author ID.
           * @pattern ^[0-9a-f]{24}$
           */
          user_id?: string;
          /** Registration timestamp. */
          registered_at?: string;
          /** Pin timestamp. */
          pinned_at?: string;
          /**
           * Note editor ID.
           * @pattern ^[0-9a-f]{24}$
           */
          edited_by_id?: string;
          /**
           * Last edit timestamp.
           * @format date-time
           */
          edited_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a CRM organization. */
    "rd_station_crm.create_organization": {
      input: {
        /** Fields for the new record. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a CRM task. */
    "rd_station_crm.create_task": {
      input: {
        /** Fields for the new record. */
        data: Record<string, unknown>;
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Task details. */
          description?: string;
          /** Task type. */
          type?: "call" | "email" | "meeting" | "task" | "lunch" | "visit" | "whatsapp";
          /** Task status. */
          status?: "open" | "completed" | "canceled";
          /**
           * Due date and time with time zone.
           * @format date-time
           */
          due_date?: string;
          /**
           * Creator ID.
           * @pattern ^[0-9a-f]{24}$
           */
          created_by_id?: string;
          /**
           * User who completed the task.
           * @pattern ^[0-9a-f]{24}$
           */
          completed_by_id?: string;
          /**
           * Associated deal ID.
           * @pattern ^[0-9a-f]{24}$
           */
          deal_id?: string;
          /**
           * Associated lead ID.
           * @pattern ^[0-9a-f]{24}$
           */
          lead_id?: string;
          /** Assigned users. */
          owner_ids?: Array<string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /** Completion timestamp. */
          completed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get a CRM contact by ID. */
    "rd_station_crm.get_contact": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get a CRM deal by ID. */
    "rd_station_crm.get_deal": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Deal status. */
          status?: "won" | "lost" | "ongoing" | "paused";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /**
           * Sales pipeline ID.
           * @pattern ^[0-9a-f]{24}$
           */
          pipeline_id?: string;
          /** Total price. */
          total_price?: number;
          /** Closing timestamp. */
          closed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get a CRM organization by ID. */
    "rd_station_crm.get_organization": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get a CRM task by ID. */
    "rd_station_crm.get_task": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Task details. */
          description?: string;
          /** Task type. */
          type?: "call" | "email" | "meeting" | "task" | "lunch" | "visit" | "whatsapp";
          /** Task status. */
          status?: "open" | "completed" | "canceled";
          /**
           * Due date and time with time zone.
           * @format date-time
           */
          due_date?: string;
          /**
           * Creator ID.
           * @pattern ^[0-9a-f]{24}$
           */
          created_by_id?: string;
          /**
           * User who completed the task.
           * @pattern ^[0-9a-f]{24}$
           */
          completed_by_id?: string;
          /**
           * Associated deal ID.
           * @pattern ^[0-9a-f]{24}$
           */
          deal_id?: string;
          /**
           * Associated lead ID.
           * @pattern ^[0-9a-f]{24}$
           */
          lead_id?: string;
          /** Assigned users. */
          owner_ids?: Array<string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /** Completion timestamp. */
          completed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List contacts in RD Station CRM. */
    "rd_station_crm.list_contacts": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List deal notes in RD Station CRM. */
    "rd_station_crm.list_deal_notes": {
      input: {
        /**
         * Associated deal ID.
         * @pattern ^[0-9a-f]{24}$
         */
        deal_id: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Note text.
           * @minLength 1
           * @maxLength 524288
           */
          description?: string;
          /**
           * Note author ID.
           * @pattern ^[0-9a-f]{24}$
           */
          user_id?: string;
          /** Registration timestamp. */
          registered_at?: string;
          /** Pin timestamp. */
          pinned_at?: string;
          /**
           * Note editor ID.
           * @pattern ^[0-9a-f]{24}$
           */
          edited_by_id?: string;
          /**
           * Last edit timestamp.
           * @format date-time
           */
          edited_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List deals in RD Station CRM. */
    "rd_station_crm.list_deals": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Deal status. */
          status?: "won" | "lost" | "ongoing" | "paused";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /**
           * Sales pipeline ID.
           * @pattern ^[0-9a-f]{24}$
           */
          pipeline_id?: string;
          /** Total price. */
          total_price?: number;
          /** Closing timestamp. */
          closed_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List organizations in RD Station CRM. */
    "rd_station_crm.list_organizations": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List pipelines in RD Station CRM. */
    "rd_station_crm.list_pipelines": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Display order. */
          order?: number;
          /** Pipeline stages. */
          stage_ids?: Array<string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List stages in RD Station CRM. */
    "rd_station_crm.list_stages": {
      input: {
        /**
         * Sales pipeline ID.
         * @pattern ^[0-9a-f]{24}$
         */
        pipeline_id: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Display order. */
          order?: number;
          /** Stage description. */
          description?: string;
          /** Stage objective. */
          objective?: string;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List tasks in RD Station CRM. */
    "rd_station_crm.list_tasks": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
        /** Sort fields and directions. */
        sort?: Record<string, "asc" | "desc">;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Task details. */
          description?: string;
          /** Task type. */
          type?: "call" | "email" | "meeting" | "task" | "lunch" | "visit" | "whatsapp";
          /** Task status. */
          status?: "open" | "completed" | "canceled";
          /**
           * Due date and time with time zone.
           * @format date-time
           */
          due_date?: string;
          /**
           * Creator ID.
           * @pattern ^[0-9a-f]{24}$
           */
          created_by_id?: string;
          /**
           * User who completed the task.
           * @pattern ^[0-9a-f]{24}$
           */
          completed_by_id?: string;
          /**
           * Associated deal ID.
           * @pattern ^[0-9a-f]{24}$
           */
          deal_id?: string;
          /**
           * Associated lead ID.
           * @pattern ^[0-9a-f]{24}$
           */
          lead_id?: string;
          /** Assigned users. */
          owner_ids?: Array<string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /** Completion timestamp. */
          completed_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List users in RD Station CRM. */
    "rd_station_crm.list_users": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         */
        page_size?: number;
        /**
         * RDQL filter expression for this resource.
         * @minLength 1
         */
        filter?: string;
      };
      output: {
        /** Matching records. */
        data: Array<{
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Email address. */
          email?: string;
          /** Phone number. */
          phone?: string;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        /** Page navigation links. */
        links?: {
          /** First page. */
          first?: string;
          /** Previous page. */
          prev?: string;
          /** Current page. */
          self?: string;
          /** Next page. */
          next?: string;
          /** Last page. */
          last?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Update a CRM contact by ID. */
    "rd_station_crm.update_contact": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
        /** Fields to change. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Job title. */
          job_title?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Contact emails. */
          emails?: Array<{
            /**
             * Email address.
             * @format email
             */
            email: string;
          }>;
          /** Contact phones. */
          phones?: Array<{
            /**
             * Phone number.
             * @minLength 1
             */
            phone: string;
            /** Phone type. */
            type?: "work" | "fax" | "home" | "mobile";
          }>;
          /** WhatsApp username. */
          whatsapp_username?: string;
          /**
           * Birthday as YYYY-MM-DD. Use 0000-MM-DD for an unknown year.
           * @format date
           */
          birthday?: string;
          /** Social profiles. */
          social_profiles?: Array<{
            /** Network. */
            type: "facebook" | "linkedin" | "skype";
            /** Username. */
            username: string;
          }>;
          /** Recorded legal bases. */
          legal_bases?: Array<{
            /** Processing category. */
            category: "communications";
            /** Basis for processing. */
            type: "consent" | "legitimate_interest" | "pre_existent_contract" | "judicial_process" | "vital_interest" | "public_interest";
            /** Recorded decision. */
            status: "granted" | "declined";
          }>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Update a CRM deal by ID. */
    "rd_station_crm.update_deal": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
        /** Fields to change. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Deal status. */
          status?: "won" | "lost" | "ongoing" | "paused";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Deal assignment settings. */
          distribution_settings?: {
            /**
             * Pipeline stage ID.
             * @pattern ^[0-9a-f]{24}$
             */
            stage_id?: string;
            /** Assignment rule. */
            rule?: {
              /** Assignment target. */
              type: "user" | "team" | "all" | "all_users" | "all_admins" | "owner";
              /**
               * User or team ID.
               * @pattern ^[0-9a-f]{24}$
               */
              id?: string;
              /**
               * Assignee email.
               * @format email
               */
              email?: string;
            };
          };
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Recurring price. */
          recurrence_price?: number;
          /** One-time price. */
          one_time_price?: number;
          /**
           * Expected closing date.
           * @format date
           */
          expected_close_date?: string;
          /** Deal rating. */
          rating?: number;
          /** Deal status. */
          status?: "won" | "lost" | "ongoing" | "paused";
          /**
           * Pipeline stage ID.
           * @pattern ^[0-9a-f]{24}$
           */
          stage_id?: string;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /**
           * Lead source ID.
           * @pattern ^[0-9a-f]{24}$
           */
          source_id?: string;
          /**
           * Campaign ID.
           * @pattern ^[0-9a-f]{24}$
           */
          campaign_id?: string;
          /**
           * Reason for losing the deal.
           * @pattern ^[0-9a-f]{24}$
           */
          lost_reason_id?: string;
          /**
           * Associated organization ID.
           * @pattern ^[0-9a-f]{24}$
           */
          organization_id?: string;
          /** Associated contacts. */
          contact_ids?: Array<string>;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /**
           * Sales pipeline ID.
           * @pattern ^[0-9a-f]{24}$
           */
          pipeline_id?: string;
          /** Total price. */
          total_price?: number;
          /** Closing timestamp. */
          closed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Update a CRM organization by ID. */
    "rd_station_crm.update_organization": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
        /** Fields to change. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Organization description. */
          description?: string;
          /** Company website. */
          url?: string;
          /** Company address. */
          address?: {
            /** Street address. */
            line?: string;
            /** Latitude. */
            latitude?: string;
            /** Longitude. */
            longitude?: string;
          };
          /** Market segments. */
          segment_ids?: Array<string>;
          /** Following users. */
          follower_ids?: Array<string>;
          /**
           * Responsible user ID.
           * @pattern ^[0-9a-f]{24}$
           */
          owner_id?: string;
          /** Custom values keyed by field slug. */
          custom_fields?: Record<string, string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Update a CRM task by ID. To reopen a lead task, send only status set to open in data. Tasks on converted leads cannot be reopened. Deal tasks allow other changes in the same request. */
    "rd_station_crm.update_task": {
      input: {
        /**
         * Record ID.
         * @pattern ^[0-9a-f]{24}$
         */
        id: string;
        /** Fields to change. */
        data: {
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Task details. */
          description?: string;
          /** Task type. */
          type?: "call" | "email" | "meeting" | "task" | "lunch" | "visit" | "whatsapp";
          /** Task status. */
          status?: "open" | "completed" | "canceled";
          /**
           * Due date and time with time zone.
           * @format date-time
           */
          due_date?: string;
          /**
           * Creator ID.
           * @pattern ^[0-9a-f]{24}$
           */
          created_by_id?: string;
          /**
           * User who completed the task.
           * @pattern ^[0-9a-f]{24}$
           */
          completed_by_id?: string;
          /**
           * Associated deal ID.
           * @pattern ^[0-9a-f]{24}$
           */
          deal_id?: string;
          /**
           * Associated lead ID.
           * @pattern ^[0-9a-f]{24}$
           */
          lead_id?: string;
          /** Assigned users. */
          owner_ids?: Array<string>;
        };
      };
      output: {
        /** CRM record. */
        data: {
          /**
           * Record ID.
           * @pattern ^[0-9a-f]{24}$
           */
          id?: string;
          /**
           * Record name.
           * @minLength 1
           */
          name?: string;
          /** Task details. */
          description?: string;
          /** Task type. */
          type?: "call" | "email" | "meeting" | "task" | "lunch" | "visit" | "whatsapp";
          /** Task status. */
          status?: "open" | "completed" | "canceled";
          /**
           * Due date and time with time zone.
           * @format date-time
           */
          due_date?: string;
          /**
           * Creator ID.
           * @pattern ^[0-9a-f]{24}$
           */
          created_by_id?: string;
          /**
           * User who completed the task.
           * @pattern ^[0-9a-f]{24}$
           */
          completed_by_id?: string;
          /**
           * Associated deal ID.
           * @pattern ^[0-9a-f]{24}$
           */
          deal_id?: string;
          /**
           * Associated lead ID.
           * @pattern ^[0-9a-f]{24}$
           */
          lead_id?: string;
          /** Assigned users. */
          owner_ids?: Array<string>;
          /** Creation timestamp. */
          created_at?: string;
          /** Last update timestamp. */
          updated_at?: string;
          /** Completion timestamp. */
          completed_at?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
  }
}
