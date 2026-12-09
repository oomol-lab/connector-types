import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a top-level or nested comment as a member or organization. Set parentCommentUrn for replies while entityUrn identifies the original post/activity. Requires the actor's corresponding social_feed write permission. */
    "linkedin_community.create_comment": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        actorUrn: string;
        /**
         * Post, activity, or comment URN identifying the conversation.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost|activity|comment):.+
         */
        entityUrn: string;
        /**
         * Parent comment's complete composite URN for a nested reply.
         * @minLength 1
         * @pattern ^urn:li:comment:.+
         */
        parentCommentUrn?: string;
        /** Native comment message with text and optional mention attributes. */
        message: {
          /**
           * Comment text.
           * @minLength 1
           */
          text: string;
          [key: string]: unknown;
        };
        /** Optional native comment content entities, such as images. */
        content?: Array<Record<string, unknown>>;
      };
      output: {
        /** Created comment ID when returned by LinkedIn. */
        commentId: string | null;
        /** The original LinkedIn response, including additional upstream fields. */
        comment: Record<string, unknown>;
      };
    };
    /** Publish a member or organization post. Omit content for text; use content.article for links, content.media.id for an AVAILABLE image/video/document, or content.multiImage for multiple images. Supports native Posts API content and distribution fields. Organization posting requires w_organization_social; member posting requires w_member_social. Does not upload media. */
    "linkedin_community.create_post": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        authorUrn: string;
        /**
         * Post text, up to 3,000 characters; may be empty for media or reshares.
         * @maxLength 3000
         */
        commentary: string;
        /** Native Posts API content, such as article, media, multiImage, poll, or celebration. Use get_image/get_video/get_document to await AVAILABLE before publishing media. */
        content?: Record<string, unknown>;
        /** Post audience; defaults to PUBLIC. LinkedIn validates audiences supported by the author. */
        visibility?: "PUBLIC" | "CONNECTIONS" | "LOGGED_IN" | "CONTAINER";
        /** Native Posts API distribution, including feedDistribution and targetEntities; defaults to MAIN_FEED without targeting. */
        distribution?: Record<string, unknown>;
        /** Post lifecycle state; defaults to PUBLISHED. */
        lifecycleState?: "PUBLISHED";
        /** Whether to disable resharing; defaults to false. */
        disableReshare?: boolean;
        /** Native reshare context; parent is the original post URN. */
        reshareContext?: Record<string, unknown>;
        /** Native sponsored-content context; requires separate Advertising product access on the same OAuth app. */
        adContext?: Record<string, unknown>;
        /**
         * Optional native container URN for a container-scoped post.
         * @minLength 1
         */
        container?: string;
      };
      output: {
        /**
         * Post URN, such as urn:li:share:123 or urn:li:ugcPost:123.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost):.+
         */
        postUrn: string;
        /** The original LinkedIn response, including additional upstream fields. */
        raw: Record<string, unknown>;
      };
    };
    /** Delete a comment. Supply actorUrn when deleting as an organization; omission uses the authenticated member. */
    "linkedin_community.delete_comment": {
      input: {
        /**
         * Post, activity, or comment URN identifying the conversation.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost|activity|comment):.+
         */
        entityUrn: string;
        /**
         * Comment ID, not the composite comment URN.
         * @minLength 1
         */
        commentId: string;
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        actorUrn?: string;
      };
      output: {
        /** Whether LinkedIn accepted the deletion. */
        deleted: boolean;
      };
    };
    /** Delete a post or reshare by its original share or ugcPost URN using the current Posts API. */
    "linkedin_community.delete_post": {
      input: {
        /**
         * Post URN, such as urn:li:share:123 or urn:li:ugcPost:123.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost):.+
         */
        postUrn: string;
      };
      output: {
        /** Whether LinkedIn accepted the deletion. */
        deleted: boolean;
      };
    };
    /** Read the authenticated member's basic profile and app-scoped person URN. Uses Community Management r_basicprofile, not OpenID Connect. */
    "linkedin_community.get_current_member": {
      input: Record<string, never>;
      output: {
        /**
         * Person URN of the authenticated member.
         * @minLength 1
         */
        memberUrn: string;
        /** The original LinkedIn response, including additional upstream fields. */
        profile: Record<string, unknown>;
      };
    };
    /** Read document metadata and processing status. AVAILABLE means ready to publish; PROCESSING_FAILED is terminal. Access is checked against the media owner and this connection. */
    "linkedin_community.get_document": {
      input: {
        /**
         * LinkedIn document URN returned by upload_document.
         * @minLength 1
         * @pattern ^urn:li:document:.+
         */
        mediaUrn: string;
      };
      output: {
        /**
         * LinkedIn document URN returned by upload_document.
         * @minLength 1
         * @pattern ^urn:li:document:.+
         */
        mediaUrn: string;
        /** Upstream media status, including WAITING_UPLOAD, PROCESSING, AVAILABLE, or PROCESSING_FAILED. */
        status: string;
        /** The original LinkedIn response, including additional upstream fields. */
        media: Record<string, unknown>;
      };
    };
    /** Read an organization's total follower count using networkSizes. */
    "linkedin_community.get_follower_count": {
      input: {
        /**
         * Organization URN, such as urn:li:organization:123.
         * @minLength 1
         * @pattern ^urn:li:organization:.+
         */
        organizationUrn: string;
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        result: Record<string, unknown>;
      };
    };
    /** Read organization follower statistics. Omit timeRange for lifetime aggregates; supply timeRange and granularity for time buckets. LinkedIn determines available demographic breakdowns. */
    "linkedin_community.get_follower_statistics": {
      input: {
        /**
         * Organization URN, such as urn:li:organization:123.
         * @minLength 1
         * @pattern ^urn:li:organization:.+
         */
        organizationUrn: string;
        /** Native LinkedIn time range in Unix milliseconds; boundary semantics depend on the statistics endpoint. */
        timeRange?: {
          /**
           * Start time in Unix milliseconds.
           * @minimum 0
           */
          start: number;
          /**
           * End time in Unix milliseconds.
           * @minimum 0
           */
          end?: number;
        };
        /** Time bucket granularity; defaults to DAY when timeRange is supplied. */
        granularity?: "DAY" | "WEEK" | "MONTH";
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        statistics: Record<string, unknown>;
      };
    };
    /** Read image metadata and processing status. AVAILABLE means ready to publish; PROCESSING_FAILED is terminal. Image reads require a read-capable grant; a member-only w_member_social grant cannot read image status. */
    "linkedin_community.get_image": {
      input: {
        /**
         * LinkedIn image URN returned by upload_image.
         * @minLength 1
         * @pattern ^urn:li:image:.+
         */
        mediaUrn: string;
      };
      output: {
        /**
         * LinkedIn image URN returned by upload_image.
         * @minLength 1
         * @pattern ^urn:li:image:.+
         */
        mediaUrn: string;
        /** Upstream media status, including WAITING_UPLOAD, PROCESSING, AVAILABLE, or PROCESSING_FAILED. */
        status: string;
        /** The original LinkedIn response, including additional upstream fields. */
        media: Record<string, unknown>;
      };
    };
    /** Retrieve an organization by its numeric ID, subject to the connected member's access. */
    "linkedin_community.get_organization": {
      input: {
        /**
         * Numeric organization ID without the URN prefix.
         * @minLength 1
         * @pattern ^[0-9]+$
         */
        organizationId: string;
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        organization: Record<string, unknown>;
      };
    };
    /** Read organization page statistics. Omit timeRange for lifetime aggregates; supply timeRange and granularity for time buckets. LinkedIn determines available demographic breakdowns. */
    "linkedin_community.get_page_statistics": {
      input: {
        /**
         * Organization URN, such as urn:li:organization:123.
         * @minLength 1
         * @pattern ^urn:li:organization:.+
         */
        organizationUrn: string;
        /** Native LinkedIn time range in Unix milliseconds; boundary semantics depend on the statistics endpoint. */
        timeRange?: {
          /**
           * Start time in Unix milliseconds.
           * @minimum 0
           */
          start?: number;
          /**
           * End time in Unix milliseconds.
           * @minimum 0
           */
          end?: number;
        };
        /** Time bucket granularity; defaults to DAY when timeRange is supplied. */
        granularity?: "DAY" | "MONTH";
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        statistics: Record<string, unknown>;
      };
    };
    /** Read a post's content and metadata. Organization reads require r_organization_social; member reads require separately approved restricted r_member_social, which is not requested by default. */
    "linkedin_community.get_post": {
      input: {
        /**
         * Post URN, such as urn:li:share:123 or urn:li:ugcPost:123.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost):.+
         */
        postUrn: string;
        /** Read the published READER view or the author's AUTHOR view. */
        viewContext?: "READER" | "AUTHOR";
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        post: Record<string, unknown>;
      };
    };
    /** Read organization share statistics. Omit timeRange for lifetime aggregates; supply timeRange and granularity for time buckets. Share statistics cover organic activity only; optionally filter shareUrns or ugcPostUrns. Time ranges cannot be combined with individual post filters. This endpoint does not support pagination. */
    "linkedin_community.get_share_statistics": {
      input: {
        /**
         * Organization URN, such as urn:li:organization:123.
         * @minLength 1
         * @pattern ^urn:li:organization:.+
         */
        organizationUrn: string;
        /** Native LinkedIn time range in Unix milliseconds; boundary semantics depend on the statistics endpoint. */
        timeRange?: {
          /**
           * Start time in Unix milliseconds.
           * @minimum 0
           */
          start?: number;
          /**
           * End time in Unix milliseconds.
           * @minimum 0
           */
          end?: number;
        };
        /** Time bucket granularity; defaults to DAY when timeRange is supplied. */
        granularity?: "DAY" | "MONTH";
        /**
         * Optional original share URNs to filter.
         * @minItems 1
         */
        shareUrns?: Array<string>;
        /**
         * Optional original UGC post URNs to filter.
         * @minItems 1
         */
        ugcPostUrns?: Array<string>;
      };
      output: {
        /** The original LinkedIn response, including additional upstream fields. */
        statistics: Record<string, unknown>;
      };
    };
    /** Read video metadata and processing status. AVAILABLE means ready to publish; PROCESSING_FAILED is terminal. Access is checked against the media owner and this connection. */
    "linkedin_community.get_video": {
      input: {
        /**
         * LinkedIn video URN returned by upload_video.
         * @minLength 1
         * @pattern ^urn:li:video:.+
         */
        mediaUrn: string;
      };
      output: {
        /**
         * LinkedIn video URN returned by upload_video.
         * @minLength 1
         * @pattern ^urn:li:video:.+
         */
        mediaUrn: string;
        /** Upstream media status, including WAITING_UPLOAD, PROCESSING, AVAILABLE, or PROCESSING_FAILED. */
        status: string;
        /** The original LinkedIn response, including additional upstream fields. */
        media: Record<string, unknown>;
      };
    };
    /** List comments on a post or replies to a comment. Organization reads require r_organization_social_feed; member-feed reads require separately approved restricted permissions. */
    "linkedin_community.list_comments": {
      input: {
        /**
         * Post, activity, or comment URN identifying the conversation.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost|activity|comment):.+
         */
        entityUrn: string;
        /**
         * Zero-based page offset; defaults to 0.
         * @minimum 0
         */
        start?: number;
        /**
         * Requested page size; defaults to 10. LinkedIn applies endpoint-specific limits.
         * @minimum 1
         */
        count?: number;
      };
      output: {
        /** Results in this page. */
        items: Array<Record<string, unknown>>;
        /** Next offset, or null when no next page is available. */
        nextStart: number | null;
        /** The original LinkedIn response, including additional upstream fields. */
        raw: Record<string, unknown>;
      };
    };
    /** List the authenticated member's organization access records. Defaults to APPROVED relationships; use each organization URN with get_organization. A relationship does not guarantee every action is permitted. */
    "linkedin_community.list_organization_access": {
      input: {
        /**
         * Zero-based page offset; defaults to 0.
         * @minimum 0
         */
        start?: number;
        /**
         * Requested page size; defaults to 10. LinkedIn applies endpoint-specific limits.
         * @minimum 1
         */
        count?: number;
        /**
         * Optional LinkedIn organization role, such as ADMINISTRATOR or CONTENT_ADMIN.
         * @minLength 1
         */
        role?: string;
        /**
         * Relationship state; defaults to APPROVED.
         * @minLength 1
         */
        state?: string;
      };
      output: {
        /** Results in this page. */
        items: Array<Record<string, unknown>>;
        /** Next offset, or null when no next page is available. */
        nextStart: number | null;
        /** The original LinkedIn response, including additional upstream fields. */
        raw: Record<string, unknown>;
      };
    };
    /** List posts by member or organization author. Follow nextStart even when a page is short. Member reads require restricted r_member_social and are not enabled by default. */
    "linkedin_community.list_posts": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        authorUrn: string;
        /**
         * Zero-based page offset; defaults to 0.
         * @minimum 0
         */
        start?: number;
        /**
         * Requested page size; defaults to 10, up to 100.
         * @minimum 1
         * @maximum 100
         */
        count?: number;
        /** Read the published READER view or the author's AUTHOR view. */
        viewContext?: "READER" | "AUTHOR";
        /** Descending sort order; defaults to LAST_MODIFIED. */
        sortBy?: "LAST_MODIFIED" | "CREATED";
      };
      output: {
        /** Results in this page. */
        items: Array<Record<string, unknown>>;
        /** Next offset, or null when no next page is available. */
        nextStart: number | null;
        /** The original LinkedIn response, including additional upstream fields. */
        raw: Record<string, unknown>;
      };
    };
    /** List reactions on a post or comment with pagination. Organization reads require r_organization_social_feed; member-feed reads require separately approved restricted permissions. */
    "linkedin_community.list_reactions": {
      input: {
        /**
         * Post, activity, or comment URN identifying the conversation.
         * @minLength 1
         * @pattern ^urn:li:(share|ugcPost|activity|comment):.+
         */
        entityUrn: string;
        /**
         * Zero-based page offset; defaults to 0.
         * @minimum 0
         */
        start?: number;
        /**
         * Requested page size; defaults to 10. LinkedIn applies endpoint-specific limits.
         * @minimum 1
         */
        count?: number;
        /** Reaction ordering; defaults to REVERSE_CHRONOLOGICAL. */
        sort?: "REVERSE_CHRONOLOGICAL" | "CHRONOLOGICAL" | "RELEVANCE";
      };
      output: {
        /** Results in this page. */
        items: Array<Record<string, unknown>>;
        /** Next offset, or null when no next page is available. */
        nextStart: number | null;
        /** The original LinkedIn response, including additional upstream fields. */
        raw: Record<string, unknown>;
      };
    };
    /** Upload a document from a public URL, including initialization and binary transfer. Returns a mediaUrn for get_document; use its async result to wait for AVAILABLE before publishing. Does not publish a post. */
    "linkedin_community.upload_document": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        ownerUrn: string;
        /**
         * Public PDF, PPT/PPTX, or DOC/DOCX download URL; at most 100 MiB and 300 pages.
         * @format uri
         */
        fileUrl: string;
        /** Additional native initializeUploadRequest options, such as mediaLibraryMetadata or linkbackContext. Owner, file size, and video attachment flags are derived by the connector. */
        uploadOptions?: Record<string, unknown>;
      };
      output: {
        /**
         * LinkedIn document URN returned by upload_document.
         * @minLength 1
         * @pattern ^urn:li:document:.+
         */
        mediaUrn: string;
        /** Whether all required upload steps succeeded; not a readiness signal. */
        uploaded: boolean;
      };
    };
    /** Upload an image from a public URL, including initialization and binary transfer. Returns a mediaUrn for get_image; use its async result to wait for AVAILABLE before publishing. Does not publish a post. */
    "linkedin_community.upload_image": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        ownerUrn: string;
        /**
         * Public JPG, PNG, or GIF download URL; connector limit 20 MiB. LinkedIn applies pixel and frame limits.
         * @format uri
         */
        fileUrl: string;
        /** Additional native initializeUploadRequest options, such as mediaLibraryMetadata or linkbackContext. Owner, file size, and video attachment flags are derived by the connector. */
        uploadOptions?: Record<string, unknown>;
      };
      output: {
        /**
         * LinkedIn image URN returned by upload_image.
         * @minLength 1
         * @pattern ^urn:li:image:.+
         */
        mediaUrn: string;
        /** Whether all required upload steps succeeded; not a readiness signal. */
        uploaded: boolean;
      };
    };
    /** Upload a video from a public URL, including initialization, multipart upload, and finalization. Returns a mediaUrn for get_video; use its async result to wait for AVAILABLE before publishing. Does not publish a post. */
    "linkedin_community.upload_video": {
      input: {
        /**
         * Member or organization URN authorized for this connection.
         * @minLength 1
         * @pattern ^urn:li:(person|organization|organizationBrand):.+
         */
        ownerUrn: string;
        /**
         * Public video download URL, up to the API's 5 GiB upload ceiling; LinkedIn applies format and duration rules. The connector allows ten minutes for transfer.
         * @format uri
         */
        fileUrl: string;
        /** Additional native initializeUploadRequest options, such as mediaLibraryMetadata or linkbackContext. Owner, file size, and video attachment flags are derived by the connector. */
        uploadOptions?: Record<string, unknown>;
        /**
         * Optional public English SRT captions download URL; at most 20 MiB.
         * @format uri
         */
        captionsUrl?: string;
        /** Native caption upload metadata; defaults to English SRT closed captions from USER_PROVIDED. */
        captionMetadata?: Record<string, unknown>;
        /**
         * Optional public thumbnail download URL; at most 20 MiB.
         * @format uri
         */
        thumbnailUrl?: string;
      };
      output: {
        /**
         * LinkedIn video URN returned by upload_video.
         * @minLength 1
         * @pattern ^urn:li:video:.+
         */
        mediaUrn: string;
        /** Whether all required upload steps succeeded; not a readiness signal. */
        uploaded: boolean;
      };
    };
  }
}
