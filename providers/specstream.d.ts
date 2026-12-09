import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Read the content of up to 20 webpages with SpecStream as Markdown, plain text, or HTML. */
    "specstream.extract": {
      input: {
        /**
         * Webpage URLs to read.
         * @minItems 1
         * @maxItems 20
         */
        urls: Array<string>;
        /** Content format; defaults to markdown. */
        format?: "markdown" | "text" | "html";
      };
      output: {
        /** Pages that were read successfully. */
        results: Array<{
          /** Requested URL. */
          url?: string;
          /** URL after redirects. */
          final_url?: string;
          /** Page title. */
          title?: string;
          /** Page content in the requested format. */
          text?: string;
          /** Whether the page content was truncated; null when not reported. */
          text_truncated?: boolean | null;
          /** Publication date, when SpecStream can determine it. */
          published?: string | null;
          [key: string]: unknown;
        }>;
        /** Pages that could not be read. */
        failed_results: Array<{
          /** Requested URL. */
          url?: string;
          /** SpecStream status, such as blocked, not_found, empty, unsupported, invalid_url, or failed. */
          status?: string;
          /** Why the page could not be read. */
          reason?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Search the web with SpecStream and return ranked sources with snippets and publication dates. */
    "specstream.search": {
      input: {
        /**
         * The search query.
         * @minLength 1
         * @maxLength 2000
         */
        query: string;
        /**
         * Maximum number of results; defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        max_results?: number;
        /** Search speed: fast for quick, lower-cost results (default), or default for broader retrieval. */
        speed?: "fast" | "default";
        /**
         * Only return results from these domains.
         * @minItems 1
         * @maxItems 20
         */
        include_domains?: Array<string>;
        /**
         * Exclude results from these domains.
         * @minItems 1
         * @maxItems 20
         */
        exclude_domains?: Array<string>;
        /**
         * Two-letter country code used to localize results, such as us or de.
         * @minLength 2
         * @maxLength 2
         */
        country?: string;
        /**
         * Two-letter language code for results, such as en or fr.
         * @minLength 2
         * @maxLength 2
         */
        language?: string;
        /** Search recent news instead of the general web. */
        news?: boolean;
      };
      output: {
        /** The searched query. */
        query: string;
        /** Ranked web results. */
        results: Array<{
          /** Page URL. */
          url?: string;
          /** Page title. */
          title?: string;
          /** Relevant page excerpt. */
          snippet?: string;
          /** Publication date, when SpecStream can determine it. */
          published?: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
