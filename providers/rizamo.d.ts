import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add an image, video or PDF from a public address, ready to use in a post when this returns. Media that no post uses within 7 days is deleted. */
    "rizamo.create_media": {
      input: {
        /**
         * A public http or https address of a JPEG, PNG, WebP, MP4, MOV or PDF file. Its host must send the file's type and size, and the whole file within 30 seconds.
         * @format uri
         */
        url: string;
        /**
         * A description of the image for people who cannot see it.
         * @maxLength 1000
         */
        alt?: string;
        /**
         * The profile that owns the file. Left out, the first post that uses it decides.
         * @minLength 1
         */
        profileId?: string;
        /**
         * A new key for each new request, such as a UUID, up to 255 printable ASCII characters. Repeating the same request with the same key within 24 hours returns the first answer instead of acting twice.
         * @pattern ^(?=.*[!-~])[ -~]{1,255}$
         */
        idempotencyKey?: string;
      };
      output: {
        /** One image, video or PDF. */
        media: {
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Create a post for one or more accounts of a profile, as a draft or scheduled. A draft never goes out on its own: use publish_post to send it now. */
    "rizamo.create_post": {
      input: {
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId: string;
        /**
         * Where the post goes: one entry for each account and format, all in the same profile. The same account can take a reel and a story.
         * @minItems 1
         * @maxItems 100
         */
        targets: Array<{
          /**
           * The account ID, starting with acc_, from list_accounts.
           * @minLength 1
           */
          accountId: string;
          /** What to publish. Left out, the media decides: one video becomes a reel or video, several images a carousel, anything else a feed post. */
          format?: "feed" | "carousel" | "reel" | "story" | "video" | "short" | "photo" | "document" | "pin" | "event" | "offer";
          /** Text for this target only. Null or left out uses the post's text. */
          text?: string | null;
          /** Media IDs, starting with med_, from create_media, in the order they should appear. */
          mediaIds?: Array<string> | null;
          /** A comment to add right after the post goes out, where the network allows it. */
          firstComment?: string | null;
          /** Options for the target's own network, under that network's name. Every option of every network is listed at https://docs.rizamo.com/api/posts/create. */
          options?: {
            /** TikTok has no defaults: read get_tiktok_creator_info and ask the person before scheduling or publishing. To leave the choices to the TikTok app instead, send only draft: true. */
            tiktok?: {
              /** Send the post to the creator's TikTok inbox, to be finished in the TikTok app. */
              draft?: boolean;
              /** Turn comments off. Required to publish. */
              disableComments?: boolean;
              /** Turn Duet off. Required to publish a video. */
              disableDuet?: boolean;
              /** Turn Stitch off. Required to publish a video. */
              disableStitch?: boolean;
              /** The post promotes the person's own business. Required to publish. */
              isYourBrand?: boolean;
              /** The post is a paid partnership. Required to publish. */
              isBrandedContent?: boolean;
              /** Label the video as made with AI. Required to publish a video. */
              isAiGenerated?: boolean;
              /** Who can see a photo post. Required to publish photos. */
              privacyLevel?: "everyone" | "friends" | "followers" | "only_me";
              /** True only after the person saw the post, the account and these choices, and accepted TikTok's Music Usage Confirmation. Required to publish. */
              consent?: true;
              [key: string]: unknown;
            };
            /** YouTube options, such as title, privacy, tags and thumbnailMediaId. */
            youtube?: {
              /** Whether the video is made for kids, as the person declares it. Required to publish. */
              madeForKids?: boolean;
              /**
               * The video title. Left out, the first line of the text is used.
               * @maxLength 100
               */
              title?: string;
              /** Who can watch the video. Public when left out. */
              privacy?: "public" | "unlisted" | "private";
              [key: string]: unknown;
            };
            /** Pinterest options, such as title and link. */
            pinterest?: {
              /** The board that gets the Pin, from list_pinterest_boards. Required to publish. */
              boardId?: string;
              [key: string]: unknown;
            };
            /** Discord options, such as title and tagIds for a forum channel. */
            discord?: {
              /** The channel that gets the message, from list_discord_channels. Required to publish. */
              channelId?: string;
              [key: string]: unknown;
            };
            /** Slack options. */
            slack?: {
              /** The channel that gets the message, from list_slack_channels, or the ID of a private channel Rizamo was invited to. Required to publish. */
              channelId?: string;
              [key: string]: unknown;
            };
            /** LinkedIn options, such as poll and visibility. */
            linkedin?: {
              /**
               * The title shown on a document or video. Required for a document.
               * @maxLength 200
               */
              title?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
        }>;
        /**
         * The text of every target that has none of its own. Send an empty string for media without a caption.
         * @maxLength 25000
         */
        text: string;
        /**
         * Media IDs, starting with med_, from create_media, in the order they should appear.
         * @maxItems 50
         */
        mediaIds?: Array<string>;
        /**
         * Up to 24 more posts, each published as a reply to the one before. Networks without threads publish only the first post.
         * @maxItems 24
         */
        chain?: Array<{
          /**
           * Its text.
           * @maxLength 25000
           */
          text: string;
          /**
           * Media IDs, starting with med_, from create_media, in the order they should appear.
           * @maxItems 50
           */
          mediaIds?: Array<string>;
        }>;
        /** draft, the default, never publishes. scheduled needs a future scheduledAt or queue: true. */
        status?: "draft" | "scheduled";
        /**
         * When it goes out, with Z or an offset, such as 2027-01-15T09:00:00Z.
         * @format date-time
         */
        scheduledAt?: string;
        /** Schedule at the next free posting time of the profile's queue. Never together with scheduledAt. */
        queue?: boolean;
        /**
         * A new key for each new request, such as a UUID, up to 255 printable ASCII characters. Repeating the same request with the same key within 24 hours returns the first answer instead of acting twice.
         * @pattern ^(?=.*[!-~])[ -~]{1,255}$
         */
        idempotencyKey?: string;
      };
      output: {
        /** The post ID. */
        id: string;
        /** The profile the post belongs to. */
        profileId: string;
        /** The overall status. Each target has its own. */
        status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /** The shared text. */
        text: string;
        /** The shared media. */
        media?: Array<{
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        }>;
        /** The post on each account. */
        targets: Array<{
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What it publishes there. */
          format: string;
          /** pending, publishing, published, failed, or unknown when the network never confirmed. */
          status: string;
          /** The address of the published post, when the network gives one. */
          url?: string | null;
          /** Why it failed or is unknown, or a note on a published post. */
          error?: string | null;
          /** Why it is being held back, such as a daily posting limit. */
          waiting?: string | null;
          /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
          removal?: string | null;
          [key: string]: unknown;
        }>;
        /** When it goes or went out, in UTC. */
        scheduledAt: string | null;
        /** When it was published. */
        publishedAt?: string | null;
        /** When it was deleted. It can be restored for 30 days. */
        deletedAt?: string | null;
        [key: string]: unknown;
      };
    };
    /** Delete a post and remove it from the networks that allow it. Each target's removal says what happened. The Rizamo post can be restored for 30 days, but what left a network does not come back. */
    "rizamo.delete_post": {
      input: {
        /**
         * The post ID, starting with post_, from create_post or list_posts.
         * @minLength 1
         */
        postId: string;
      };
      output: {
        /** The post ID. */
        id: string;
        /** The profile the post belongs to. */
        profileId: string;
        /** The overall status. Each target has its own. */
        status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /** The shared text. */
        text: string;
        /** The shared media. */
        media?: Array<{
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        }>;
        /** The post on each account. */
        targets: Array<{
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What it publishes there. */
          format: string;
          /** pending, publishing, published, failed, or unknown when the network never confirmed. */
          status: string;
          /** The address of the published post, when the network gives one. */
          url?: string | null;
          /** Why it failed or is unknown, or a note on a published post. */
          error?: string | null;
          /** Why it is being held back, such as a daily posting limit. */
          waiting?: string | null;
          /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
          removal?: string | null;
          [key: string]: unknown;
        }>;
        /** When it goes or went out, in UTC. */
        scheduledAt: string | null;
        /** When it was published. */
        publishedAt?: string | null;
        /** When it was deleted. It can be restored for 30 days. */
        deletedAt?: string | null;
        [key: string]: unknown;
      };
    };
    /** Compare a period with the one before it: views, reach, engagements and followers, by day and by network, with the top posts. Covers every post on the accounts, wherever it was made. */
    "rizamo.get_analytics_overview": {
      input: {
        /**
         * The last this many complete days, up to yesterday. 30 when neither days nor from is given.
         * @minimum 1
         * @maximum 365
         */
        days?: number;
        /**
         * The first day, instead of days.
         * @format date
         */
        from?: string;
        /**
         * The last day, with from. Yesterday when left out.
         * @format date
         */
        to?: string;
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId?: string;
        /**
         * The IANA time zone the days are in. Left out, the profile's own.
         * @minLength 1
         */
        timeZone?: string;
        /** received, the default, counts what arrived in the period on posts of any age; publish counts the posts published in it. */
        attribution?: "received" | "publish";
        /** How the series is grouped. day when left out. */
        interval?: "day" | "week" | "month";
      };
      output: {
        /** The first day. */
        from: string;
        /** The last day. */
        to: string;
        /** The time zone the days are in. */
        timeZone: string;
        /** The period it is compared with: as many days, right before. */
        previous: {
          /** Its first day. */
          from: string;
          /** Its last day. */
          to: string;
          [key: string]: unknown;
        };
        /** Each main number, now and in the period before. */
        kpis: {
          /** Views, the main number. */
          views: {
            /** The number for the period. Missing when Rizamo does not have it. */
            value?: number;
            /** The number for the period before. Missing when Rizamo does not have all of it. */
            previous?: number;
            [key: string]: unknown;
          };
          /** People reached, added up over posts and networks. */
          reach: {
            /** The number for the period. Missing when Rizamo does not have it. */
            value?: number;
            /** The number for the period before. Missing when Rizamo does not have all of it. */
            previous?: number;
            [key: string]: unknown;
          };
          /** Interactions with the posts, as each network counts them. */
          engagements: {
            /** The number for the period. Missing when Rizamo does not have it. */
            value?: number;
            /** The number for the period before. Missing when Rizamo does not have all of it. */
            previous?: number;
            [key: string]: unknown;
          };
          /** Engagements per 100 people reached. */
          engagementRate: {
            /** The number for the period. Missing when Rizamo does not have it. */
            value?: number;
            /** The number for the period before. Missing when Rizamo does not have all of it. */
            previous?: number;
            [key: string]: unknown;
          };
          /** Posts published in the period. */
          posts: {
            /** Posts in the period. */
            value: number;
            /** Posts in the period before. Missing when Rizamo does not have all of it. */
            previous?: number;
            [key: string]: unknown;
          };
          /** Followers of every account, added up. */
          followers: {
            /** Followers on the period's last day. */
            value?: number;
            /** Followers gained in the period, net of those lost. */
            change?: number;
            /** The change in the period before. */
            previous?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** The numbers over time. */
        series: Array<{
          /** The day, or the first day of the week or month. */
          date: string;
          /** The last day of the week or month. */
          to?: string;
          /** Views. */
          views?: number;
          /** Engagements. */
          engagements?: number;
          /** Followers at the end of the day. */
          followers?: number;
          [key: string]: unknown;
        }>;
        /** The numbers of each network. */
        byNetwork: Array<{
          /** The social network. */
          network: string;
          /** Views. */
          views?: number;
          /** Engagements. */
          engagements?: number;
          /** Posts published in the period. */
          posts: number;
          /** Followers on the period's last day. */
          followers?: number;
          [key: string]: unknown;
        }>;
        /** Up to 10 posts, by views. */
        topPosts: Array<{
          /** The ID of the post on its network, in Rizamo. */
          networkPostId: string;
          /** The Rizamo post; null when it was made elsewhere. */
          postId: string | null;
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What was published. */
          format: string;
          /** The text. */
          caption?: string | null;
          /** The address of the post. */
          url?: string | null;
          /** When it was published. */
          publishedAt: string;
          /** Views so far. */
          views?: number;
          /** People reached so far. */
          reach?: number;
          /** Engagements so far. */
          engagements?: number;
          /** Engagements per 100 people reached. */
          engagementRate?: number;
          [key: string]: unknown;
        }>;
        /** Why a number is missing or partial. */
        notes: Array<{
          /** The account it is about; null for every account. */
          accountId: string | null;
          /** The number it is about; null for all of them. */
          metric: string | null;
          /** The reason. */
          reason: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get one post with each target's status, its address once live, and why it failed when it did. */
    "rizamo.get_post": {
      input: {
        /**
         * The post ID, starting with post_, from create_post or list_posts.
         * @minLength 1
         */
        postId: string;
      };
      output: {
        /** The post ID. */
        id: string;
        /** The profile the post belongs to. */
        profileId: string;
        /** The overall status. Each target has its own. */
        status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /** The shared text. */
        text: string;
        /** The shared media. */
        media?: Array<{
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        }>;
        /** The post on each account. */
        targets: Array<{
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What it publishes there. */
          format: string;
          /** pending, publishing, published, failed, or unknown when the network never confirmed. */
          status: string;
          /** The address of the published post, when the network gives one. */
          url?: string | null;
          /** Why it failed or is unknown, or a note on a published post. */
          error?: string | null;
          /** Why it is being held back, such as a daily posting limit. */
          waiting?: string | null;
          /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
          removal?: string | null;
          [key: string]: unknown;
        }>;
        /** When it goes or went out, in UTC. */
        scheduledAt: string | null;
        /** When it was published. */
        publishedAt?: string | null;
        /** When it was deleted. It can be restored for 30 days. */
        deletedAt?: string | null;
        [key: string]: unknown;
      };
    };
    /** Read the posting choices TikTok allows an account right now. TikTok asks apps to show the person the creator's name and these choices before every post. */
    "rizamo.get_tiktok_creator_info": {
      input: {
        /**
         * The account ID, starting with acc_, from list_accounts.
         * @minLength 1
         */
        accountId: string;
      };
      output: {
        /** The account ID. */
        accountId: string;
        /** The creator's name, to show to the person. */
        nickname: string | null;
        /** The creator's handle. */
        username: string | null;
        /** Who can see a photo post. The person picks one. */
        privacyLevels: Array<string>;
        /** When true, posts must set disableComments to true. */
        commentDisabled: boolean;
        /** When true, videos must set disableDuet to true. */
        duetDisabled: boolean;
        /** When true, videos must set disableStitch to true. */
        stitchDisabled: boolean;
        /** The longest video the account may post. */
        maxVideoSeconds: number | null;
        [key: string]: unknown;
      };
    };
    /** List the connected social accounts, with the network, handle, status, and the formats and capabilities each one has. Use the IDs as create_post targets. */
    "rizamo.list_accounts": {
      input: {
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId?: string;
        /** Only accounts in this state. disconnected accounts need a new login in Rizamo. */
        status?: "connected" | "expiring" | "disconnected";
        /**
         * Accounts per page. Left out, every account comes at once.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
        /**
         * nextCursor from the previous page, sent with the same filters.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The accounts. */
        items: Array<{
          /** The account ID, starting with acc_. */
          id: string;
          /** The profile it belongs to. */
          profileId: string;
          /** The social network. */
          network: string;
          /** The handle on the network. */
          handle: string;
          /** The display name. */
          name: string;
          /** connected, expiring or disconnected. */
          status: string;
          /** active, awaiting_payment or paused. Only active accounts publish. */
          billing?: string;
          /** The formats it can publish. */
          formats: Array<string>;
          /** What it can do, such as publish, comments or analytics. */
          capabilities: Array<string>;
          [key: string]: unknown;
        }>;
        /** Send it as cursor to get the next page; null on the last page. */
        nextCursor: string | null;
        [key: string]: unknown;
      };
    };
    /** List the channels of a Discord account's server and whether Rizamo can post in each. Every Discord post names one, as options.discord.channelId. */
    "rizamo.list_discord_channels": {
      input: {
        /**
         * The account ID, starting with acc_, from list_accounts.
         * @minLength 1
         */
        accountId: string;
      };
      output: {
        /** The account ID. */
        accountId: string;
        /** In the order the network gives them. */
        items: Array<{
          /** The channel ID. */
          id: string;
          /** The channel name. */
          name: string;
          /** text, announcement, forum or media. */
          kind: string;
          /** Whether Rizamo can post there now. */
          canPost: boolean;
          /** Why it cannot, and what a server admin can change. */
          problem?: string | null;
          /** Whether each post needs one of the channel's tags. */
          requiresTag?: boolean;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the boards a Pinterest account can pin to. Every Pin names one, as options.pinterest.boardId. */
    "rizamo.list_pinterest_boards": {
      input: {
        /**
         * The account ID, starting with acc_, from list_accounts.
         * @minLength 1
         */
        accountId: string;
      };
      output: {
        /** The account ID. */
        accountId: string;
        /** In the order the network gives them. */
        items: Array<{
          /** The board ID. */
          id: string;
          /** The board name. */
          name: string;
          /** public, protected or secret. */
          privacy: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Rank every post published in a period by its results so far, whether it was made in Rizamo or in a network's own app. */
    "rizamo.list_post_performance": {
      input: {
        /**
         * The last this many complete days, up to yesterday. 30 when neither days nor from is given.
         * @minimum 1
         * @maximum 365
         */
        days?: number;
        /**
         * The first day, instead of days.
         * @format date
         */
        from?: string;
        /**
         * The last day, with from. Yesterday when left out.
         * @format date
         */
        to?: string;
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId?: string;
        /**
         * The IANA time zone the days are in. Left out, the profile's own.
         * @minLength 1
         */
        timeZone?: string;
        /** What to rank by. views when left out. */
        sort?: "views" | "reach" | "engagements" | "engagementRate" | "publishedAt";
        /** desc, the default, puts the highest first. */
        order?: "desc" | "asc";
        /**
         * Posts per page. 25 when left out.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * How many posts to skip.
         * @minimum 0
         */
        offset?: number;
      };
      output: {
        /** The first day. */
        from: string;
        /** The last day. */
        to: string;
        /** The time zone the days are in. */
        timeZone: string;
        /** How many posts the period has. */
        total: number;
        /** The posts. */
        items: Array<{
          /** The ID of the post on its network, in Rizamo. */
          networkPostId: string;
          /** The Rizamo post; null when it was made elsewhere. */
          postId: string | null;
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What was published. */
          format: string;
          /** The text. */
          caption?: string | null;
          /** The address of the post. */
          url?: string | null;
          /** When it was published. */
          publishedAt: string;
          /** Views so far. */
          views?: number;
          /** People reached so far. */
          reach?: number;
          /** Engagements so far. */
          engagements?: number;
          /** Engagements per 100 people reached. */
          engagementRate?: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the posts made in Rizamo, page by page, filtered by status, profile, account, dates or text. Posts made in the networks' own apps are not included. */
    "rizamo.list_posts": {
      input: {
        /** Only posts with this status. */
        status?: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId?: string;
        /**
         * The account ID, starting with acc_, from list_accounts.
         * @minLength 1
         */
        accountId?: string;
        /**
         * Only posts whose scheduled time, or creation time without one, is this or later.
         * @format date-time
         */
        from?: string;
        /**
         * Only posts whose scheduled time, or creation time without one, is this or earlier.
         * @format date-time
         */
        to?: string;
        /**
         * Only posts whose text contains this, in any case.
         * @minLength 1
         * @maxLength 200
         */
        q?: string;
        /** desc, the default, puts the latest first; asc the earliest. */
        order?: "desc" | "asc";
        /**
         * Posts per page. 100 when left out.
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
        /**
         * nextCursor from the previous page, sent with the same filters.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** The posts. */
        items: Array<{
          /** The post ID. */
          id: string;
          /** The profile the post belongs to. */
          profileId: string;
          /** The overall status. Each target has its own. */
          status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
          /** The shared text. */
          text: string;
          /** The shared media. */
          media?: Array<{
            /** The media ID, starting with med_. */
            id: string;
            /** image, video or document. */
            type: string;
            /** uploading, ready or failed. Only ready media can go on a post. */
            status: string;
            /** A link to the file that expires after a few hours. */
            url?: string | null;
            /** The description for people who cannot see it. */
            alt?: string;
            /** The file type, such as image/jpeg. */
            contentType?: string;
            /** The size in bytes. */
            size?: number;
            /** The width in pixels. */
            width?: number | null;
            /** The height in pixels. */
            height?: number | null;
            /** The length of a video in seconds. */
            duration?: number | null;
            [key: string]: unknown;
          }>;
          /** The post on each account. */
          targets: Array<{
            /** The account ID. */
            accountId: string;
            /** The social network. */
            network: string;
            /** What it publishes there. */
            format: string;
            /** pending, publishing, published, failed, or unknown when the network never confirmed. */
            status: string;
            /** The address of the published post, when the network gives one. */
            url?: string | null;
            /** Why it failed or is unknown, or a note on a published post. */
            error?: string | null;
            /** Why it is being held back, such as a daily posting limit. */
            waiting?: string | null;
            /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
            removal?: string | null;
            [key: string]: unknown;
          }>;
          /** When it goes or went out, in UTC. */
          scheduledAt: string | null;
          /** When it was published. */
          publishedAt?: string | null;
          /** When it was deleted. It can be restored for 30 days. */
          deletedAt?: string | null;
          [key: string]: unknown;
        }>;
        /** Send it as cursor to get the next page; null on the last page. */
        nextCursor: string | null;
        [key: string]: unknown;
      };
    };
    /** List the brands or clients the key can reach, each with its time zone. A post belongs to one profile and goes only to that profile's accounts. */
    "rizamo.list_profiles": {
      input: Record<string, never>;
      output: {
        /** Every profile the key reaches. */
        items: Array<{
          /** The profile ID, starting with prof_. */
          id: string;
          /** The profile's name. */
          name: string;
          /** Its IANA time zone. */
          timeZone: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the public channels of a Slack account's workspace. Every Slack post names one, as options.slack.channelId. */
    "rizamo.list_slack_channels": {
      input: {
        /**
         * The account ID, starting with acc_, from list_accounts.
         * @minLength 1
         */
        accountId: string;
      };
      output: {
        /** The account ID. */
        accountId: string;
        /** In the order the network gives them. */
        items: Array<{
          /** The channel ID. */
          id: string;
          /** The channel name, without the #. */
          name: string;
          /** How many people are in it. */
          members?: number | null;
          /** Whether Rizamo is already in it. If not, it joins with the first post. */
          joined: boolean;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Publish a post now, on every target that is not live yet, failed ones included; unknown ones are left alone. It answers before the networks do: read get_post until each target is published, failed or unknown. */
    "rizamo.publish_post": {
      input: {
        /**
         * The post ID, starting with post_, from create_post or list_posts.
         * @minLength 1
         */
        postId: string;
        /**
         * A new key for each new request, such as a UUID, up to 255 printable ASCII characters. Repeating the same request with the same key within 24 hours returns the first answer instead of acting twice.
         * @pattern ^(?=.*[!-~])[ -~]{1,255}$
         */
        idempotencyKey?: string;
      };
      output: {
        /** The post ID. */
        id: string;
        /** The profile the post belongs to. */
        profileId: string;
        /** The overall status. Each target has its own. */
        status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /** The shared text. */
        text: string;
        /** The shared media. */
        media?: Array<{
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        }>;
        /** The post on each account. */
        targets: Array<{
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What it publishes there. */
          format: string;
          /** pending, publishing, published, failed, or unknown when the network never confirmed. */
          status: string;
          /** The address of the published post, when the network gives one. */
          url?: string | null;
          /** Why it failed or is unknown, or a note on a published post. */
          error?: string | null;
          /** Why it is being held back, such as a daily posting limit. */
          waiting?: string | null;
          /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
          removal?: string | null;
          [key: string]: unknown;
        }>;
        /** When it goes or went out, in UTC. */
        scheduledAt: string | null;
        /** When it was published. */
        publishedAt?: string | null;
        /** When it was deleted. It can be restored for 30 days. */
        deletedAt?: string | null;
        [key: string]: unknown;
      };
    };
    /** Change a draft or scheduled post, schedule a draft, or move a scheduled post back to draft. What is left out stays as it is, but targets, mediaIds and chain replace the whole list. Targets already live do not change. */
    "rizamo.update_post": {
      input: Record<string, unknown>;
      output: {
        /** The post ID. */
        id: string;
        /** The profile the post belongs to. */
        profileId: string;
        /** The overall status. Each target has its own. */
        status: "draft" | "scheduled" | "published" | "partially_published" | "failed";
        /** The shared text. */
        text: string;
        /** The shared media. */
        media?: Array<{
          /** The media ID, starting with med_. */
          id: string;
          /** image, video or document. */
          type: string;
          /** uploading, ready or failed. Only ready media can go on a post. */
          status: string;
          /** A link to the file that expires after a few hours. */
          url?: string | null;
          /** The description for people who cannot see it. */
          alt?: string;
          /** The file type, such as image/jpeg. */
          contentType?: string;
          /** The size in bytes. */
          size?: number;
          /** The width in pixels. */
          width?: number | null;
          /** The height in pixels. */
          height?: number | null;
          /** The length of a video in seconds. */
          duration?: number | null;
          [key: string]: unknown;
        }>;
        /** The post on each account. */
        targets: Array<{
          /** The account ID. */
          accountId: string;
          /** The social network. */
          network: string;
          /** What it publishes there. */
          format: string;
          /** pending, publishing, published, failed, or unknown when the network never confirmed. */
          status: string;
          /** The address of the published post, when the network gives one. */
          url?: string | null;
          /** Why it failed or is unknown, or a note on a published post. */
          error?: string | null;
          /** Why it is being held back, such as a daily posting limit. */
          waiting?: string | null;
          /** After a delete: removed, not_supported when it is still live there, failed when the network refused, or kept. */
          removal?: string | null;
          [key: string]: unknown;
        }>;
        /** When it goes or went out, in UTC. */
        scheduledAt: string | null;
        /** When it was published. */
        publishedAt?: string | null;
        /** When it was deleted. It can be restored for 30 days. */
        deletedAt?: string | null;
        [key: string]: unknown;
      };
    };
    /** Check a post against every target network's rules without creating it. problems stop it now; for a draft, what would stop it when it goes out comes as warnings instead. Also says what Rizamo will change in the files and what X would charge. */
    "rizamo.validate_post": {
      input: {
        /**
         * The profile ID, starting with prof_, from list_profiles.
         * @minLength 1
         */
        profileId: string;
        /**
         * Where the post goes: one entry for each account and format, all in the same profile. The same account can take a reel and a story.
         * @minItems 1
         * @maxItems 100
         */
        targets: Array<{
          /**
           * The account ID, starting with acc_, from list_accounts.
           * @minLength 1
           */
          accountId: string;
          /** What to publish. Left out, the media decides: one video becomes a reel or video, several images a carousel, anything else a feed post. */
          format?: "feed" | "carousel" | "reel" | "story" | "video" | "short" | "photo" | "document" | "pin" | "event" | "offer";
          /** Text for this target only. Null or left out uses the post's text. */
          text?: string | null;
          /** Media IDs, starting with med_, from create_media, in the order they should appear. */
          mediaIds?: Array<string> | null;
          /** A comment to add right after the post goes out, where the network allows it. */
          firstComment?: string | null;
          /** Options for the target's own network, under that network's name. Every option of every network is listed at https://docs.rizamo.com/api/posts/create. */
          options?: {
            /** TikTok has no defaults: read get_tiktok_creator_info and ask the person before scheduling or publishing. To leave the choices to the TikTok app instead, send only draft: true. */
            tiktok?: {
              /** Send the post to the creator's TikTok inbox, to be finished in the TikTok app. */
              draft?: boolean;
              /** Turn comments off. Required to publish. */
              disableComments?: boolean;
              /** Turn Duet off. Required to publish a video. */
              disableDuet?: boolean;
              /** Turn Stitch off. Required to publish a video. */
              disableStitch?: boolean;
              /** The post promotes the person's own business. Required to publish. */
              isYourBrand?: boolean;
              /** The post is a paid partnership. Required to publish. */
              isBrandedContent?: boolean;
              /** Label the video as made with AI. Required to publish a video. */
              isAiGenerated?: boolean;
              /** Who can see a photo post. Required to publish photos. */
              privacyLevel?: "everyone" | "friends" | "followers" | "only_me";
              /** True only after the person saw the post, the account and these choices, and accepted TikTok's Music Usage Confirmation. Required to publish. */
              consent?: true;
              [key: string]: unknown;
            };
            /** YouTube options, such as title, privacy, tags and thumbnailMediaId. */
            youtube?: {
              /** Whether the video is made for kids, as the person declares it. Required to publish. */
              madeForKids?: boolean;
              /**
               * The video title. Left out, the first line of the text is used.
               * @maxLength 100
               */
              title?: string;
              /** Who can watch the video. Public when left out. */
              privacy?: "public" | "unlisted" | "private";
              [key: string]: unknown;
            };
            /** Pinterest options, such as title and link. */
            pinterest?: {
              /** The board that gets the Pin, from list_pinterest_boards. Required to publish. */
              boardId?: string;
              [key: string]: unknown;
            };
            /** Discord options, such as title and tagIds for a forum channel. */
            discord?: {
              /** The channel that gets the message, from list_discord_channels. Required to publish. */
              channelId?: string;
              [key: string]: unknown;
            };
            /** Slack options. */
            slack?: {
              /** The channel that gets the message, from list_slack_channels, or the ID of a private channel Rizamo was invited to. Required to publish. */
              channelId?: string;
              [key: string]: unknown;
            };
            /** LinkedIn options, such as poll and visibility. */
            linkedin?: {
              /**
               * The title shown on a document or video. Required for a document.
               * @maxLength 200
               */
              title?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
        }>;
        /**
         * The text of every target that has none of its own. Send an empty string for media without a caption.
         * @maxLength 25000
         */
        text: string;
        /**
         * Media IDs, starting with med_, from create_media, in the order they should appear.
         * @maxItems 50
         */
        mediaIds?: Array<string>;
        /**
         * Up to 24 more posts, each published as a reply to the one before. Networks without threads publish only the first post.
         * @maxItems 24
         */
        chain?: Array<{
          /**
           * Its text.
           * @maxLength 25000
           */
          text: string;
          /**
           * Media IDs, starting with med_, from create_media, in the order they should appear.
           * @maxItems 50
           */
          mediaIds?: Array<string>;
        }>;
        /** draft, the default, never publishes. scheduled needs a future scheduledAt or queue: true. */
        status?: "draft" | "scheduled";
        /**
         * When it goes out, with Z or an offset, such as 2027-01-15T09:00:00Z.
         * @format date-time
         */
        scheduledAt?: string;
        /** Schedule at the next free posting time of the profile's queue. Never together with scheduledAt. */
        queue?: boolean;
      };
      output: {
        /** True when the post can be created as it is. A draft can still have warnings to fix before it goes out. */
        ok: boolean;
        /** What has to change first. */
        problems: Array<{
          /** The account it is about; null for the whole post. */
          accountId: string | null;
          /** What is wrong and how to fix it. */
          message: string;
          [key: string]: unknown;
        }>;
        /** What does not stop it now. For a draft this includes what would stop it from going out, so fix these before publishing. */
        warnings: Array<{
          /** The account it is about; null for the whole post. */
          accountId: string | null;
          /** The warning. */
          message: string;
          [key: string]: unknown;
        }>;
        /** The format, file changes and cost of each target. */
        targets: Array<Record<string, unknown>>;
        /** When it would go out, in UTC. */
        scheduledAt: string | null;
        [key: string]: unknown;
      };
    };
  }
}
