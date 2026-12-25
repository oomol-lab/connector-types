import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get one slot studio's profile: headquarters and offices, licensing jurisdiction, and counts of slots, news, and open jobs. */
    "igaming_tools.get_provider": {
      input: {
        /**
         * Studio slug from list_providers.
         * @minLength 1
         */
        slug: string;
      };
      output: {
        /** The studio profile. */
        provider: {
          /** Studio slug. */
          slug?: string;
          /** Studio name. */
          name?: string;
          /** Short description. */
          tagline?: string | null;
          /** Country, licensing jurisdiction, and founding year. */
          firmographics?: Record<string, unknown>;
          /** Headquarters and offices. */
          company?: Record<string, unknown>;
          /** Numbers of slots, news articles, jobs, and team members. */
          counts?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
    };
    /** Get one slot's full record: its RTP versions, volatility, max win, bet limits, bonus buy options and costs, features, and themes. */
    "igaming_tools.get_slot": {
      input: {
        /**
         * Slot slug from search_slots.
         * @minLength 1
         */
        slug: string;
      };
      output: {
        /** The slot record. */
        slot: {
          /** Slot slug. */
          slug?: string;
          /** Slot name. */
          name?: string;
          /** Studio that publishes the slot. */
          provider?: {
            /** Slug used in request filters and detail lookups. */
            slug?: string;
            /** Display name. */
            name?: string;
            [key: string]: unknown;
          };
          /** Default RTP percentage as a decimal string. */
          rtp_default?: string | null;
          /** RTP versions an operator can choose from. */
          rtp_variants?: Array<{
            /** RTP percentage. */
            rtp?: string;
            /** Whether this is the default version. */
            is_default?: boolean;
            [key: string]: unknown;
          }>;
          /** Bonus buy options with their cost as a stake multiple. */
          bonus_buys?: Array<{
            /** Option name. */
            label?: string;
            /** Cost as a stake multiple. */
            cost?: string;
            /** What the purchase triggers. */
            effect?: string;
            /** Whether this is the default option. */
            is_default?: boolean;
            [key: string]: unknown;
          }>;
          /** Game features. */
          features?: Array<{
            /** Slug used in request filters and detail lookups. */
            slug?: string;
            /** Display name. */
            name?: string;
            [key: string]: unknown;
          }>;
          /** Game themes. */
          themes?: Array<{
            /** Slug used in request filters and detail lookups. */
            slug?: string;
            /** Display name. */
            name?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** List industry news from studio and regulator websites, newest first, optionally for one studio or regulator. */
    "igaming_tools.list_news": {
      input: {
        /**
         * Studio or regulator slug from list_providers or list_regulators.
         * @minLength 1
         */
        brand_slug?: string;
        /**
         * ISO 639-1 language of the original article.
         * @pattern ^[a-z]{2}$
         */
        language?: string;
        /**
         * Earliest publication time, inclusive.
         * @format date-time
         */
        published_after?: string;
        /**
         * Latest publication time, exclusive.
         * @format date-time
         */
        published_before?: string;
        /**
         * Number of results per page.
         * @minimum 1
         * @maximum 100
         */
        page_size?: number;
        /**
         * Opaque cursor from a previous response's nextCursor. Repeat the same filters and ordering on subsequent pages.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Matching articles. */
        articles: Array<{
          /** Article ID. */
          id?: string;
          /** Article title in English. */
          title_en?: string | null;
          /** Publication time in ISO 8601 format. */
          published_at?: string | null;
          /** ISO 639-1 language of the original article. */
          language?: string | null;
          /** Studio or regulator the article is about. */
          brand?: {
            /** Slug used in request filters and detail lookups. */
            slug?: string;
            /** Display name. */
            name?: string;
            [key: string]: unknown;
          } | null;
          /** Website that published the article. */
          host?: string | null;
          /** Link to the original article. */
          url?: string | null;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page, or null on the last page. */
        nextCursor: string | null;
      };
    };
    /** List slot studios, optionally filtered by name or country. */
    "igaming_tools.list_providers": {
      input: {
        /**
         * Substring of the studio name or one of its aliases.
         * @minLength 1
         */
        search?: string;
        /**
         * Country name, matched exactly.
         * @minLength 1
         */
        country?: string;
        /**
         * Number of results per page.
         * @minimum 1
         * @maximum 100
         */
        page_size?: number;
        /**
         * Opaque cursor from a previous response's nextCursor. Repeat the same filters and ordering on subsequent pages.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Matching studios. */
        providers: Array<{
          /** Slug for detail lookups and news filters. */
          slug?: string;
          /** Brand kind, such as slot_provider or regulator. */
          kind?: string | null;
          /** Display name. */
          name?: string;
          /** Other names the brand is known by. */
          aliases?: Array<string>;
          /** Number of news articles linked to the brand. */
          news_count?: number | null;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page, or null on the last page. */
        nextCursor: string | null;
      };
    };
    /** List gambling regulators, such as the Malta Gaming Authority or the UK Gambling Commission. */
    "igaming_tools.list_regulators": {
      input: {
        /**
         * Substring of the regulator name or one of its aliases.
         * @minLength 1
         */
        search?: string;
        /**
         * Country name, matched exactly.
         * @minLength 1
         */
        country?: string;
        /**
         * Number of results per page.
         * @minimum 1
         * @maximum 100
         */
        page_size?: number;
        /**
         * Opaque cursor from a previous response's nextCursor. Repeat the same filters and ordering on subsequent pages.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Matching regulators. */
        regulators: Array<{
          /** Slug for detail lookups and news filters. */
          slug?: string;
          /** Brand kind, such as slot_provider or regulator. */
          kind?: string | null;
          /** Display name. */
          name?: string;
          /** Other names the brand is known by. */
          aliases?: Array<string>;
          /** Number of news articles linked to the brand. */
          news_count?: number | null;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page, or null on the last page. */
        nextCursor: string | null;
      };
    };
    /** Search online slot games by name, studio, RTP range, volatility, mechanic, and release date. */
    "igaming_tools.search_slots": {
      input: {
        /**
         * Case-insensitive substring of the slot name or one of its aliases.
         * @minLength 1
         */
        search?: string;
        /**
         * Studio slug from list_providers, matched exactly.
         * @minLength 1
         */
        provider?: string;
        /** Game category. */
        game_category?: "video_slot" | "crash" | "instant_win" | "scratch" | "table" | "live" | "other" | "unknown";
        /** Volatility level. */
        volatility?: "low" | "med_low" | "medium" | "med_high" | "high" | "very_high";
        /** Win mechanic. */
        mechanic?: "lines" | "ways" | "variable_ways" | "megaways" | "cluster" | "scatter_pays";
        /** Keep only slots with (true) or without (false) a bonus buy. */
        has_bonus_buy?: boolean;
        /**
         * Lowest default RTP percentage, such as 96.
         * @minimum 0
         * @maximum 100
         */
        rtp_min?: number;
        /**
         * Highest default RTP percentage.
         * @minimum 0
         * @maximum 100
         */
        rtp_max?: number;
        /**
         * Earliest release date, inclusive. Slots without a release date are excluded.
         * @format date
         */
        released_after?: string;
        /**
         * Latest release date, inclusive. Slots without a release date are excluded.
         * @format date
         */
        released_before?: string;
        /** Sort order. */
        ordering?: "release_date" | "-release_date" | "captured_at" | "-captured_at";
        /**
         * Number of results per page.
         * @minimum 1
         * @maximum 100
         */
        page_size?: number;
        /**
         * Opaque cursor from a previous response's nextCursor. Repeat the same filters and ordering on subsequent pages.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Matching slots. */
        slots: Array<{
          /** Slot slug for get_slot. */
          slug?: string;
          /** Slot name. */
          name?: string;
          /** Studio that publishes the slot. */
          provider?: {
            /** Slug used in request filters and detail lookups. */
            slug?: string;
            /** Display name. */
            name?: string;
            [key: string]: unknown;
          };
          /** Game category, such as video_slot or crash. */
          game_category?: string;
          /** Default return-to-player percentage as a decimal string, such as 96.50. */
          rtp_default?: string | null;
          /** Volatility level reported for the slot. */
          volatility?: string | null;
          /** Maximum win as a multiple of the stake. */
          max_win?: number | null;
          /** Win mechanic, such as lines, ways, cluster, or scatter_pays. */
          mechanic?: string | null;
          /** Release date in YYYY-MM-DD format, when known. */
          release_date?: string | null;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page, or null on the last page. */
        nextCursor: string | null;
      };
    };
  }
}
