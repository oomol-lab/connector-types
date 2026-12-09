import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Call any SocialTap endpoint by its ID, such as tiktok.comments or youtube.search_posts, with that endpoint's parameters. The endpoints and their parameters are listed at https://socialtap.dev/docs/reference/. */
    "socialtap.call_endpoint": {
      input: {
        /**
         * The endpoint ID: the platform ID and the endpoint name joined by a dot, such as instagram.reels.
         * @pattern ^[a-z0-9]+\.[a-z0-9_]+$
         */
        endpoint: string;
        /** The endpoint's query parameters by name, such as url, handle, query, cursor or limit. */
        params?: Record<string, string | number | boolean>;
      };
      output: {
        /** The endpoint's data: one item, or the items on this page for a list endpoint. */
        data?: unknown;
        /** Where this page sits in the list. */
        page?: {
          /** Whether another page can be read with nextCursor. */
          hasMore?: boolean;
          /** Pass as cursor, with the same other inputs, to read the next page. Null at the end. */
          nextCursor?: string | null;
          /** Why the list ended: end, platform_limit (the platform serves no more pages) or max_pages. Null while hasMore is true. */
          endReason?: "end" | "platform_limit" | "max_pages" | null;
        } | null;
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Get the SocialTap account the connected API key belongs to, with its credit balance. Free to call. */
    "socialtap.get_account": {
      input: Record<string, never>;
      output: {
        /**
         * The account identifier.
         * @minLength 1
         */
        id?: string;
        /**
         * The account's plan.
         * @minLength 1
         */
        plan?: string;
        /** The credits the account owns, including those held by requests in flight. */
        balance?: number;
        /** The credits new requests can use now. */
        available?: number;
      };
    };
    /** Get a public post or video by link: its text, media, author and engagement counts. */
    "socialtap.get_post": {
      input: {
        /** The platform the post is on. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "threads" | "x" | "bluesky" | "cosmos" | "fandom" | "googlemaps" | "kick" | "kwai" | "linkedin" | "rumble" | "telegram" | "truthsocial";
        /**
         * The link to the post or video.
         * @format uri
         */
        url: string;
      };
      output: {
        /** A post or video in SocialTap's shared shape. A field the platform does not show is null, never zero. */
        post?: {
          /**
           * The platform ID.
           * @minLength 1
           */
          platform: string;
          /**
           * The platform's own identifier for the post.
           * @minLength 1
           */
          id: string;
          /**
           * The address of the post.
           * @minLength 1
           */
          url: string;
          /**
           * The kind of post, such as video, image, carousel or text.
           * @minLength 1
           */
          type?: string;
          /** The title, on platforms that have one. */
          title?: string | null;
          /** The caption or body text. */
          text?: string | null;
          /** When the post went public, as an RFC 3339 timestamp. */
          published_at?: string | null;
          /** The account that published the item. */
          author?: {
            /** The platform's own identifier for the account. */
            id?: string | null;
            /** The handle without a leading at sign. */
            username?: string | null;
            /** The display name. */
            display_name?: string | null;
            /** The address of the profile. */
            url?: string | null;
            [key: string]: unknown;
          };
          /** Counts at fetch time, such as view_count, like_count and comment_count. */
          metrics?: Record<string, unknown>;
          [key: string]: unknown;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Get a public profile by handle or link: name, biography, links, verification and follower counts, in the same fields on every platform. */
    "socialtap.get_profile": {
      input: {
        /** The platform the profile is on. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "threads" | "x" | "bluesky" | "cosmos" | "github" | "kwai" | "linkbio" | "linkedin" | "linkme" | "linktree" | "pinterest" | "rumble" | "snapchat" | "truthsocial" | "twitch";
        /**
         * The account handle with or without a leading at sign, or a link to the profile. Some platforms also take a numeric account ID.
         * @minLength 1
         * @maxLength 2048
         * @pattern \S
         */
        handle: string;
      };
      output: {
        /** A profile in SocialTap's shared shape. A field the platform does not show is null, never zero. */
        profile?: {
          /**
           * The platform ID.
           * @minLength 1
           */
          platform: string;
          /**
           * The platform's own identifier for the account.
           * @minLength 1
           */
          id: string;
          /** The handle without a leading at sign. */
          username?: string | null;
          /** The display name, channel title or page name. */
          display_name?: string | null;
          /**
           * The address of the profile.
           * @minLength 1
           */
          url: string;
          /** The profile's biography or description. */
          bio?: string | null;
          /** The address of the profile picture. */
          avatar_url?: string | null;
          /** Whether the platform marks the account as verified. */
          is_verified?: boolean | null;
          /** Whether the account's posts are not public. */
          is_private?: boolean | null;
          /** Counts at fetch time, such as follower_count, following_count and post_count. */
          metrics?: Record<string, unknown>;
          [key: string]: unknown;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Get the timed transcript of a video, livestream or podcast episode by link, from the platform's captions or from speech-to-text when it has none. */
    "socialtap.get_transcript": {
      input: {
        /** The platform the media is on. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "x" | "applepodcasts" | "kick" | "linkedin" | "rumble" | "spotify" | "twitch";
        /**
         * The link to the video or episode.
         * @format uri
         */
        url: string;
        /**
         * The preferred caption language as a BCP-47 tag such as en or pt-BR. Facebook, Instagram and LinkedIn do not take it.
         * @minLength 1
         * @maxLength 35
         */
        lang?: string;
        /** Whether to use speech-to-text on media without captions. Omitted, short media is transcribed and longer media is not; true transcribes any length; false never does. Speech-to-text is priced per minute: see https://socialtap.dev/pricing/. */
        transcribe_audio?: boolean;
      };
      output: {
        /** A transcript in SocialTap's shared shape. */
        transcript?: {
          /**
           * The platform the media is on.
           * @minLength 1
           */
          platform?: string;
          /**
           * The platform's own identifier for the post or episode.
           * @minLength 1
           */
          id?: string;
          /**
           * The address of the post or episode.
           * @minLength 1
           */
          url?: string;
          /**
           * Where the text came from: captions (the platform's caption track) or asr (speech-to-text).
           * @minLength 1
           */
          source?: string;
          /** The BCP-47 language of the transcript, when known. */
          language?: string | null;
          /** The length of the media in milliseconds, when known. */
          duration_ms?: number | null;
          /** The whole transcript as one string. */
          text?: string;
          /** The transcript split into timed lines. */
          segments?: Array<{
            /** Where the line starts, in milliseconds from the beginning. */
            start_ms?: number;
            /** Where the line ends, in milliseconds from the beginning. */
            end_ms?: number;
            /** The words in this line. */
            text?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** List the public comments on a post or video, one page at a time. Each page is charged. */
    "socialtap.list_comments": {
      input: {
        /** The platform the post is on. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "threads" | "x" | "bluesky" | "fandom" | "hackernews" | "linkedin" | "rumble" | "snapchat";
        /**
         * The link to the post or video.
         * @format uri
         */
        url: string;
        /**
         * Items per page, up to the endpoint's page size, which is the default.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * The nextCursor of the previous page, with the other inputs unchanged. Omit it for the first page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The items on this page. */
        comments?: Array<{
          /**
           * The platform ID.
           * @minLength 1
           */
          platform: string;
          /**
           * The platform's own identifier for the comment.
           * @minLength 1
           */
          id: string;
          /**
           * The identifier of the post the comment is on.
           * @minLength 1
           */
          post_id?: string;
          /** The identifier of the comment this one replies to, or null for a top-level comment. */
          parent_id?: string | null;
          /** The comment text. */
          text: string;
          /** When the comment was posted, as an RFC 3339 timestamp. */
          published_at?: string | null;
          /** The account that published the item. */
          author?: {
            /** The platform's own identifier for the account. */
            id?: string | null;
            /** The handle without a leading at sign. */
            username?: string | null;
            /** The display name. */
            display_name?: string | null;
            /** The address of the profile. */
            url?: string | null;
            [key: string]: unknown;
          };
          /** Counts at fetch time, such as like_count and reply_count. */
          metrics?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Where this page sits in the list. */
        page?: {
          /** Whether another page can be read with nextCursor. */
          hasMore?: boolean;
          /** Pass as cursor, with the same other inputs, to read the next page. Null at the end. */
          nextCursor?: string | null;
          /** Why the list ended: end, platform_limit (the platform serves no more pages) or max_pages. Null while hasMore is true. */
          endReason?: "end" | "platform_limit" | "max_pages" | null;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** List the posts or videos a public profile has published, newest first on most platforms, one page at a time. Each page is charged. */
    "socialtap.list_posts": {
      input: {
        /** The platform the profile is on. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "threads" | "x" | "bluesky" | "cosmos" | "kwai" | "linkedin" | "rumble" | "truthsocial";
        /**
         * The account handle with or without a leading at sign, or a link to the profile.
         * @minLength 1
         * @maxLength 2048
         * @pattern \S
         */
        handle: string;
        /**
         * Only posts at or after this time: an RFC 3339 timestamp or a date such as 2026-10-01. A newest-first list stops there, so older pages are not fetched or charged.
         * @minLength 1
         */
        since?: string;
        /**
         * Only posts before this time: an RFC 3339 timestamp or a date.
         * @minLength 1
         */
        until?: string;
        /**
         * Items per page, up to the endpoint's page size, which is the default.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * The nextCursor of the previous page, with the other inputs unchanged. Omit it for the first page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The items on this page. */
        posts?: Array<{
          /**
           * The platform ID.
           * @minLength 1
           */
          platform: string;
          /**
           * The platform's own identifier for the post.
           * @minLength 1
           */
          id: string;
          /**
           * The address of the post.
           * @minLength 1
           */
          url: string;
          /**
           * The kind of post, such as video, image, carousel or text.
           * @minLength 1
           */
          type?: string;
          /** The title, on platforms that have one. */
          title?: string | null;
          /** The caption or body text. */
          text?: string | null;
          /** When the post went public, as an RFC 3339 timestamp. */
          published_at?: string | null;
          /** The account that published the item. */
          author?: {
            /** The platform's own identifier for the account. */
            id?: string | null;
            /** The handle without a leading at sign. */
            username?: string | null;
            /** The display name. */
            display_name?: string | null;
            /** The address of the profile. */
            url?: string | null;
            [key: string]: unknown;
          };
          /** Counts at fetch time, such as view_count, like_count and comment_count. */
          metrics?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Where this page sits in the list. */
        page?: {
          /** Whether another page can be read with nextCursor. */
          hasMore?: boolean;
          /** Pass as cursor, with the same other inputs, to read the next page. Null at the end. */
          nextCursor?: string | null;
          /** Why the list ended: end, platform_limit (the platform serves no more pages) or max_pages. Null while hasMore is true. */
          endReason?: "end" | "platform_limit" | "max_pages" | null;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Search a public ad library (Google requires a website domain or URL; other platforms use keywords): Meta's Ad Library (facebook), the TikTok Ad Library, the Google Ads Transparency Center or the LinkedIn Ad Library. Each page is charged. */
    "socialtap.search_ads": {
      input: {
        /** The ad library to search. */
        platform: "facebook" | "tiktok" | "google" | "linkedin";
        /**
         * A website domain or URL for Google, such as lululemon.com; search keywords for other platforms.
         * @minLength 1
         * @maxLength 500
         * @pattern \S
         */
        query: string;
        /**
         * Only ads shown in this country, as an ISO 3166-1 alpha-2 code such as US.
         * @pattern ^[A-Za-z]{2}$
         */
        country?: string;
        /**
         * Items per page, up to the endpoint's page size, which is the default.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * The nextCursor of the previous page, with the other inputs unchanged. Omit it for the first page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The items on this page. */
        ads?: Array<{
          /**
           * The platform ID of the ad library.
           * @minLength 1
           */
          platform: string;
          /**
           * The library's own identifier for the ad.
           * @minLength 1
           */
          id: string;
          /**
           * The public library page of the ad.
           * @minLength 1
           */
          url: string;
          /**
           * The creative shape, such as image, video or carousel.
           * @minLength 1
           */
          type?: string;
          /** The account that published the item. */
          advertiser?: {
            /** The platform's own identifier for the account. */
            id?: string | null;
            /** The handle without a leading at sign. */
            username?: string | null;
            /** The display name. */
            display_name?: string | null;
            /** The address of the profile. */
            url?: string | null;
            [key: string]: unknown;
          };
          /** Whether the ad is still running. */
          is_active?: boolean | null;
          /** When the ad was first shown, as an RFC 3339 timestamp. */
          first_shown_at?: string | null;
          /** When the ad was last shown, as an RFC 3339 timestamp. Null while it runs. */
          last_shown_at?: string | null;
          /** The ad's creatives: its text, images, videos and links. */
          creatives?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        /** Where this page sits in the list. */
        page?: {
          /** Whether another page can be read with nextCursor. */
          hasMore?: boolean;
          /** Pass as cursor, with the same other inputs, to read the next page. Null at the end. */
          nextCursor?: string | null;
          /** Why the list ended: end, platform_limit (the platform serves no more pages) or max_pages. Null while hasMore is true. */
          endReason?: "end" | "platform_limit" | "max_pages" | null;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
    /** Search a platform's public posts or videos by keyword, one page at a time. Each page is charged. */
    "socialtap.search_posts": {
      input: {
        /** The platform to search. */
        platform: "tiktok" | "instagram" | "facebook" | "youtube" | "reddit" | "threads" | "x" | "bluesky" | "cosmos" | "linkedin" | "rumble";
        /**
         * The words to search for.
         * @minLength 1
         * @maxLength 500
         * @pattern \S
         */
        query: string;
        /**
         * Items per page, up to the endpoint's page size, which is the default.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * The nextCursor of the previous page, with the other inputs unchanged. Omit it for the first page.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The items on this page. */
        posts?: Array<{
          /**
           * The platform ID.
           * @minLength 1
           */
          platform: string;
          /**
           * The platform's own identifier for the post.
           * @minLength 1
           */
          id: string;
          /**
           * The address of the post.
           * @minLength 1
           */
          url: string;
          /**
           * The kind of post, such as video, image, carousel or text.
           * @minLength 1
           */
          type?: string;
          /** The title, on platforms that have one. */
          title?: string | null;
          /** The caption or body text. */
          text?: string | null;
          /** When the post went public, as an RFC 3339 timestamp. */
          published_at?: string | null;
          /** The account that published the item. */
          author?: {
            /** The platform's own identifier for the account. */
            id?: string | null;
            /** The handle without a leading at sign. */
            username?: string | null;
            /** The display name. */
            display_name?: string | null;
            /** The address of the profile. */
            url?: string | null;
            [key: string]: unknown;
          };
          /** Counts at fetch time, such as view_count, like_count and comment_count. */
          metrics?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /** Where this page sits in the list. */
        page?: {
          /** Whether another page can be read with nextCursor. */
          hasMore?: boolean;
          /** Pass as cursor, with the same other inputs, to read the next page. Null at the end. */
          nextCursor?: string | null;
          /** Why the list ended: end, platform_limit (the platform serves no more pages) or max_pages. Null while hasMore is true. */
          endReason?: "end" | "platform_limit" | "max_pages" | null;
        };
        /** Request details SocialTap returns with every answer. */
        meta?: {
          /**
           * The request identifier to quote when asking SocialTap for support.
           * @minLength 1
           */
          requestId?: string;
          /** The platform ID of the endpoint that answered. */
          platform?: string;
          /** The kind of source that answered, such as api, page or captions. */
          source?: string;
          /** Whether the answer came from SocialTap's cache instead of a live read. */
          cached?: boolean;
          /**
           * The credits this request cost. A failed request costs none.
           * @minimum 0
           */
          creditsCharged?: number;
          /** Warnings about partial data or other conditions in a successful response. */
          warnings?: Array<{
            /** The warning code, such as partial_data. */
            code?: string;
            /** What happened and how to respond. */
            message?: string;
            /** The documentation URL for this warning. */
            doc_url?: string;
            /** Paths of affected fields, when provided. */
            fields?: Array<string>;
            [key: string]: unknown;
          }>;
          /** The account balance after this request, when reported. */
          creditsRemaining?: number | null;
        };
      };
    };
  }
}
