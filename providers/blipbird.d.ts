import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Run an advanced Twitter search query. */
    "blipbird.advanced_search_tweets": {
      input: {
        /**
         * The advanced search query.
         * @minLength 1
         */
        query: string;
        /** The search result ordering. */
        queryType: "Latest" | "Top";
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve multiple X user profiles by user ID. */
    "blipbird.batch_get_users": {
      input: {
        /**
         * The X user IDs to retrieve.
         * @minItems 1
         * @maxItems 100
         */
        userIds: Array<string>;
      };
      output: {
        /** The users returned by the endpoint. */
        users?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Check whether one X user follows or is followed by another user. */
    "blipbird.check_follow_relationship": {
      input: {
        /**
         * The source user's screen name.
         * @minLength 1
         */
        sourceUserName: string;
        /**
         * The target user's screen name.
         * @minLength 1
         */
        targetUserName: string;
      };
      output: {
        /** Follow relationship flags. */
        data?: {
          /** Whether the source user follows the target user. */
          following?: boolean;
          /** Whether the source user is followed by the target user. */
          followed_by?: boolean;
        };
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve Blipbird account credit information for the API key. */
    "blipbird.get_account_info": {
      input: Record<string, never>;
      output: {
        /** Balance in credits (100,000 credits per USD). */
        recharge_credits?: number;
      };
    };
    /** Retrieve an X article by Tweet ID. */
    "blipbird.get_article": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
      };
      output: {
        /** Additional upstream fields returned by Blipbird. */
        article?: Record<string, unknown>;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve information about an X Community. */
    "blipbird.get_community_info": {
      input: {
        /**
         * The X Community ID.
         * @minLength 1
         */
        communityId: string;
      };
      output: {
        /** Additional upstream fields returned by Blipbird. */
        community_info?: Record<string, unknown>;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve members of an X Community. */
    "blipbird.get_community_members": {
      input: {
        /**
         * The X Community ID.
         * @minLength 1
         */
        communityId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The member users returned by the endpoint. */
        members?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve moderators of an X Community. */
    "blipbird.get_community_moderators": {
      input: {
        /**
         * The X Community ID.
         * @minLength 1
         */
        communityId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The member users returned by the endpoint. */
        members?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve Tweets from an X Community. */
    "blipbird.get_community_tweets": {
      input: {
        /**
         * The X Community ID.
         * @minLength 1
         */
        communityId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve followers of an X List. */
    "blipbird.get_list_followers": {
      input: {
        /**
         * The X List ID.
         * @minLength 1
         */
        listId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The follower users returned by the endpoint. */
        followers?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve members of an X List. */
    "blipbird.get_list_members": {
      input: {
        /**
         * The X List ID.
         * @minLength 1
         */
        listId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The member users returned by the endpoint. */
        members?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve timeline Tweets from an X List. */
    "blipbird.get_list_timeline": {
      input: {
        /**
         * The X List ID.
         * @minLength 1
         */
        listId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve Tweets from an X List. */
    "blipbird.get_list_tweets": {
      input: {
        /**
         * The X List ID.
         * @minLength 1
         */
        listId: string;
        /** A Unix timestamp in seconds. */
        sinceTime?: number;
        /** A Unix timestamp in seconds. */
        untilTime?: number;
        /** Whether to include replies in the returned Tweets. */
        includeReplies?: boolean;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve X trends for a WOEID location. */
    "blipbird.get_trends": {
      input: {
        /**
         * The Where On Earth ID for the trend location.
         * @minimum 1
         */
        woeid: number;
        /**
         * The number of trends to return.
         * @minimum 1
         * @maximum 9999
         */
        count?: number;
      };
      output: {
        /** The trends returned by the endpoint. */
        trends?: Array<Record<string, unknown>>;
        /** Location, timestamp and suggested refresh interval. */
        metadata?: Record<string, unknown>;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve quote Tweets for a Tweet. */
    "blipbird.get_tweet_quotes": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
        /** A Unix timestamp in seconds. */
        sinceTime?: number;
        /** A Unix timestamp in seconds. */
        untilTime?: number;
        /** Whether to include replies in the returned Tweets. */
        includeReplies?: boolean;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve replies to a Tweet with Blipbird V2 sorting. */
    "blipbird.get_tweet_replies": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
        /** The reply result ordering. */
        queryType?: "Relevance" | "Latest";
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve replies to an original Tweet with the legacy replies endpoint. */
    "blipbird.get_tweet_replies_legacy": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
        /** A Unix timestamp in seconds. */
        sinceTime?: number;
        /** A Unix timestamp in seconds. */
        untilTime?: number;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve users who retweeted a Tweet. */
    "blipbird.get_tweet_retweeters": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The users returned by the endpoint. */
        users?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve the conversation context around a Tweet. */
    "blipbird.get_tweet_thread_context": {
      input: {
        /**
         * Numeric Tweet ID as a string.
         * @pattern ^[0-9]+$
         */
        tweetId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve Tweets by Tweet IDs. */
    "blipbird.get_tweets": {
      input: {
        /**
         * The Tweet IDs to retrieve.
         * @minItems 1
         * @maxItems 100
         */
        tweetIds: Array<string>;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve an X user profile by screen name. */
    "blipbird.get_user": {
      input: {
        /**
         * The X screen name without the @ prefix.
         * @minLength 1
         */
        userName: string;
      };
      output: {
        /** A Blipbird user object. */
        data?: {
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        };
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve follower IDs for a user by user ID or screen name. */
    "blipbird.get_user_follower_ids": {
      input: Record<string, unknown>;
      output: {
        /** The follower IDs returned by the endpoint. */
        ids?: Array<string>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve followers for a user by screen name. */
    "blipbird.get_user_followers": {
      input: {
        /**
         * The X screen name without the @ prefix.
         * @minLength 1
         */
        userName: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The follower users returned by the endpoint. */
        followers?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve users followed by a screen name. */
    "blipbird.get_user_followings": {
      input: {
        /**
         * The X screen name without the @ prefix.
         * @minLength 1
         */
        userName: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The followed users returned by the endpoint. */
        followings?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve the latest Tweets from a user by user ID or screen name. */
    "blipbird.get_user_last_tweets": {
      input: Record<string, unknown>;
      output: {
        /** Timeline content. */
        data?: {
          /** Recent posts in timeline order. */
          tweets?: Array<{
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the Tweet. */
            id?: string;
            /** The x.com URL of the Tweet. */
            url?: string;
            /** The text content of the Tweet. */
            text?: string;
            /** The client or source that posted the Tweet. */
            source?: string;
            /** The number of retweets. */
            retweetCount?: number;
            /** The number of replies. */
            replyCount?: number;
            /** The number of likes. */
            likeCount?: number;
            /** The number of quotes. */
            quoteCount?: number;
            /** The number of views. */
            viewCount?: number;
            /** The number of bookmarks. */
            bookmarkCount?: number;
            /** The upstream Tweet creation timestamp. */
            createdAt?: string;
            /** The language code of the Tweet. */
            lang?: string;
            /** Whether the Tweet is a reply. */
            isReply?: boolean;
            /** The Tweet ID being replied to. */
            inReplyToId?: string;
            /** The conversation ID. */
            conversationId?: string;
            /** The user ID being replied to. */
            inReplyToUserId?: string;
            /** The screen name being replied to. */
            inReplyToUsername?: string;
            /** A Blipbird user object. */
            author?: {
              /** The upstream object type. */
              type?: string;
              /** The unique identifier of the user. */
              id?: string;
              /** The X screen name of the user. */
              userName?: string;
              /** Screen name in search and follower results. */
              screen_name?: string;
              /** The display name of the user. */
              name?: string;
              /** The x.com profile URL. */
              url?: string;
              /** The user's profile description. */
              description?: string;
              /** The user's self-declared location. */
              location?: string;
              /** The URL of the user's profile image. */
              profilePicture?: string;
              /** The URL of the user's cover image. */
              coverPicture?: string;
              /** The number of followers. */
              followers?: number;
              /** The number of accounts followed by the user. */
              following?: number;
              /** Whether the user has X Blue verification. */
              isBlueVerified?: boolean;
              /** The verification type, when present. */
              verifiedType?: string;
              /** Whether the user can receive direct messages. */
              canDm?: boolean;
              /** The upstream account creation timestamp. */
              createdAt?: string;
              /** The number of favorites. */
              favouritesCount?: number;
              /** The number of media posts. */
              mediaCount?: number;
              /** The number of status updates. */
              statusesCount?: number;
              /** Whether the account is unavailable. */
              unavailable?: boolean;
              /** The reason the account is unavailable. */
              unavailableReason?: string;
              [key: string]: unknown;
            };
            /** Additional upstream fields returned by Blipbird. */
            entities?: Record<string, unknown>;
            /** Additional upstream fields returned by Blipbird. */
            quoted_tweet?: Record<string, unknown> | null;
            /** Additional upstream fields returned by Blipbird. */
            retweeted_tweet?: Record<string, unknown> | null;
            [key: string]: unknown;
          }>;
          /** A Blipbird Tweet object. */
          pin_tweet?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the Tweet. */
            id?: string;
            /** The x.com URL of the Tweet. */
            url?: string;
            /** The text content of the Tweet. */
            text?: string;
            /** The client or source that posted the Tweet. */
            source?: string;
            /** The number of retweets. */
            retweetCount?: number;
            /** The number of replies. */
            replyCount?: number;
            /** The number of likes. */
            likeCount?: number;
            /** The number of quotes. */
            quoteCount?: number;
            /** The number of views. */
            viewCount?: number;
            /** The number of bookmarks. */
            bookmarkCount?: number;
            /** The upstream Tweet creation timestamp. */
            createdAt?: string;
            /** The language code of the Tweet. */
            lang?: string;
            /** Whether the Tweet is a reply. */
            isReply?: boolean;
            /** The Tweet ID being replied to. */
            inReplyToId?: string;
            /** The conversation ID. */
            conversationId?: string;
            /** The user ID being replied to. */
            inReplyToUserId?: string;
            /** The screen name being replied to. */
            inReplyToUsername?: string;
            /** A Blipbird user object. */
            author?: {
              /** The upstream object type. */
              type?: string;
              /** The unique identifier of the user. */
              id?: string;
              /** The X screen name of the user. */
              userName?: string;
              /** Screen name in search and follower results. */
              screen_name?: string;
              /** The display name of the user. */
              name?: string;
              /** The x.com profile URL. */
              url?: string;
              /** The user's profile description. */
              description?: string;
              /** The user's self-declared location. */
              location?: string;
              /** The URL of the user's profile image. */
              profilePicture?: string;
              /** The URL of the user's cover image. */
              coverPicture?: string;
              /** The number of followers. */
              followers?: number;
              /** The number of accounts followed by the user. */
              following?: number;
              /** Whether the user has X Blue verification. */
              isBlueVerified?: boolean;
              /** The verification type, when present. */
              verifiedType?: string;
              /** Whether the user can receive direct messages. */
              canDm?: boolean;
              /** The upstream account creation timestamp. */
              createdAt?: string;
              /** The number of favorites. */
              favouritesCount?: number;
              /** The number of media posts. */
              mediaCount?: number;
              /** The number of status updates. */
              statusesCount?: number;
              /** Whether the account is unavailable. */
              unavailable?: boolean;
              /** The reason the account is unavailable. */
              unavailableReason?: string;
              [key: string]: unknown;
            };
            /** Additional upstream fields returned by Blipbird. */
            entities?: Record<string, unknown>;
            /** Additional upstream fields returned by Blipbird. */
            quoted_tweet?: Record<string, unknown> | null;
            /** Additional upstream fields returned by Blipbird. */
            retweeted_tweet?: Record<string, unknown> | null;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        };
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
        [key: string]: unknown;
      };
    };
    /** Retrieve Tweets mentioning a user. */
    "blipbird.get_user_mentions": {
      input: {
        /**
         * The X screen name without the @ prefix.
         * @minLength 1
         */
        userName: string;
        /** A Unix timestamp in seconds. */
        sinceTime?: number;
        /** A Unix timestamp in seconds. */
        untilTime?: number;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** List the X creators an account subscribes to. */
    "blipbird.get_user_subscriptions": {
      input: {
        /**
         * The numeric X user ID, passed as a string to preserve precision.
         * @pattern ^[0-9]+$
         */
        userId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The users returned by the endpoint. */
        users?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve a user's profile timeline by user ID. */
    "blipbird.get_user_timeline": {
      input: {
        /**
         * The numeric X user ID, passed as a string to preserve precision.
         * @pattern ^[0-9]+$
         */
        userId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
        /** Whether to include replies in the returned tweets. */
        includeReplies?: boolean;
      };
      output: {
        /** The Tweets returned by the endpoint. */
        tweets?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the Tweet. */
          id?: string;
          /** The x.com URL of the Tweet. */
          url?: string;
          /** The text content of the Tweet. */
          text?: string;
          /** The client or source that posted the Tweet. */
          source?: string;
          /** The number of retweets. */
          retweetCount?: number;
          /** The number of replies. */
          replyCount?: number;
          /** The number of likes. */
          likeCount?: number;
          /** The number of quotes. */
          quoteCount?: number;
          /** The number of views. */
          viewCount?: number;
          /** The number of bookmarks. */
          bookmarkCount?: number;
          /** The upstream Tweet creation timestamp. */
          createdAt?: string;
          /** The language code of the Tweet. */
          lang?: string;
          /** Whether the Tweet is a reply. */
          isReply?: boolean;
          /** The Tweet ID being replied to. */
          inReplyToId?: string;
          /** The conversation ID. */
          conversationId?: string;
          /** The user ID being replied to. */
          inReplyToUserId?: string;
          /** The screen name being replied to. */
          inReplyToUsername?: string;
          /** A Blipbird user object. */
          author?: {
            /** The upstream object type. */
            type?: string;
            /** The unique identifier of the user. */
            id?: string;
            /** The X screen name of the user. */
            userName?: string;
            /** Screen name in search and follower results. */
            screen_name?: string;
            /** The display name of the user. */
            name?: string;
            /** The x.com profile URL. */
            url?: string;
            /** The user's profile description. */
            description?: string;
            /** The user's self-declared location. */
            location?: string;
            /** The URL of the user's profile image. */
            profilePicture?: string;
            /** The URL of the user's cover image. */
            coverPicture?: string;
            /** The number of followers. */
            followers?: number;
            /** The number of accounts followed by the user. */
            following?: number;
            /** Whether the user has X Blue verification. */
            isBlueVerified?: boolean;
            /** The verification type, when present. */
            verifiedType?: string;
            /** Whether the user can receive direct messages. */
            canDm?: boolean;
            /** The upstream account creation timestamp. */
            createdAt?: string;
            /** The number of favorites. */
            favouritesCount?: number;
            /** The number of media posts. */
            mediaCount?: number;
            /** The number of status updates. */
            statusesCount?: number;
            /** Whether the account is unavailable. */
            unavailable?: boolean;
            /** The reason the account is unavailable. */
            unavailableReason?: string;
            [key: string]: unknown;
          };
          /** Additional upstream fields returned by Blipbird. */
          entities?: Record<string, unknown>;
          /** Additional upstream fields returned by Blipbird. */
          quoted_tweet?: Record<string, unknown> | null;
          /** Additional upstream fields returned by Blipbird. */
          retweeted_tweet?: Record<string, unknown> | null;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Retrieve verified followers for a user by user ID. */
    "blipbird.get_user_verified_followers": {
      input: {
        /**
         * The numeric X user ID, passed as a string to preserve precision.
         * @pattern ^[0-9]+$
         */
        userId: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The follower users returned by the endpoint. */
        followers?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
    /** Search X users by keyword. */
    "blipbird.search_users": {
      input: {
        /**
         * The keyword to search for.
         * @minLength 1
         */
        query: string;
        /** The pagination cursor. Use an empty string or omit it for the first page. */
        cursor?: string;
      };
      output: {
        /** The users returned by the endpoint. */
        users?: Array<{
          /** The upstream object type. */
          type?: string;
          /** The unique identifier of the user. */
          id?: string;
          /** The X screen name of the user. */
          userName?: string;
          /** Screen name in search and follower results. */
          screen_name?: string;
          /** The display name of the user. */
          name?: string;
          /** The x.com profile URL. */
          url?: string;
          /** The user's profile description. */
          description?: string;
          /** The user's self-declared location. */
          location?: string;
          /** The URL of the user's profile image. */
          profilePicture?: string;
          /** The URL of the user's cover image. */
          coverPicture?: string;
          /** The number of followers. */
          followers?: number;
          /** The number of accounts followed by the user. */
          following?: number;
          /** Whether the user has X Blue verification. */
          isBlueVerified?: boolean;
          /** The verification type, when present. */
          verifiedType?: string;
          /** Whether the user can receive direct messages. */
          canDm?: boolean;
          /** The upstream account creation timestamp. */
          createdAt?: string;
          /** The number of favorites. */
          favouritesCount?: number;
          /** The number of media posts. */
          mediaCount?: number;
          /** The number of status updates. */
          statusesCount?: number;
          /** Whether the account is unavailable. */
          unavailable?: boolean;
          /** The reason the account is unavailable. */
          unavailableReason?: string;
          [key: string]: unknown;
        }>;
        /** Whether another page is available. */
        has_next_page?: boolean;
        /** The cursor to pass to the next request. */
        next_cursor?: string;
        /** The upstream result code. */
        code?: number;
        /** The upstream request status. */
        status?: string;
        /** The upstream status or error message. */
        message?: string;
        /** The upstream status or error message. */
        msg?: string;
      };
    };
  }
}
