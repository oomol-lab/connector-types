import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** List automated AI crawlers, AI assistants, AI agents, and other bots reading an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_ai_readers": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /**
         * Named period (today, yesterday, month, year, realtime) or day count ending today (such as 7d, 30d, 90d). Use realtime for the last 30 minutes. Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         * @example "realtime"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
      };
      output: {
        /** Automated clients that read the site. */
        data: Array<Record<string, unknown>>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get top dimension values (pages, sources, channels, campaigns, geographies, devices, AI agents, custom events, or traffic quality) for an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_breakdown": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /** Dimension to group by. */
        dim: "source" | "channel" | "campaign" | "utm_source" | "utm_medium" | "utm_content" | "utm_term" | "page" | "entry_page" | "exit_page" | "country" | "region" | "city" | "device" | "browser" | "browser_version" | "os" | "os_version" | "agent" | "event" | "prop_key" | "quality";
        /**
         * Named period (today, yesterday, month, year, realtime) or day count ending today (such as 7d, 30d, 90d). Use realtime for the last 30 minutes. Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         * @example "realtime"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
        /**
         * Custom event property name when breaking down dim=prop_key.
         * @minLength 1
         * @pattern \S
         */
        propKey?: string;
        /**
         * Maximum rows to return (1 to 1000, default 100).
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * Number of rows to skip for pagination.
         * @minimum 0
         */
        offset?: number;
        /**
         * Substring filter applied to dimension values.
         * @minLength 1
         * @pattern \S
         */
        search?: string;
        /** Sort metric for returned rows. */
        orderBy?: "visitors" | "pageviews" | "aiVisits";
      };
      output: {
        /** Dimension breakdown rows ordered descending by the selected metric. */
        data: Array<{
          /** Dimension value. */
          key?: string;
          /** Unique human visitors. */
          visitors?: number;
          /** Human page views. */
          pageviews?: number;
          /** AI client requests. */
          aiVisits?: number;
          /** First-touch attributed revenue in US dollars (available for source, channel, landing page, and country). */
          revenueUsd?: number | null;
          [key: string]: unknown;
        }>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get archived Cloudflare edge traffic, cache hit ratio, non-JS AI crawlers, and 4xx/5xx error paths for an A7s Analytics (A7s.ai) site with Cloudflare connected. */
    "a7s_analytics.get_cloudflare": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /** Cloudflare edge report view (defaults to summary). */
        view?: "summary" | "timeseries" | "crawlers" | "paths";
        /** Path category filter when view is paths. */
        kind?: "ai_crawl" | "error_4xx" | "error_5xx";
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /**
         * Maximum rows to return (1 to 1000).
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
      };
      output: {
        /** Cloudflare edge data shaped according to the selected view. */
        data: Record<string, unknown> | Array<Record<string, unknown>>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get Google Search Console organic search metrics, top queries, landing pages joined with A7s Analytics (A7s.ai) traffic and revenue, and automated SEO opportunity radars. */
    "a7s_analytics.get_gsc": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /** Google Search Console report view (defaults to summary). */
        view?: "summary" | "timeseries" | "queries" | "pages" | "countries" | "devices" | "opportunities";
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /**
         * Maximum rows to return (1 to 1000).
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * Number of rows to skip for pagination.
         * @minimum 0
         */
        offset?: number;
        /**
         * Substring filter for queries or pages.
         * @minLength 1
         * @pattern \S
         */
        search?: string;
        /**
         * Filter queries to a specific page path when view is queries.
         * @minLength 1
         * @pattern \S
         */
        page?: string;
        /** Sort metric for returned rows. */
        orderBy?: "clicks" | "impressions" | "ctr" | "position";
      };
      output: {
        /** Google Search Console data shaped according to the selected view. */
        data: Record<string, unknown> | Array<Record<string, unknown>>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get human visitors and AI clients active in the last 5 minutes plus minute-by-minute activity for the last 30 minutes on an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_realtime": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
      };
      output: {
        /** Active 5-minute counts and 30-minute minute-by-minute activity. */
        data: Record<string, unknown>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get net attributed revenue, orders, and refunds grouped by first-touch source, channel, landing page, or country for an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_revenue": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /** First-touch attribution dimension (defaults to source). */
        by?: "source" | "channel" | "page" | "country";
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
      };
      output: {
        /** Revenue attribution rows. */
        data: Array<Record<string, unknown>>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get human session quality metrics (visits, views per visit, bounce rate, average duration, and engagement) with comparison period for an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_sessions": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Comparison period mode: previous (equal-length prior period, default), dow (same day of week shifted in 7-day multiples), or yoy (same calendar dates one year earlier). */
        compare?: "previous" | "dow" | "yoy";
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
      };
      output: {
        /** Session quality metrics with comparison values, or null when the range falls outside raw event retention. */
        data: Record<string, unknown> | null;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get time-bucketed human and AI traffic series for an A7s Analytics (A7s.ai) site at hourly, daily, weekly, or monthly intervals. */
    "a7s_analytics.get_timeseries": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Human series metric (defaults to visitors). */
        metric?: "visitors" | "pageviews" | "events" | "aiReferredVisitors" | "revenueUsd";
        /** Bucket interval: hour (up to 31 days), day (up to 1100 days), week, or month. */
        interval?: "hour" | "day" | "week" | "month";
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
      };
      output: {
        /** Ordered time buckets. */
        data: Array<{
          /** Bucket timestamp or date label. */
          t?: string;
          /** Human series value for the bucket. */
          human?: number | null;
          /** AI visits for the bucket. */
          ai?: number | null;
          [key: string]: unknown;
        }>;
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get headline visitors, page views, AI visits, AI share, AI-referred visitors, and net revenue with prior-period comparison for an A7s Analytics (A7s.ai) site. */
    "a7s_analytics.get_top_stats": {
      input: {
        /**
         * Site identifier returned by list_sites (for example st_4f9k2m).
         * @minLength 1
         * @pattern \S
         * @example "st_4f9k2m"
         */
        site_id: string;
        /**
         * Named period (today, yesterday, month, year) or day count ending today (such as 7d, 30d, 90d). Defaults to 30d when from and to are omitted.
         * @minLength 1
         * @pattern \S
         * @example "7d"
         * @example "30d"
         */
        period?: string;
        /**
         * Inclusive start date in the site's time zone (YYYY-MM-DD). Provide together with to.
         * @format date
         */
        from?: string;
        /**
         * Inclusive end date in the site's time zone (YYYY-MM-DD), at most 3660 days after from. Provide together with from.
         * @format date
         */
        to?: string;
        /** Comparison period mode: previous (equal-length prior period, default), dow (same day of week shifted in 7-day multiples), or yoy (same calendar dates one year earlier). */
        compare?: "previous" | "dow" | "yoy";
        /** Traffic lens: all (people and AI, default), human (people only), or ai (AI clients only). */
        lens?: "all" | "human" | "ai";
        /** Filter expressions in dimension:operator:value form (operators: is, is_not, contains, is_not_contains), sent as repeated filter query parameters. */
        filters?: Array<string>;
      };
      output: {
        /** Headline totals and comparison period totals. */
        data: {
          /** Unique human visitors. */
          visitors?: number;
          /** Human page views. */
          pageviews?: number;
          /** Requests from AI crawlers, assistants, and agents. */
          aiVisits?: number;
          /** Ratio of AI visits to combined human page views and AI visits (0 to 1). */
          aiShare?: number;
          /** Unique human visitors referred by AI assistants. */
          aiReferredVisitors?: number;
          /** Net attributed revenue in US dollars, or null when hidden or unavailable. */
          revenueUsd?: number | null;
          /** Headline human, AI, and revenue totals. */
          previous?: {
            /** Unique human visitors. */
            visitors?: number;
            /** Human page views. */
            pageviews?: number;
            /** Requests from AI crawlers, assistants, and agents. */
            aiVisits?: number;
            /** Ratio of AI visits to combined human page views and AI visits (0 to 1). */
            aiShare?: number;
            /** Unique human visitors referred by AI assistants. */
            aiReferredVisitors?: number;
            /** Net attributed revenue in US dollars, or null when hidden or unavailable. */
            revenueUsd?: number | null;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        };
        /** Query metadata describing the evaluated range and backing data source. */
        meta?: {
          /** Site identifier. */
          siteId?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Inclusive local date range. */
          range?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          };
          /** Inclusive local date range. */
          previousRange?: {
            /** Range start date (YYYY-MM-DD). */
            from?: string;
            /** Range end date (YYYY-MM-DD). */
            to?: string;
            /** Local cutoff timestamp when comparing an in-progress period. */
            until?: string;
            [key: string]: unknown;
          } | null;
          /** Whether the range fell back to daily totals only. */
          dailyOnly?: boolean;
          /** Backing data source for the query. */
          source?: "events" | "daily";
          /** Earliest local date (YYYY-MM-DD) with complete raw events, or null. */
          rawFrom?: string | null;
          /** Reason daily totals were used when source is daily. */
          dailyReason?: "retention" | "pre_live" | "long_range";
          /** Whether revenue data is available and visible to this credential. */
          hasRevenue?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List all sites accessible to the connected A7s Analytics (A7s.ai) workspace API key. */
    "a7s_analytics.list_sites": {
      input: Record<string, never>;
      output: {
        /** Workspace sites. */
        data: Array<{
          /**
           * Site identifier used in statistics queries.
           * @minLength 1
           */
          id: string;
          /** Tracked site domain. */
          domain?: string;
          /** Display name of the site. */
          name?: string;
          /** Site IANA time zone. */
          timezone?: string;
          /** Workspace identifier owning the site. */
          workspaceId?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
