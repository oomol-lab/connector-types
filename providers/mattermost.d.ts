import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a Mattermost post in a channel. */
    "mattermost.create_post": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        channelId: string;
        /**
         * The Markdown message body to post.
         * @minLength 1
         */
        message: string;
        /**
         * Optional root post ID for replying in a thread.
         * @minLength 1
         */
        rootId?: string;
        /** Optional Mattermost post props object. */
        props?: Record<string, unknown>;
      };
      output: {
        /** A Mattermost post object. file_ids contains attachment IDs accepted by get_file_info and download_file. */
        post: Record<string, unknown>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** Download a Mattermost image or other attachment and return a temporary download URL. Uses the connected account's access to the original file; public Mattermost file links are not required. */
    "mattermost.download_file": {
      input: {
        /**
         * A Mattermost attachment ID from a post's file_ids or list_post_files.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        fileId: string;
      };
      output: {
        /**
         * A Mattermost attachment ID from a post's file_ids or list_post_files.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        fileId: string;
        /** The attachment stored in temporary transit storage. Retrieve its bytes from transitUrl. */
        file: {
          /**
           * The temporary URL for retrieving the attachment bytes.
           * @format uri
           */
          transitUrl: string;
          /** The original filename. */
          name: string;
          /** The downloaded MIME type. */
          mimeType: string;
          /**
           * The downloaded file size in bytes.
           * @minimum 0
           */
          sizeBytes: number;
        };
      };
    };
    /** Retrieve one Mattermost channel by ID. */
    "mattermost.get_channel": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        channelId: string;
      };
      output: {
        /** A Mattermost API entity object. */
        channel: Record<string, unknown>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** Get the Mattermost user associated with the Personal Access Token. */
    "mattermost.get_current_user": {
      input: Record<string, never>;
      output: {
        /** A Mattermost API entity object. */
        user: Record<string, unknown>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** Get a Mattermost attachment's filename, MIME type, size, and image dimensions without downloading its contents. */
    "mattermost.get_file_info": {
      input: {
        /**
         * A Mattermost attachment ID from a post's file_ids or list_post_files.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        fileId: string;
      };
      output: {
        /** Mattermost attachment metadata, including image dimensions when available. */
        file: {
          /**
           * A Mattermost attachment ID from a post's file_ids or list_post_files.
           * @minLength 1
           * @pattern ^[^/?#]+$
           */
          id: string;
          /** The original filename. */
          name: string;
          /** The attachment MIME type, when supplied by Mattermost. */
          mime_type?: string;
          /**
           * The attachment size in bytes.
           * @minimum 0
           */
          size: number;
          /**
           * The image width in pixels, when available.
           * @minimum 0
           */
          width?: number;
          /**
           * The image height in pixels, when available.
           * @minimum 0
           */
          height?: number;
          [key: string]: unknown;
        };
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** Fetch a Mattermost post by ID. */
    "mattermost.get_post": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        postId: string;
      };
      output: {
        /** A Mattermost post object. file_ids contains attachment IDs accepted by get_file_info and download_file. */
        post: Record<string, unknown>;
      };
    };
    /** Retrieve one Mattermost team by ID. */
    "mattermost.get_team": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        teamId: string;
      };
      output: {
        /** A Mattermost API entity object. */
        team: Record<string, unknown>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** List Mattermost posts in a channel. */
    "mattermost.list_channel_posts": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        channelId: string;
        /**
         * The zero-based page number to request.
         * @minimum 0
         */
        page?: number;
        /**
         * The number of records to request per page.
         * @minimum 1
         */
        perPage?: number;
        /**
         * Only return posts created after this Unix timestamp in milliseconds.
         * @minimum 0
         */
        since?: number;
        /**
         * Return posts before this Mattermost post ID.
         * @minLength 1
         */
        beforePostId?: string;
        /**
         * Return posts after this Mattermost post ID.
         * @minLength 1
         */
        afterPostId?: string;
      };
      output: {
        /** Mattermost posts returned by the API in response order. */
        posts: Array<Record<string, unknown>>;
        /** Mattermost post IDs in response order. */
        order: Array<string>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** List metadata for a Mattermost post's attachments, including images. Use each file's id with download_file. */
    "mattermost.list_post_files": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        postId: string;
      };
      output: {
        /** The files attached to the post. */
        files: Array<{
          /**
           * A Mattermost attachment ID from a post's file_ids or list_post_files.
           * @minLength 1
           * @pattern ^[^/?#]+$
           */
          id: string;
          /** The original filename. */
          name: string;
          /** The attachment MIME type, when supplied by Mattermost. */
          mime_type?: string;
          /**
           * The attachment size in bytes.
           * @minimum 0
           */
          size: number;
          /**
           * The image width in pixels, when available.
           * @minimum 0
           */
          width?: number;
          /**
           * The image height in pixels, when available.
           * @minimum 0
           */
          height?: number;
          [key: string]: unknown;
        }>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** List public Mattermost channels in a team. */
    "mattermost.list_team_channels": {
      input: {
        /**
         * A Mattermost object ID.
         * @minLength 1
         * @pattern ^[^/?#]+$
         */
        teamId: string;
        /**
         * The zero-based page number to request.
         * @minimum 0
         */
        page?: number;
        /**
         * The number of records to request per page.
         * @minimum 1
         */
        perPage?: number;
      };
      output: {
        /** Mattermost channels returned by the API. */
        channels: Array<Record<string, unknown>>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
    /** List Mattermost teams visible to the current user. */
    "mattermost.list_user_teams": {
      input: Record<string, never>;
      output: {
        /** Mattermost teams returned by the API. */
        teams: Array<Record<string, unknown>>;
        /** The raw Mattermost API JSON response. */
        raw: unknown;
      };
    };
  }
}
