import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Check the SerpWiz account's remaining query balance, free allowance, plan and rate limit. Free. */
    "serpwiz.get_account": {
      input: Record<string, never>;
      output: Record<string, unknown>;
    };
    /** Find businesses and places on Google Maps: name, category, address, coordinates, rating, review count, phone, website and hours, with optional reviews and popular times. Up to 200 places cost one SerpWiz query. */
    "serpwiz.google_maps_search": {
      input: Record<string, unknown>;
      output: {
        /** Places in result order, each with title, address, location, rating, reviewsCount, phone, website and placeId. */
        results: Array<Record<string, unknown>>;
      };
    };
    /** Run a live Google web search and return organic results, ads, top stories, the knowledge panel and related searches. Costs one SerpWiz query. */
    "serpwiz.google_search": {
      input: {
        /**
         * Search terms, as typed into Google.
         * @minLength 1
         */
        q: string;
        /**
         * Two-letter country code to search from, such as us or de.
         * @minLength 1
         */
        gl?: string;
        /**
         * Interface language code, such as en or es.
         * @minLength 1
         */
        hl?: string;
        /**
         * Results page to return, 10 results per page. Each page is billed as one query.
         * @minimum 1
         * @maximum 100
         */
        page?: number;
        /**
         * Time filter: qdr:h, qdr:d, qdr:w, qdr:m or qdr:y for the past hour to year, or li:1 for verbatim.
         * @minLength 1
         */
        tbs?: string;
      };
      output: {
        /** The query as Google understood it. */
        search_term?: string;
        /** Organic results in page order, each with position, title, url, description and an optional date. */
        results: Array<Record<string, unknown>>;
        /** Paid results, when Google shows them. */
        ads?: Array<Record<string, unknown>>;
        /** News carousel items, when present. */
        top_stories?: Array<Record<string, unknown>>;
        /** Entity panel; fields are empty strings when the page has no panel. */
        knowledge_panel?: Record<string, unknown>;
        /** Related searches, People Also Ask questions and any spelling suggestion. */
        related_keywords?: Record<string, unknown>;
        /** Value to pass as page for the next page; absent on the last page. */
        next_page?: number;
        /** Zero-based offset of the next page's first result; absent on the last page. */
        next_start?: number;
        [key: string]: unknown;
      };
    };
  }
}
