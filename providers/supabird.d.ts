import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Save a draft in SupaBird. Nothing is published or scheduled. This is the right choice unless the user asked to schedule. */
    "supabird.create_draft": {
      input: Record<string, unknown>;
      output: {
        /** Draft ID. */
        id?: string;
        /** Draft text. */
        content?: string;
        /** Whether schedule_draft can schedule it. */
        schedulable?: boolean;
        [key: string]: unknown;
      };
    };
    /** Check the connection and get the SupaBird account behind the API key. */
    "supabird.get_account": {
      input: Record<string, never>;
      output: {
        /** Account name. */
        name?: string | null;
        /** Plan of the account. */
        plan?: string | null;
        /** Number of social sets. */
        social_sets_count?: number;
        [key: string]: unknown;
      };
    };
    /** Get the status of a job that schedule_post or schedule_draft returned. Jobs are kept for one hour. */
    "supabird.get_job": {
      input: {
        /**
         * Job ID.
         * @maxLength 200
         * @pattern ^[A-Za-z0-9_-]+$
         */
        job_id: string;
      };
      output: {
        /** Job ID. */
        id?: string;
        /** Job status. */
        status?: "running" | "completed" | "failed";
        /** HTTP status of the finished request. */
        http_status?: number;
        /** Result of a completed job. */
        result?: unknown;
        /** Why the job failed. */
        error?: string;
        [key: string]: unknown;
      };
    };
    /** Get one post with its status and its public URL on every network. */
    "supabird.get_post": {
      input: {
        /**
         * SupaBird post or draft ID.
         * @minLength 1
         * @maxLength 200
         * @pattern \S
         */
        id: string;
      };
      output: {
        /** Post ID. */
        id?: string;
        /** Post text. For a thread, the first post. */
        text?: string;
        /** Social set of the post. Null when the account has one set. */
        social_set?: Record<string, unknown> | null;
        /** Post status, for example scheduled, posted, draft, or unscheduled. */
        status?: string | null;
        /** Scheduled time. */
        scheduled_at?: string | null;
        /** Publishing time. */
        posted_at?: string | null;
        /** Every network the post goes to. */
        urls?: Array<{
          /** Network. */
          network?: string;
          /** Status on that network. */
          status?: string;
          /** Public address, once it is known. */
          url?: string | null;
          /** Why it failed on that network. */
          error?: string | null;
          [key: string]: unknown;
        }>;
        /** Public URLs of the post. */
        published_urls?: Array<{
          /** Network. */
          network?: string;
          /** Public address of the post. */
          url?: string;
          /** Status on that network. */
          status?: string;
          [key: string]: unknown;
        }>;
        /** Networks the post went out on whose URL is not known yet. */
        waiting_for_url?: Array<string>;
        [key: string]: unknown;
      };
    };
    /** List drafts that are not scheduled. */
    "supabird.list_drafts": {
      input: {
        /**
         * Social set name, ID, or one of its handles, from list_social_sets. Omit to read every set, or to write to the default set.
         * @minLength 1
         * @pattern \S
         */
        social_set?: string;
        /**
         * Posts per page.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * next_cursor from the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
      };
      output: {
        /** Posts, newest first. */
        data: Array<{
          /** Draft ID. */
          id?: string;
          /** Draft text. */
          content?: string;
          /** Whether schedule_draft can schedule it. */
          schedulable?: boolean;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** Cursor of the next page. */
        next_cursor: string | null;
        [key: string]: unknown;
      };
    };
    /** List published posts with their public URLs. */
    "supabird.list_published_posts": {
      input: {
        /**
         * Social set name, ID, or one of its handles, from list_social_sets. Omit to read every set, or to write to the default set.
         * @minLength 1
         * @pattern \S
         */
        social_set?: string;
        /**
         * Posts per page.
         * @minimum 1
         * @maximum 25
         */
        limit?: number;
        /**
         * next_cursor from the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
      };
      output: {
        /** Posts, newest first. */
        data: Array<{
          /** Post ID. */
          id?: string;
          /** Post text. For a thread, the first post. */
          text?: string;
          /** Social set of the post. Null when the account has one set. */
          social_set?: Record<string, unknown> | null;
          /** Publishing time. */
          posted_at?: string | null;
          /** Public URLs of the post. */
          published_urls?: Array<{
            /** Network. */
            network?: string;
            /** Public address of the post. */
            url?: string;
            /** Status on that network. */
            status?: string;
            [key: string]: unknown;
          }>;
          /** Networks the post went out on whose URL is not known yet. */
          waiting_for_url?: Array<string>;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** Cursor of the next page. */
        next_cursor: string | null;
        [key: string]: unknown;
      };
    };
    /** List posts that are waiting to be published. */
    "supabird.list_scheduled_posts": {
      input: {
        /**
         * Social set name, ID, or one of its handles, from list_social_sets. Omit to read every set, or to write to the default set.
         * @minLength 1
         * @pattern \S
         */
        social_set?: string;
        /**
         * Posts per page.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * next_cursor from the previous page.
         * @minLength 1
         * @pattern \S
         */
        cursor?: string;
      };
      output: {
        /** Posts, newest first. */
        data: Array<{
          /** Post ID. */
          id?: string;
          /** Post text. For a thread, the first post. */
          text?: string;
          /** Social set of the post. Null when the account has one set. */
          social_set?: Record<string, unknown> | null;
          /** scheduled, scheduled_not_confirmed, or posted for a scheduled repost. */
          status?: string;
          /** post or repost. */
          kind?: string;
          /** Scheduled time. */
          scheduled_at?: string | null;
          /** Networks it posts to. */
          networks?: Array<string>;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** Cursor of the next page. */
        next_cursor: string | null;
        [key: string]: unknown;
      };
    };
    /** List social sets and the social accounts connected to each. */
    "supabird.list_social_sets": {
      input: Record<string, never>;
      output: {
        /** Social sets. */
        data: Array<{
          /** Social set ID. */
          id?: string;
          /** Social set name. */
          name?: string;
          /** Whether this is the default set. */
          is_default?: boolean;
          /** Whether the set can post. */
          can_post?: boolean;
          /** Connected social accounts. */
          socials?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Schedule an existing draft to be published publicly. The draft keeps its text, media, and social set. Only use it when the user asked to schedule. */
    "supabird.schedule_draft": {
      input: Record<string, unknown>;
      output: {
        /** Post ID. */
        id?: string;
        /** scheduled, or running for a job. */
        status?: string;
        /** Scheduled time. */
        scheduled_at?: string | null;
        /** Job to check with get_job. */
        job_id?: string;
        [key: string]: unknown;
      };
    };
    /** Schedule a new post to be published publicly on the user's social accounts. Only use it when the user asked to schedule; otherwise use create_draft. If the call ends without an answer, check list_scheduled_posts before sending it again. */
    "supabird.schedule_post": {
      input: (Record<string, unknown>) & (Record<string, unknown>);
      output: {
        /** Post ID. */
        id?: string;
        /** scheduled, or running for a job. */
        status?: string;
        /** Scheduled time. */
        scheduled_at?: string | null;
        /** Job to check with get_job. */
        job_id?: string;
        [key: string]: unknown;
      };
    };
    /** Cancel a scheduled post on every network. A post that has not gone out moves back to drafts; a scheduled repost is cancelled. */
    "supabird.unschedule_post": {
      input: {
        /**
         * SupaBird post or draft ID.
         * @minLength 1
         * @maxLength 200
         * @pattern \S
         */
        id: string;
      };
      output: {
        /** Post ID. */
        id?: string;
        /** Status after the cancellation. */
        status?: string | null;
        /** Time it was scheduled for. */
        previous_scheduled_at?: string | null;
        /** What happened. */
        message?: string;
        [key: string]: unknown;
      };
    };
  }
}
