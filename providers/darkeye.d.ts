import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get one Breach House record by category and id. Ransomware victims accept the numeric id or the alphanumeric victim id. */
    "darkeye.breach_house_get_record": {
      input: {
        /** Record category. */
        category: "ransomware" | "breaches" | "leads" | "stealers";
        /**
         * Record id.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** One record returned by a DarkEye product, kept as the product sent it. */
        item: {
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record as returned by the product. */
          record?: Record<string, unknown>;
        };
      };
    };
    /** Search Breach House for ransomware victims, data breaches, leads and stealer logs that match a text, company or domain. Each record says which category it came from. */
    "darkeye.breach_house_search": {
      input: {
        /**
         * Search text. It also matches an exact record id.
         * @minLength 1
         */
        query: string;
        /**
         * Results per category. Defaults to 25.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
      };
      output: {
        /** Listings from every category. */
        records: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record identifier in the product that returned it. */
          id?: string | null;
          /** Listing title, such as the victim or breach name. */
          title?: string | null;
          /** Website of the affected organization, when reported. */
          website?: string | null;
          /** Group or source that published the listing, when reported. */
          group?: string | null;
          /** Country code of the listing, when reported. */
          country?: string | null;
          /** When the listing was discovered, as reported by the product. */
          discovered?: string | null;
          /** When HaveIBeenRansom indexed the data, when reported. */
          indexed?: string | null;
          /** Original post URL, null when the product withholds it for the plan. */
          postUrl?: string | null;
          /** Number of identities found in the source, reported by HaveIBeenRansom. */
          identitiesFound?: number | null;
        }>;
        /** Total matches reported per category. */
        totals: {
          /** Ransomware matches. */
          ransomware?: number;
          /** Breach matches. */
          breaches?: number;
          /** Lead matches. */
          leads?: number;
          /** Stealer matches. */
          stealers?: number;
        };
      };
    };
    /** Summarize the exposure of a domain in HaveIBeenRansom: stealer log, breach and ransomware totals with top URLs and users. Tokens without the enterprise license receive a demo response, flagged by isDemo. */
    "darkeye.hibr_domain_overview": {
      input: {
        /**
         * Domain to profile, such as example.com.
         * @minLength 1
         */
        domain: string;
      };
      output: {
        /** Domain that was profiled. */
        domain: string | null;
        /** Whether HaveIBeenRansom returned a demo response. */
        isDemo: boolean;
        /** Total exposures across stealer logs, breaches and ransomware. */
        totalExposures: number | null;
        /** Exposure breakdown as returned by HaveIBeenRansom. */
        exposures: Record<string, unknown>;
      };
    };
    /** Search HaveIBeenRansom listing metadata (company, group, date, country) for a term, without the leaked records themselves. Results are paginated, 20 per page. */
    "darkeye.hibr_search_metadata": {
      input: {
        /**
         * Fields to match. Several fields widen the search.
         * @minItems 1
         */
        fields: Array<"name" | "phone" | "email" | "username" | "id" | "country" | "domain" | "password">;
        /**
         * Value to search, such as an email address or a domain.
         * @minLength 1
         */
        term: string;
        /** Limit the search to one dataset. Omit it to search every dataset. */
        dataset?: "ransomware" | "breach";
        /**
         * Page number, starting at 1.
         * @minimum 1
         */
        page?: number;
      };
      output: {
        /** Listings on this page. */
        records: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record identifier in the product that returned it. */
          id?: string | null;
          /** Listing title, such as the victim or breach name. */
          title?: string | null;
          /** Website of the affected organization, when reported. */
          website?: string | null;
          /** Group or source that published the listing, when reported. */
          group?: string | null;
          /** Country code of the listing, when reported. */
          country?: string | null;
          /** When the listing was discovered, as reported by the product. */
          discovered?: string | null;
          /** When HaveIBeenRansom indexed the data, when reported. */
          indexed?: string | null;
          /** Original post URL, null when the product withholds it for the plan. */
          postUrl?: string | null;
          /** Number of identities found in the source, reported by HaveIBeenRansom. */
          identitiesFound?: number | null;
        }>;
        /** Page returned. */
        currentPage: number | null;
        /** Total pages. */
        totalPages: number | null;
        /** Total matching sources. */
        totalSources: number | null;
        /** Whether another page is available. */
        hasNext: boolean;
      };
    };
    /** Search the records of HaveIBeenRansom ransomware leaks and data breaches for a term. Needs a paid HaveIBeenRansom plan. Pages are walked with the searchAfter cursor. */
    "darkeye.hibr_search_records": {
      input: {
        /**
         * Fields to match. Several fields widen the search.
         * @minItems 1
         */
        fields: Array<"name" | "phone" | "email" | "username" | "id" | "country" | "domain" | "password">;
        /**
         * Value to search, such as an email address or a domain.
         * @minLength 1
         */
        term: string;
        /** all searches ransomware leaks, breaches and combolists, ransomware only ransomware leaks, breach only traditional breaches. Defaults to all. */
        dataset?: "all" | "ransomware" | "breach";
        /**
         * Restrict results to one breach source id.
         * @minLength 1
         */
        idSource?: string;
        /**
         * Cursor from a previous response, passed back unchanged.
         * @minLength 1
         */
        searchAfter?: string;
        /** Order by date. Needs a HaveIBeenRansom Professional plan or above. */
        sort?: "date_desc" | "date_asc";
      };
      output: {
        /** Matching records. */
        items: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record as returned by the product. */
          record?: Record<string, unknown>;
        }>;
        /** Whether another page is available. */
        hasNextPage: boolean;
        /** Cursor to pass as searchAfter for the next page, exactly as returned. */
        searchAfter: string | null;
        /** Total matches reported by the product. */
        totalHits: number | null;
      };
    };
    /** Search HaveIBeenRansom stealer logs for a term. The mode in the response says how items are shaped: fragments (one credential each), documents (raw documents) or stealers (one infected machine each, for country searches). Needs a paid HaveIBeenRansom plan. */
    "darkeye.hibr_search_stealers": {
      input: {
        /**
         * Fields to match. Several fields widen the search.
         * @minItems 1
         */
        fields: Array<"name" | "phone" | "email" | "username" | "id" | "country" | "domain" | "password" | "wallets" | "steamid" | "steamuser" | "teleid" | "teleuser" | "telephone" | "telelink" | "vpn" | "ftp" | "hwid">;
        /**
         * Value to search. A country search takes a 2-letter country code.
         * @minLength 1
         */
        term: string;
        /**
         * Cursor from a previous response, passed back unchanged.
         * @minLength 1
         */
        searchAfter?: string;
        /** Order by date. Needs a HaveIBeenRansom Professional plan or above. */
        sort?: "date_desc" | "date_asc";
      };
      output: {
        /** Shape of the items. */
        mode: "fragments" | "documents" | "stealers";
        /** Matching stealer log entries. */
        items: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record as returned by the product. */
          record?: Record<string, unknown>;
        }>;
        /** Whether another page is available. */
        hasNextPage: boolean;
        /** Cursor to pass as searchAfter for the next page, exactly as returned. */
        searchAfter: string | null;
        /** Total matches reported by the product. */
        totalHits: number | null;
      };
    };
    /** Search an email address or a domain across DarkEye products. HaveIBeenRansom is searched for ransomware and breach listings and Breach House for ransomware, breach, lead and stealer listings. Only products with a configured API key are queried, and every record says which product and category it came from. */
    "darkeye.search_exposure": {
      input: {
        /**
         * Email address or domain to search, such as alice@example.com or example.com.
         * @minLength 1
         */
        query: string;
        /**
         * HaveIBeenRansom pages to read per dataset, 20 listings each. Defaults to 1.
         * @minimum 1
         * @maximum 5
         */
        maxPages?: number;
        /**
         * Breach House results per category. Defaults to 25.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
      };
      output: {
        /** Normalized query that was searched. */
        query: string;
        /** Whether the query is an email address or a domain. */
        queryType: "email" | "domain";
        /** Listings from every product that answered. */
        records: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** Kind of record: ransomware leak site listing, data breach, leaked lead list, stealer log, or combined when HaveIBeenRansom searched every dataset at once. */
          category?: "ransomware" | "breach" | "leads" | "stealer" | "combined";
          /** Record identifier in the product that returned it. */
          id?: string | null;
          /** Listing title, such as the victim or breach name. */
          title?: string | null;
          /** Website of the affected organization, when reported. */
          website?: string | null;
          /** Group or source that published the listing, when reported. */
          group?: string | null;
          /** Country code of the listing, when reported. */
          country?: string | null;
          /** When the listing was discovered, as reported by the product. */
          discovered?: string | null;
          /** When HaveIBeenRansom indexed the data, when reported. */
          indexed?: string | null;
          /** Original post URL, null when the product withholds it for the plan. */
          postUrl?: string | null;
          /** Number of identities found in the source, reported by HaveIBeenRansom. */
          identitiesFound?: number | null;
        }>;
        /** Lookup status of each DarkEye product. */
        products: Array<{
          /** DarkEye product that returned the record. */
          product?: "HaveIBeenRansom" | "Breach House";
          /** ok when it answered, skipped when it has no API key, failed when the lookup failed. */
          status?: "ok" | "skipped" | "failed";
          /** Whether the product had more matches than were returned. */
          truncated?: boolean;
          /** Why the lookup failed. */
          error?: string | null;
        }>;
      };
    };
  }
}
