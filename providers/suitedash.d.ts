import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Retrieve a SuiteDash company by UID or name, including custom fields. */
    "suitedash.get_company": {
      input: {
        /**
         * Company UID or company name.
         * @minLength 1
         */
        identifier: string;
        /** Include field definitions in the response metadata. */
        meta?: "yes";
      };
      output: {
        /** Whether SuiteDash reported success. */
        success?: boolean;
        /** Upstream response message. */
        message?: string | null;
        /** SuiteDash company including account-specific custom fields. */
        data?: Record<string, unknown>;
        /** Response metadata and optional field definitions. */
        meta?: {
          /** Pagination supplied by SuiteDash. Use page for the next request. */
          pagination?: {
            /** Number of items per page. */
            pageSize?: number;
            /** Total number of pages. */
            totalPages?: number;
            /** Total number of items. */
            totalItems?: number;
            /** Current page number. */
            currentPageNumber?: number;
            /** Previous page URL, or null. */
            previousPage?: string | null;
            /** Next page URL, or null when no next page exists. */
            nextPage?: string | null;
            [key: string]: unknown;
          };
          /** Account-specific field definitions. */
          attributes?: Record<string, unknown> | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve SuiteDash company field definitions, including account-specific custom fields. */
    "suitedash.get_company_meta": {
      input: Record<string, never>;
      output: {
        /** Account-specific field definitions. */
        attributes: Record<string, unknown> | null;
      };
    };
    /** Retrieve a SuiteDash contact by UID or email address, including custom fields. */
    "suitedash.get_contact": {
      input: {
        /**
         * Contact UID or email address.
         * @minLength 1
         */
        identifier: string;
        /** Include field definitions in the response metadata. */
        meta?: "yes";
      };
      output: {
        /** Whether SuiteDash reported success. */
        success?: boolean;
        /** Upstream response message. */
        message?: string | null;
        /** SuiteDash contact including account-specific custom fields. */
        data?: Record<string, unknown>;
        /** Response metadata and optional field definitions. */
        meta?: {
          /** Pagination supplied by SuiteDash. Use page for the next request. */
          pagination?: {
            /** Number of items per page. */
            pageSize?: number;
            /** Total number of pages. */
            totalPages?: number;
            /** Total number of items. */
            totalItems?: number;
            /** Current page number. */
            currentPageNumber?: number;
            /** Previous page URL, or null. */
            previousPage?: string | null;
            /** Next page URL, or null when no next page exists. */
            nextPage?: string | null;
            [key: string]: unknown;
          };
          /** Account-specific field definitions. */
          attributes?: Record<string, unknown> | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve SuiteDash contact field definitions, including account-specific custom fields. */
    "suitedash.get_contact_meta": {
      input: Record<string, never>;
      output: {
        /** Account-specific field definitions. */
        attributes: Record<string, unknown> | null;
      };
    };
    /** List one page of SuiteDash companies with creation-date filters, sorting and pagination metadata. */
    "suitedash.list_companies": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Exclusive creation time lower bound with numeric timezone offset; must precede createdMax.
         * @pattern ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$
         * @format date-time
         */
        createdMin?: string;
        /**
         * Exclusive creation time upper bound with numeric timezone offset; must follow createdMin.
         * @pattern ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$
         * @format date-time
         */
        createdMax?: string;
        /** Sort by creation time or name, optionally descending. */
        orderBy?: "created" | "created.desc" | "name" | "name.desc";
        /** Include field definitions in the response metadata. */
        meta?: "yes";
      };
      output: {
        /** Whether SuiteDash reported success. */
        success?: boolean;
        /** Upstream response message. */
        message?: string | null;
        /** Records in this page. */
        data?: Array<Record<string, unknown>>;
        /** Response metadata and optional field definitions. */
        meta?: {
          /** Pagination supplied by SuiteDash. Use page for the next request. */
          pagination?: {
            /** Number of items per page. */
            pageSize?: number;
            /** Total number of pages. */
            totalPages?: number;
            /** Total number of items. */
            totalItems?: number;
            /** Current page number. */
            currentPageNumber?: number;
            /** Previous page URL, or null. */
            previousPage?: string | null;
            /** Next page URL, or null when no next page exists. */
            nextPage?: string | null;
            [key: string]: unknown;
          };
          /** Account-specific field definitions. */
          attributes?: Record<string, unknown> | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List one page of SuiteDash contacts with creation-date filters, sorting and pagination metadata. */
    "suitedash.list_contacts": {
      input: {
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Exclusive creation time lower bound with numeric timezone offset; must precede createdMax.
         * @pattern ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$
         * @format date-time
         */
        createdMin?: string;
        /**
         * Exclusive creation time upper bound with numeric timezone offset; must follow createdMin.
         * @pattern ^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$
         * @format date-time
         */
        createdMax?: string;
        /** Sort by creation time or name, optionally descending. */
        orderBy?: "created" | "created.desc" | "name" | "name.desc";
        /** Include field definitions in the response metadata. */
        meta?: "yes";
      };
      output: {
        /** Whether SuiteDash reported success. */
        success?: boolean;
        /** Upstream response message. */
        message?: string | null;
        /** Records in this page. */
        data?: Array<Record<string, unknown>>;
        /** Response metadata and optional field definitions. */
        meta?: {
          /** Pagination supplied by SuiteDash. Use page for the next request. */
          pagination?: {
            /** Number of items per page. */
            pageSize?: number;
            /** Total number of pages. */
            totalPages?: number;
            /** Total number of items. */
            totalItems?: number;
            /** Current page number. */
            currentPageNumber?: number;
            /** Previous page URL, or null. */
            previousPage?: string | null;
            /** Next page URL, or null when no next page exists. */
            nextPage?: string | null;
            [key: string]: unknown;
          };
          /** Account-specific field definitions. */
          attributes?: Record<string, unknown> | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
  }
}
