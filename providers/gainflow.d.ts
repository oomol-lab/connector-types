import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Start watching a page on a schedule. Changes can be read with list_monitor_events, or sent to a webhook or destination already set up in the Gainflow account. Uses credits on every check until it is paused or deleted. */
    "gainflow.create_monitor": {
      input: {
        /**
         * The public page URL.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * What to watch and when to alert, in plain language, such as `Alert when the Pro plan price changes`. Gainflow picks the page elements itself when `parts` is omitted.
         * @minLength 1
         * @maxLength 1000
         */
        prompt?: string;
        /**
         * A name for the monitor.
         * @minLength 1
         * @maxLength 120
         */
        name?: string;
        /**
         * Seconds between checks, from 5 minutes to 7 days. Shorter intervals use more credits.
         * @minimum 300
         * @maximum 604800
         */
        interval_sec?: number;
        /**
         * Exact page elements to watch, instead of letting Gainflow pick them.
         * @minItems 1
         * @maxItems 30
         */
        parts?: Array<{
          /**
           * A stable key for the element, such as `pro_price`.
           * @minLength 1
           * @maxLength 64
           * @pattern ^[a-zA-Z0-9._-]+$
           */
          key: string;
          /**
           * The name shown in alerts.
           * @minLength 1
           * @maxLength 120
           */
          label: string;
          /**
           * The CSS selector of the element.
           * @minLength 1
           * @maxLength 512
           */
          selector: string;
          /** Whether a change of this element sends an alert. Defaults to true. */
          alert?: boolean;
        }>;
        /** Which kind of change sends an alert. */
        when?: "any_change" | "number_up" | "number_down" | "appears" | "disappears";
        /** Alert only when a watched number crosses this value. */
        threshold?: {
          /** How to compare the watched number with `value`. */
          op: "lt" | "lte" | "gt" | "gte";
          /** The value to compare with. */
          value: number;
          /**
           * The watched part to compare. Needed when the monitor watches more than one.
           * @minLength 1
           * @maxLength 64
           */
          part_key?: string;
          /**
           * The expected currency, such as `USD`.
           * @minLength 1
           * @maxLength 16
           */
          currency?: string;
        };
        /**
         * Two-letter country code to read the page from, such as `US` or `DE`.
         * @pattern ^[A-Z]{2}$
         */
        country?: string;
        /**
         * The ID of a webhook from the Gainflow account that receives the changes.
         * @format uuid
         */
        webhook_id?: string;
        /**
         * IDs of alert destinations from the Gainflow account, such as an email address or a Slack channel.
         * @maxItems 5
         */
        destination_ids?: Array<string>;
      };
      output: {
        /** The monitor ID. */
        id: string;
        /** The monitor name. */
        name: string | null;
        /** The watched page. */
        url: string;
        /** `active` or `paused`. */
        status: string;
        /** Whether the first version of the page is `pending`, `ready` or `failed`. */
        baseline_status: string;
        /** Seconds between checks. */
        interval_sec: number;
        /** The plain-language alert instructions. */
        prompt: string | null;
        /** When the page was last checked. */
        last_checked_at: string | null;
        /** When the next check is due. */
        next_run_at: string;
        /** When the monitor was created. */
        created_at: string;
        /** Expected credits per month at this interval. */
        estimated_credits_per_month?: number;
        /** The values the monitor currently sees, or null before the first check. */
        observed: {
          /** The watched values. */
          values?: Array<{
            /** The value key. */
            key: string;
            /** The value name. */
            label: string;
            /** The value as shown on the page. */
            value: string;
            [key: string]: unknown;
          }>;
          /** A short excerpt of the page text when no single values are watched. */
          text_preview?: string | null;
          [key: string]: unknown;
        } | null;
        [key: string]: unknown;
      };
    };
    /** Delete a monitor together with its recorded changes. This cannot be undone. */
    "gainflow.delete_monitor": {
      input: {
        /**
         * The monitor ID.
         * @format uuid
         */
        monitor_id: string;
      };
      output: {
        /** Whether the monitor was deleted. */
        deleted: boolean;
        /** The monitor ID. */
        monitor_id: string;
        [key: string]: unknown;
      };
    };
    /** Show the plan and the credits left on the Gainflow account. Free. */
    "gainflow.get_account_balance": {
      input: Record<string, never>;
      output: {
        /** The account ID. */
        account_id: string;
        /** The current plan. */
        plan: string;
        /** `active` or `suspended`. */
        status: string;
        /** Credits that can be spent now. */
        available_credits: number;
        /** Credits held for running jobs. */
        reserved_credits: number;
        [key: string]: unknown;
      };
    };
    /** Get one monitor with its status and the values it last saw. */
    "gainflow.get_monitor": {
      input: {
        /**
         * The monitor ID.
         * @format uuid
         */
        monitor_id: string;
      };
      output: {
        /** The monitor ID. */
        id: string;
        /** The monitor name. */
        name: string | null;
        /** The watched page. */
        url: string;
        /** `active` or `paused`. */
        status: string;
        /** Whether the first version of the page is `pending`, `ready` or `failed`. */
        baseline_status: string;
        /** Seconds between checks. */
        interval_sec: number;
        /** The plain-language alert instructions. */
        prompt: string | null;
        /** When the page was last checked. */
        last_checked_at: string | null;
        /** When the next check is due. */
        next_run_at: string;
        /** When the monitor was created. */
        created_at: string;
        /** Expected credits per month at this interval. */
        estimated_credits_per_month?: number;
        /** The values the monitor currently sees, or null before the first check. */
        observed: {
          /** The watched values. */
          values?: Array<{
            /** The value key. */
            key: string;
            /** The value name. */
            label: string;
            /** The value as shown on the page. */
            value: string;
            [key: string]: unknown;
          }>;
          /** A short excerpt of the page text when no single values are watched. */
          text_preview?: string | null;
          [key: string]: unknown;
        } | null;
        [key: string]: unknown;
      };
    };
    /** List what a monitor recorded, newest first: the first version, each change and failed checks. */
    "gainflow.list_monitor_events": {
      input: {
        /**
         * The monitor ID.
         * @format uuid
         */
        monitor_id: string;
        /**
         * Items per page. Defaults to 50.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * The `next_cursor` value from the previous page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The events. */
        data: Array<{
          /** The event ID. */
          id: string;
          /** `baseline`, `changed`, `part_missing`, `healed` or `error`. */
          change_type: string;
          /** What changed. */
          diff_summary: Record<string, unknown> | null;
          /** Keys of the values that changed. */
          changed?: Array<string>;
          /** When the event was recorded. */
          created_at: string;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** The cursor of the next page, or null. */
        next_cursor: string | null;
      };
    };
    /** List the monitors in the Gainflow account. */
    "gainflow.list_monitors": {
      input: {
        /**
         * Items per page. Defaults to 50.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * The `next_cursor` value from the previous page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The monitors. */
        data: Array<{
          /** The monitor ID. */
          id: string;
          /** The monitor name. */
          name: string | null;
          /** The watched page. */
          url: string;
          /** `active` or `paused`. */
          status: string;
          /** Whether the first version of the page is `pending`, `ready` or `failed`. */
          baseline_status: string;
          /** Seconds between checks. */
          interval_sec: number;
          /** The plain-language alert instructions. */
          prompt: string | null;
          /** When the page was last checked. */
          last_checked_at: string | null;
          /** When the next check is due. */
          next_run_at: string;
          /** When the monitor was created. */
          created_at: string;
          /** Expected credits per month at this interval. */
          estimated_credits_per_month?: number;
          /** The values the monitor currently sees, or null before the first check. */
          observed: {
            /** The watched values. */
            values?: Array<{
              /** The value key. */
              key: string;
              /** The value name. */
              label: string;
              /** The value as shown on the page. */
              value: string;
              [key: string]: unknown;
            }>;
            /** A short excerpt of the page text when no single values are watched. */
            text_preview?: string | null;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** The cursor of the next page, or null. */
        next_cursor: string | null;
      };
    };
    /** Get a company's logos, colors, fonts, social links and company details from its domain, website or work email, with an optional business check that adds industry codes, policies and sanctions screening. */
    "gainflow.lookup_brand": {
      input: Record<string, unknown>;
      output: {
        /** The brand profile. */
        data: {
          /** The company domain. */
          domain: string;
          /** The page the profile was read from. */
          url: string;
          /** The company name. */
          name: string | null;
          /** A short description. */
          description: string | null;
          /** Logos and icons. */
          logos: Array<{
            /** The image URL. */
            url: string;
            /** `logo`, `icon` or `og_image`. */
            type: string;
            /** The background the logo is made for. */
            mode?: string;
            [key: string]: unknown;
          }>;
          /** Brand colors. */
          colors: Array<{
            /** The HEX value. */
            hex: string;
            /** `primary`, `accent`, `background` or `detected`. */
            role: string;
            [key: string]: unknown;
          }>;
          /** Fonts used on the website. */
          fonts: Array<{
            /** The font family. */
            family: string;
            [key: string]: unknown;
          }>;
          /** Social profile URLs by network. */
          social_links: Record<string, string>;
          /** The legal name, founding year, city and country, when found. */
          company?: Record<string, unknown>;
          /** Design tokens, when `styleguide` is included. */
          styleguide?: Record<string, unknown>;
          /** The business check, when `kyb` is included. */
          kyb?: Record<string, unknown> | null;
          [key: string]: unknown;
        };
        /** Request details, including the credits it used. */
        meta: {
          /** The Gainflow request ID. */
          request_id?: string;
          /** When the data was read. */
          fetched_at?: string;
          /** Whether the data came from the cache. */
          cached?: boolean;
          /** Credits charged for this request. */
          credits_used?: number;
          /** Credits left on the account. */
          credits_remaining?: number;
          [key: string]: unknown;
        };
      };
    };
    /** List the URLs of a website, found through its sitemaps and page links. */
    "gainflow.map_site": {
      input: {
        /**
         * The public page URL.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * Return only URLs that match these words.
         * @minLength 1
         * @maxLength 200
         */
        search?: string;
        /**
         * Maximum number of URLs. Defaults to 100.
         * @minimum 1
         * @maximum 5000
         */
        limit?: number;
        /** Also return URLs on subdomains. Defaults to false. */
        include_subdomains?: boolean;
      };
      output: {
        /** The site map. */
        data: {
          /** The requested URL. */
          url: string;
          /** The URLs found. */
          links: Array<{
            /** The link URL. */
            url: string;
            /** The link text. */
            text?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
        /** Request details, including the credits it used. */
        meta: {
          /** The Gainflow request ID. */
          request_id?: string;
          /** When the data was read. */
          fetched_at?: string;
          /** Whether the data came from the cache. */
          cached?: boolean;
          /** Credits charged for this request. */
          credits_used?: number;
          /** Credits left on the account. */
          credits_remaining?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Show what a monitor would watch on a page, the values it sees now, a sample alert and the monthly credits, without saving anything. */
    "gainflow.preview_monitor": {
      input: {
        /**
         * The public page URL.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * What to watch and when to alert, in plain language, such as `Alert when the Pro plan price changes`. Gainflow picks the page elements itself when `parts` is omitted.
         * @minLength 1
         * @maxLength 1000
         */
        prompt?: string;
        /**
         * A name for the monitor.
         * @minLength 1
         * @maxLength 120
         */
        name?: string;
        /**
         * Seconds between checks, from 5 minutes to 7 days. Shorter intervals use more credits.
         * @minimum 300
         * @maximum 604800
         */
        interval_sec?: number;
        /**
         * Exact page elements to watch, instead of letting Gainflow pick them.
         * @minItems 1
         * @maxItems 30
         */
        parts?: Array<{
          /**
           * A stable key for the element, such as `pro_price`.
           * @minLength 1
           * @maxLength 64
           * @pattern ^[a-zA-Z0-9._-]+$
           */
          key: string;
          /**
           * The name shown in alerts.
           * @minLength 1
           * @maxLength 120
           */
          label: string;
          /**
           * The CSS selector of the element.
           * @minLength 1
           * @maxLength 512
           */
          selector: string;
          /** Whether a change of this element sends an alert. Defaults to true. */
          alert?: boolean;
        }>;
        /** Which kind of change sends an alert. */
        when?: "any_change" | "number_up" | "number_down" | "appears" | "disappears";
        /** Alert only when a watched number crosses this value. */
        threshold?: {
          /** How to compare the watched number with `value`. */
          op: "lt" | "lte" | "gt" | "gte";
          /** The value to compare with. */
          value: number;
          /**
           * The watched part to compare. Needed when the monitor watches more than one.
           * @minLength 1
           * @maxLength 64
           */
          part_key?: string;
          /**
           * The expected currency, such as `USD`.
           * @minLength 1
           * @maxLength 16
           */
          currency?: string;
        };
        /**
         * Two-letter country code to read the page from, such as `US` or `DE`.
         * @pattern ^[A-Z]{2}$
         */
        country?: string;
      };
      output: {
        /** The requested page. */
        url: string;
        /** The page title. */
        title: string | null;
        /** The settings Gainflow would use. */
        proposed_monitor: Record<string, unknown>;
        /** The values on the page now. */
        observed: Record<string, unknown>;
        /** A sample alert. */
        example_alert: {
          /** The alert title. */
          subject: string;
          /** The alert text. */
          summary: string;
          [key: string]: unknown;
        };
        /** Things to check before saving. */
        warnings: Array<string>;
        /** Credits per check. */
        estimated_credits_per_check: number;
        /** Credits per month at this interval. */
        estimated_credits_per_month: number;
        [key: string]: unknown;
      };
    };
    /** Check a monitored page now instead of waiting for the next scheduled check. */
    "gainflow.run_monitor": {
      input: {
        /**
         * The monitor ID.
         * @format uuid
         */
        monitor_id: string;
      };
      output: {
        /** The monitor ID. */
        monitor_id: string;
        /** `queued`. */
        status: string;
        /** The time the check is recorded under. */
        slot_at: string;
        [key: string]: unknown;
      };
    };
    /** Read one web page or PDF as Markdown, HTML, links or images, or pull out chosen fields with a prompt or a JSON Schema. */
    "gainflow.scrape_url": {
      input: {
        /**
         * The public page URL.
         * @maxLength 2048
         * @format uri
         */
        url: string;
        /**
         * The outputs to return. Defaults to Markdown.
         * @minItems 1
         */
        formats?: Array<"markdown" | "html" | "links" | "images">;
        /** Leave out navigation, headers and footers. Defaults to true. */
        only_main_content?: boolean;
        /**
         * Cut the Markdown to about this many tokens, at the end of a paragraph or section.
         * @minimum 100
         * @maximum 200000
         */
        max_tokens?: number;
        /** Return structured fields in `data.extracted`. Costs extra credits. */
        extract?: Record<string, unknown>;
        /** Always render the page in a browser. By default Gainflow decides from the page. */
        render_js?: boolean;
        /**
         * Wait until this CSS selector appears before reading the page.
         * @minLength 1
         * @maxLength 256
         */
        wait_for_selector?: string;
        /**
         * Two-letter country code to read the page from, such as `US` or `DE`.
         * @pattern ^[A-Z]{2}$
         */
        country?: string;
        /**
         * Accept a cached copy up to this many seconds old. Defaults to 24 hours; 0 reads the live page.
         * @minimum 0
         * @maximum 604800
         */
        max_age_sec?: number;
        /**
         * Time limit for loading the page in milliseconds. Defaults to 15000.
         * @minimum 1000
         * @maximum 60000
         */
        timeout_ms?: number;
      };
      output: {
        /** The page. */
        data: {
          /** The requested URL. */
          url: string;
          /** The URL after redirects. */
          final_url: string;
          /** The page title. */
          title?: string;
          /** The page as Markdown. */
          markdown?: string;
          /** The page as cleaned HTML. */
          html?: string;
          /** Links on the page. */
          links?: Array<{
            /** The link URL. */
            url: string;
            /** The link text. */
            text?: string;
            [key: string]: unknown;
          }>;
          /** Images on the page. */
          images?: Array<{
            /** The image URL. */
            url: string;
            /** The alternative text. */
            alt?: string;
            [key: string]: unknown;
          }>;
          /** The fields requested with `extract`. */
          extracted?: unknown;
          [key: string]: unknown;
        };
        /** Request details, including the credits it used. */
        meta: {
          /** The Gainflow request ID. */
          request_id?: string;
          /** When the data was read. */
          fetched_at?: string;
          /** Whether the data came from the cache. */
          cached?: boolean;
          /** Credits charged for this request. */
          credits_used?: number;
          /** Credits left on the account. */
          credits_remaining?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Search the web and return pages with an excerpt that answers the query. */
    "gainflow.search_web": {
      input: {
        /**
         * The search query.
         * @minLength 1
         * @maxLength 500
         */
        query: string;
        /**
         * Number of results. Defaults to 5.
         * @minimum 1
         * @maximum 20
         */
        limit?: number;
        /**
         * Two-letter country code. Defaults to `US`.
         * @pattern ^[A-Z]{2}$
         */
        country?: string;
        /**
         * Two-letter language code, such as `en`.
         * @pattern ^[a-z]{2}$
         */
        language?: string;
        /**
         * Return only results from these domains.
         * @maxItems 20
         */
        include_domains?: Array<string>;
        /**
         * Leave out results from these domains.
         * @maxItems 20
         */
        exclude_domains?: Array<string>;
        /** Return only pages from this period. */
        freshness?: "day" | "week" | "month" | "year";
        /** Search one kind of source. */
        category?: "news" | "research" | "developer" | "pdf";
      };
      output: {
        /** The search results. */
        data: {
          /** The query. */
          query: string;
          /** Results, best first. */
          results: Array<{
            /** The rank, starting at 1. */
            position: number;
            /** The page title. */
            title: string;
            /** The page URL. */
            url: string;
            /** The matching excerpt as Markdown. */
            snippet: string;
            /** The publication date, when known. */
            published_at?: string | null;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
        /** Request details, including the credits it used. */
        meta: {
          /** The Gainflow request ID. */
          request_id?: string;
          /** When the data was read. */
          fetched_at?: string;
          /** Whether the data came from the cache. */
          cached?: boolean;
          /** Credits charged for this request. */
          credits_used?: number;
          /** Credits left on the account. */
          credits_remaining?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Pause, resume or rename a monitor, or change its schedule, alert rule or destinations. */
    "gainflow.update_monitor": {
      input: {
        /**
         * The monitor ID.
         * @format uuid
         */
        monitor_id: string;
        /** `paused` stops the checks, `active` resumes them. */
        status?: "active" | "paused";
        /**
         * The new name, or null to remove it.
         * @minLength 1
         * @maxLength 120
         */
        name?: string | null;
        /**
         * New alert instructions in plain language, or null to remove them.
         * @minLength 1
         * @maxLength 1000
         */
        prompt?: string | null;
        /**
         * Seconds between checks, from 5 minutes to 7 days. Shorter intervals use more credits.
         * @minimum 300
         * @maximum 604800
         */
        interval_sec?: number;
        /** Which kind of change sends an alert. */
        when?: "any_change" | "number_up" | "number_down" | "appears" | "disappears";
        /** A new alert threshold, or null to remove it. */
        threshold?: {
          /** How to compare the watched number with `value`. */
          op: "lt" | "lte" | "gt" | "gte";
          /** The value to compare with. */
          value: number;
          /**
           * The watched part to compare. Needed when the monitor watches more than one.
           * @minLength 1
           * @maxLength 64
           */
          part_key?: string;
          /**
           * The expected currency, such as `USD`.
           * @minLength 1
           * @maxLength 16
           */
          currency?: string;
        } | null;
        /**
         * The ID of a webhook from the Gainflow account, or null to detach the current one.
         * @format uuid
         */
        webhook_id?: string | null;
        /**
         * IDs of alert destinations from the Gainflow account, such as an email address or a Slack channel.
         * @maxItems 5
         */
        destination_ids?: Array<string>;
      };
      output: {
        /** The monitor ID. */
        id: string;
        /** The monitor name. */
        name: string | null;
        /** The watched page. */
        url: string;
        /** `active` or `paused`. */
        status: string;
        /** Whether the first version of the page is `pending`, `ready` or `failed`. */
        baseline_status: string;
        /** Seconds between checks. */
        interval_sec: number;
        /** The plain-language alert instructions. */
        prompt: string | null;
        /** When the page was last checked. */
        last_checked_at: string | null;
        /** When the next check is due. */
        next_run_at: string;
        /** When the monitor was created. */
        created_at: string;
        /** Expected credits per month at this interval. */
        estimated_credits_per_month?: number;
        /** The values the monitor currently sees, or null before the first check. */
        observed: {
          /** The watched values. */
          values?: Array<{
            /** The value key. */
            key: string;
            /** The value name. */
            label: string;
            /** The value as shown on the page. */
            value: string;
            [key: string]: unknown;
          }>;
          /** A short excerpt of the page text when no single values are watched. */
          text_preview?: string | null;
          [key: string]: unknown;
        } | null;
        [key: string]: unknown;
      };
    };
  }
}
