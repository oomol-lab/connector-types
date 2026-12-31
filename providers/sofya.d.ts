import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Read one URL with Sofya and answer a prompt about it, such as a price, a specification or a summary of one section. Returns the answer as text. */
    "sofya.extract": {
      input: {
        /**
         * The webpage or document URL to read.
         * @format uri
         */
        url: string;
        /**
         * What to extract from the page, such as: list all pricing tiers with features.
         * @minLength 1
         * @maxLength 4096
         */
        prompt: string;
      };
      output: {
        /** The answer to the prompt. Empty when usage.low_content is true. */
        content: string;
        /** The URL that was read. */
        url: string;
        /** Credits charged for this request. */
        credits_used: number;
        /** Credits left on the account after this request. */
        credits_remaining: number;
        /** Usage details for the extraction. */
        usage: {
          /** Model input tokens. */
          input_tokens: number;
          /** Model output tokens. */
          output_tokens: number;
          /** Characters of page text the model received. */
          content_chars: number;
          /** True when the page had almost no readable text, so no answer was written and only the page fetch was charged. */
          low_content: boolean;
          [key: string]: unknown;
        };
        /** Set when there is no answer: says why and what was charged. */
        notice: string | null;
        [key: string]: unknown;
      };
    };
    /** Read up to 10 URLs with Sofya and return each as clean Markdown. Works for webpages and documents such as PDF, Word, Excel and PowerPoint files. */
    "sofya.fetch": {
      input: {
        /**
         * URLs to read.
         * @minItems 1
         * @maxItems 10
         */
        urls: Array<string>;
        /** Also return the raw HTML source of each page; defaults to false. */
        include_raw_html?: boolean;
      };
      output: {
        /** One entry per requested URL, including the ones that failed. */
        results: Array<{
          /** Page title. */
          title: string;
          /** Requested URL. */
          url: string;
          /** Page content as Markdown. Empty when the fetch failed. */
          content: string;
          /** Raw HTML source when include_raw_html is set and the source is HTML. */
          raw_html: string | null;
          /** Publication time of the page, when known. */
          published_time: string | null;
          /** Whether the page was read. Failed URLs are not charged. */
          success: boolean;
          /** Why the page could not be read, as a sentence, when success is false. */
          error: string | null;
          /** Stable code for a failed read, such as http_4xx, blocked_by_robots or timeout. Branch on this rather than on error. */
          reason: string | null;
          /** HTTP status the site answered with, when there was one. */
          status: number | null;
          /** What robots.txt said for this URL: allowed, disallowed or unreachable. */
          robots: string | null;
          /** True when under 300 characters of readable text came back; the page may need JavaScript, sit behind a login, or be image-only. */
          low_content: boolean;
          /** Explains a low_content result. */
          notice: string | null;
          [key: string]: unknown;
        }>;
        /** Credits charged for this request. */
        credits_used: number;
        /** Credits left on the account after this request. */
        credits_remaining: number;
        [key: string]: unknown;
      };
    };
    /** Research a question with Sofya: it runs several searches, reads the sources and returns a Markdown report with citations. Takes up to about a minute and costs more than a search. */
    "sofya.research": {
      input: {
        /**
         * The research question or topic.
         * @minLength 1
         * @maxLength 4096
         */
        query: string;
        /** Search general web pages (default) or news articles with publication dates. */
        topic?: "general" | "news";
        /**
         * Only return results from this period: day, week, month, year, or a date range written as YYYY-MM-DD:YYYY-MM-DD.
         * @minLength 1
         * @pattern ^(day|week|month|year|\d{4}-\d{2}-\d{2}:\d{4}-\d{2}-\d{2})$
         */
        freshness?: string;
        /**
         * Maximum number of sources to use; defaults to 20.
         * @minimum 5
         * @maximum 30
         */
        max_sources?: number;
      };
      output: {
        /** The research question. */
        query: string;
        /** The report as Markdown, with citations. */
        report: string;
        /** Sources the report draws on. */
        sources: Array<{
          /** Source title. */
          title: string;
          /** Source URL. */
          url: string;
          /** Whether the full page was read rather than only its snippet. */
          fetched: boolean;
          /** Publication date as YYYY-MM-DD, when known. */
          published_date: string | null;
          [key: string]: unknown;
        }>;
        /** The searches that were run. */
        sub_queries: Array<string>;
        /** Credits charged for this request. */
        credits_used: number;
        /** Credits left on the account after this request. */
        credits_remaining: number;
        /** Token counts for the report. */
        usage: {
          /** Model input tokens. */
          input_tokens?: number;
          /** Model output tokens. */
          output_tokens?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Search the web with Sofya and return ranked results with a snippet of each page, optionally with the page text and a written answer. */
    "sofya.search": {
      input: {
        /**
         * The search query.
         * @minLength 1
         * @maxLength 2048
         */
        query: string;
        /** snippets (default) returns the passages of each result page that match the query; basic also returns the page text and costs more. */
        search_depth?: "snippets" | "basic";
        /**
         * Maximum number of results; defaults to 10.
         * @minimum 1
         * @maximum 20
         */
        max_results?: number;
        /** Also write an answer to the query from the results. Costs extra credits. */
        include_answer?: boolean;
        /**
         * Only return results from these domains.
         * @maxItems 10
         */
        include_domains?: Array<string>;
        /**
         * Exclude results from these domains.
         * @maxItems 10
         */
        exclude_domains?: Array<string>;
        /** Search general web pages (default) or news articles with publication dates. */
        topic?: "general" | "news";
        /**
         * Only return results from this period: day, week, month, year, or a date range written as YYYY-MM-DD:YYYY-MM-DD.
         * @minLength 1
         * @pattern ^(day|week|month|year|\d{4}-\d{2}-\d{2}:\d{4}-\d{2}-\d{2})$
         */
        freshness?: string;
      };
      output: {
        /** The query that was run, including any site: operators added from the domain filters. */
        query: string;
        /** The written answer when include_answer is set, otherwise null. */
        answer: string | null;
        /** Ranked web results. */
        results: Array<{
          /** Page title. */
          title: string;
          /** Page URL. */
          url: string;
          /** Page text when fetched is true, otherwise the result snippet. */
          content: string;
          /** The result snippet. */
          description: string | null;
          /** Whether content holds the page text rather than the snippet. */
          fetched: boolean;
          /** When the page text in content was read, in UTC. Null when content is the snippet or the time is unknown. */
          content_fetched_at?: string | null;
          /** Publication date as YYYY-MM-DD, when known. */
          published_date: string | null;
          /** Links listed under the result, when it has any. */
          sublinks?: Array<{
            /** Link title. */
            title?: string | null;
            /** Link description. */
            description?: string | null;
            /** Link URL. */
            url?: string | null;
            [key: string]: unknown;
          }>;
          /** Structured facts shown with the result, when it has any. */
          table?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** The search depth that was used. */
        search_depth: string;
        /** The topic that was searched. */
        topic: string;
        /** Time the search took in milliseconds. */
        elapsed_ms: number | null;
        /** Credits charged for this request. */
        credits_used: number;
        /** Credits left on the account after this request. */
        credits_remaining: number;
        /** The spelling-corrected query, when a correction was applied. */
        altered_query: string | null;
        /** Set when the query matched nothing and was retried once without its site: operator or quotes; the results answer this looser query. */
        relaxed_query: string | null;
        [key: string]: unknown;
      };
    };
  }
}
