import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a workspace folder for generated videos. */
    "heygen.create_folder": {
      input: {
        /**
         * Folder name.
         * @minLength 1
         */
        name: string;
        /**
         * Parent folder ID. Omit for the root.
         * @minLength 1
         */
        parent_id?: string;
        /** Folder type. */
        type?: "mixed" | "video" | "video_translate";
        /**
         * Reuse this key only to retry the same request within 24 hours.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9_:.-]+$
         */
        idempotency_key?: string;
      };
      output: {
        /**
         * Workspace folder ID.
         * @minLength 1
         */
        folder_id: string;
        /** Resource name. */
        name: string;
        /** Parent folder ID. */
        parent_id?: string | null;
        /** Folder type. */
        type: string;
        /** Whether the folder is in the trash. */
        is_trash: boolean;
        [key: string]: unknown;
      };
    };
    /** Delete an uploaded asset. */
    "heygen.delete_asset": {
      input: {
        /**
         * Uploaded asset ID.
         * @minLength 1
         */
        asset_id: string;
      };
      output: {
        /**
         * Uploaded asset ID.
         * @minLength 1
         */
        id: string;
        [key: string]: unknown;
      };
    };
    /** Delete a video by ID. */
    "heygen.delete_video": {
      input: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        video_id: string;
      };
      output: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        id: string;
        /** Whether the video was deleted. */
        deleted?: boolean;
        [key: string]: unknown;
      };
    };
    /** Render a video using template variables. */
    "heygen.generate_template_video": {
      input: {
        /**
         * Reuse this key only to retry the same request within 24 hours.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9_:.-]+$
         */
        idempotency_key?: string;
        /**
         * Video title.
         * @minLength 1
         */
        title?: string;
        /** Destination folder ID. Empty selects the root. */
        folder_id?: string;
        /**
         * Webhook URL for video results.
         * @format uri
         */
        callback_url?: string;
        /**
         * Identifier echoed in webhook events.
         * @minLength 1
         */
        callback_id?: string;
        /**
         * Glossary for custom pronunciations.
         * @minLength 1
         */
        brand_glossary_id?: string;
        /**
         * Template ID from list_templates.
         * @minLength 1
         */
        template_id: string;
        /** Edit the variables returned by get_template, preserving names and types. */
        variables: Record<string, {
            /** Text variable. */
            type: "text";
            /**
             * Replacement text.
             * @minLength 1
             * @maxLength 10000
             */
            content: string;
            [key: string]: unknown;
          } | {
            /** Character variable. */
            type: "character";
            /**
             * Look ID from list_avatar_looks.
             * @minLength 1
             */
            avatar_id: string;
            [key: string]: unknown;
          } | {
            /** Voice variable. */
            type: "voice";
            /**
             * Voice ID from list_voices.
             * @minLength 1
             */
            voice_id: string;
            /**
             * Native locale.
             * @minLength 1
             */
            locale?: string;
            [key: string]: unknown;
          } | {
            /** Media variable type. */
            type: "image" | "video" | "audio";
            /** A public URL, uploaded asset or inline file. */
            asset: {
              /** URL source. */
              type: "url";
              /**
               * Public media URL.
               * @format uri
               */
              url: string;
            } | {
              /** Asset source. */
              type: "asset_id";
              /**
               * Uploaded asset ID.
               * @minLength 1
               */
              asset_id: string;
            } | {
              /** Base64 source. */
              type: "base64";
              /**
               * MIME type.
               * @minLength 1
               */
              media_type: string;
              /**
               * Base64 content.
               * @minLength 1
               */
              data: string;
            };
            [key: string]: unknown;
          }>;
        /** Burn captions into the video. */
        caption?: boolean;
        /** Subtitle style settings. Implies captions. */
        subtitles?: Record<string, unknown>;
        /** Dimensions matching the template aspect ratio. */
        dimension?: {
          /**
           * Width in pixels.
           * @minimum 128
           * @maximum 4096
           */
          width: number;
          /**
           * Height in pixels.
           * @minimum 128
           * @maximum 4096
           */
          height: number;
        };
        /** Frames per second. */
        fps?: 25 | 30 | 60;
        /** Ordered scene IDs. Repeats are allowed. */
        scene_ids?: Array<string>;
        /** Move background tracks with scenes. */
        reorder_music?: boolean;
        /** Center replacement text vertically. */
        keep_text_vertically_centered?: boolean;
        /** Include a GIF preview in the webhook. */
        include_gif?: boolean;
        /** Make the share page public. Defaults to false. */
        enable_sharing?: boolean;
      };
      output: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        video_id: string;
        /** Initial rendering state. */
        status: string;
        [key: string]: unknown;
      };
    };
    /** Render an avatar, image, cinematic shot or multi-scene video. */
    "heygen.generate_video": {
      input: Record<string, unknown> | {
        /**
         * Reuse this key only to retry the same request within 24 hours.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9_:.-]+$
         */
        idempotency_key?: string;
        /**
         * Video title.
         * @minLength 1
         */
        title?: string;
        /** Destination folder ID. Empty selects the root. */
        folder_id?: string;
        /**
         * Webhook URL for video results.
         * @format uri
         */
        callback_url?: string;
        /**
         * Identifier echoed in webhook events.
         * @minLength 1
         */
        callback_id?: string;
        /**
         * Glossary for custom pronunciations.
         * @minLength 1
         */
        brand_glossary_id?: string;
        /** Output resolution. */
        resolution?: "720p" | "1080p" | "4k";
        /** Output aspect ratio. */
        aspect_ratio?: "16:9" | "9:16" | "4:5" | "5:4" | "1:1" | "auto";
        /** Rendering priority. */
        service_tier?: "default" | "fast";
        /** Caption file_format and style. */
        caption?: Record<string, unknown>;
        /** Watermark settings. */
        watermark?: Record<string, unknown>;
        /** Studio mode. */
        type: "studio";
        /**
         * Scenes in playback order.
         * @minItems 1
         * @maxItems 50
         */
        scenes: Array<{
          /** Avatar scene type. */
          type: "avatar_video";
          /** Avatar settings including one audio source and optional voice_id, engine and background. */
          input: Record<string, unknown>;
        } | {
          /** Scene media type. */
          type: "image" | "video";
          /** A public URL, uploaded asset or inline file. */
          source: {
            /** URL source. */
            type: "url";
            /**
             * Public media URL.
             * @format uri
             */
            url: string;
          } | {
            /** Asset source. */
            type: "asset_id";
            /**
             * Uploaded asset ID.
             * @minLength 1
             */
            asset_id: string;
          } | {
            /** Base64 source. */
            type: "base64";
            /**
             * MIME type.
             * @minLength 1
             */
            media_type: string;
            /**
             * Base64 content.
             * @minLength 1
             */
            data: string;
          };
          [key: string]: unknown;
        }>;
      } | {
        /**
         * Reuse this key only to retry the same request within 24 hours.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9_:.-]+$
         */
        idempotency_key?: string;
        /**
         * Video title.
         * @minLength 1
         */
        title?: string;
        /** Destination folder ID. Empty selects the root. */
        folder_id?: string;
        /** Cinematic mode. */
        type: "cinematic_avatar";
        /**
         * Describe the shot.
         * @minLength 1
         */
        prompt: string;
        /**
         * One to three looks as visual references.
         * @minItems 1
         * @maxItems 3
         */
        avatar_id: Array<string>;
        /** Additional reference media. */
        references?: Array<{
          /** URL source. */
          type: "url";
          /**
           * Public media URL.
           * @format uri
           */
          url: string;
        } | {
          /** Asset source. */
          type: "asset_id";
          /**
           * Uploaded asset ID.
           * @minLength 1
           */
          asset_id: string;
        } | {
          /** Base64 source. */
          type: "base64";
          /**
           * MIME type.
           * @minLength 1
           */
          media_type: string;
          /**
           * Base64 content.
           * @minLength 1
           */
          data: string;
        }>;
        /** Video model. */
        model?: "seedance_2" | "heygen_video_1";
        /** Output aspect ratio. */
        aspect_ratio?: "16:9" | "9:16" | "1:1";
        /** Output resolution. */
        resolution?: "720p" | "1080p";
        /** Use the default duration and omit duration. */
        auto_duration?: boolean;
        /**
         * Seconds, at least 5 for heygen_video_1.
         * @minimum 4
         * @maximum 15
         */
        duration?: number;
        /** Enhance the prompt before rendering. */
        enhance_prompt?: boolean;
      };
      output: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        video_id: string;
        /** Initial rendering state. */
        status: string;
        [key: string]: unknown;
      };
    };
    /** Get an uploaded asset by ID. */
    "heygen.get_asset": {
      input: {
        /**
         * Uploaded asset ID.
         * @minLength 1
         */
        asset_id: string;
      };
      output: {
        /**
         * Uploaded asset ID.
         * @minLength 1
         */
        id: string;
        /** Resource name. */
        name: string;
        /** Workspace username. */
        owner: string;
        /** Asset type. */
        type: string;
        /** Asset URL. */
        url?: string | null;
        [key: string]: unknown;
      };
    };
    /** Read an avatar group and its training status. */
    "heygen.get_avatar_group": {
      input: {
        /**
         * Avatar group ID.
         * @minLength 1
         */
        group_id: string;
      };
      output: {
        /**
         * Avatar group ID.
         * @minLength 1
         */
        id: string;
        /** Resource name. */
        name: string;
        /** Number of looks. */
        looks_count: number;
        [key: string]: unknown;
      };
    };
    /** Check a look, its supported engines and default voice. */
    "heygen.get_avatar_look": {
      input: {
        /**
         * Look ID from list_avatar_looks.
         * @minLength 1
         */
        look_id: string;
      };
      output: {
        /**
         * Look ID from list_avatar_looks.
         * @minLength 1
         */
        id: string;
        /** Resource name. */
        name: string;
        /** Avatar type. */
        avatar_type: string;
        /** Default narration voice. */
        default_voice_id?: string | null;
        /** Available rendering engines. */
        supported_api_engines?: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Get the current user and remaining balance or credits for their billing plan. */
    "heygen.get_current_user": {
      input: Record<string, never>;
      output: {
        /** Workspace username. */
        username: string;
        /** Account email. */
        email: string | null;
        /** Billing model. */
        billing_type?: string | null;
        /** Wallet currency and remaining_balance. */
        wallet?: Record<string, unknown> | null;
        /** Subscription plan and credits. */
        subscription?: Record<string, unknown> | null;
        /** Spending, cap and remaining_credits. */
        usage_based?: Record<string, unknown> | null;
        [key: string]: unknown;
      };
    };
    /** Check a folder by ID, including its trash status. */
    "heygen.get_folder": {
      input: {
        /**
         * Workspace folder ID.
         * @minLength 1
         */
        folder_id: string;
      };
      output: {
        /**
         * Workspace folder ID.
         * @minLength 1
         */
        folder_id: string;
        /** Resource name. */
        name: string;
        /** Parent folder ID. */
        parent_id?: string | null;
        /** Folder type. */
        type: string;
        /** Whether the folder is in the trash. */
        is_trash: boolean;
        [key: string]: unknown;
      };
    };
    /** Read template scenes and variable defaults before rendering. */
    "heygen.get_template": {
      input: {
        /**
         * Template ID from list_templates.
         * @minLength 1
         */
        template_id: string;
      };
      output: {
        /**
         * Template ID from list_templates.
         * @minLength 1
         */
        id: string;
        /** Named defaults for generate_template_video. */
        variables?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Check rendering progress and get video links or failure details. */
    "heygen.get_video_status": {
      input: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        video_id: string;
      };
      output: {
        /**
         * HeyGen video ID.
         * @minLength 1
         */
        id: string;
        /** Rendering state, typically pending, processing, completed or failed. */
        status: string;
        /** Download URL when complete. */
        video_url?: string | null;
        /** HeyGen video page. Access depends on sharing settings. */
        video_page_url?: string | null;
        /** Thumbnail URL. */
        thumbnail_url?: string | null;
        /** Subtitle URL. */
        subtitle_url?: string | null;
        /** Captioned video URL. */
        captioned_video_url?: string | null;
        /** GIF preview URL. */
        gif_url?: string | null;
        /** Duration in seconds. */
        duration?: number | null;
        /** Failure code. */
        failure_code?: string | null;
        /** Reason for failure. */
        failure_message?: string | null;
        [key: string]: unknown;
      };
    };
    /** List a workspace member's uploaded assets. */
    "heygen.list_assets": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
        /**
         * Workspace username. Defaults to the current user.
         * @minLength 1
         */
        username?: string;
        /** Folder ID. An empty string selects the root. */
        folder_id?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * Uploaded asset ID.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Workspace username. */
          owner: string;
          /** Asset type. */
          type: string;
          /** Asset URL. */
          url?: string | null;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** List avatar groups before selecting a look. */
    "heygen.list_avatar_groups": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
        /** Filter by avatar ownership. */
        ownership?: "public" | "private";
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * Avatar group ID.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Number of looks. */
          looks_count: number;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** Find looks to use as avatar_id in videos. */
    "heygen.list_avatar_looks": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 50
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
        /** Filter by avatar ownership. */
        ownership?: "public" | "private";
        /**
         * Avatar group ID.
         * @minLength 1
         */
        group_id?: string;
        /** Filter by avatar type. */
        avatar_type?: "studio_avatar" | "digital_twin" | "photo_avatar";
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * Look ID from list_avatar_looks.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          /** Avatar type. */
          avatar_type: string;
          /** Default narration voice. */
          default_voice_id?: string | null;
          /** Available rendering engines. */
          supported_api_engines?: Array<string>;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** List templates available for API rendering. */
    "heygen.list_templates": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * Template ID from list_templates.
           * @minLength 1
           */
          id: string;
          /** Resource name. */
          name: string;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** List videos by folder or title. */
    "heygen.list_videos": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
        /** Filter by folder ID. */
        folder_id?: string;
        /**
         * Part of the title.
         * @minLength 1
         */
        title?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * HeyGen video ID.
           * @minLength 1
           */
          id: string;
          /** Rendering state, typically pending, processing, completed or failed. */
          status: string;
          /** Download URL when complete. */
          video_url?: string | null;
          /** HeyGen video page. Access depends on sharing settings. */
          video_page_url?: string | null;
          /** Thumbnail URL. */
          thumbnail_url?: string | null;
          /** Subtitle URL. */
          subtitle_url?: string | null;
          /** Captioned video URL. */
          captioned_video_url?: string | null;
          /** GIF preview URL. */
          gif_url?: string | null;
          /** Duration in seconds. */
          duration?: number | null;
          /** Failure code. */
          failure_code?: string | null;
          /** Reason for failure. */
          failure_message?: string | null;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** Find narration voices. Choose public to search the HeyGen library. */
    "heygen.list_voices": {
      input: {
        /**
         * Maximum page size.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Use next_token with the same filters.
         * @minLength 1
         */
        token?: string;
        /** Defaults to private. Public pages contain up to 50 voices. */
        type?: "private" | "public";
        /**
         * Public voice language code.
         * @minLength 1
         */
        language?: string;
        /**
         * Native locale.
         * @minLength 1
         */
        locale?: string;
        /** Voice gender. */
        gender?: "male" | "female";
        /**
         * Age category.
         * @minLength 1
         */
        age?: string;
        /**
         * Up to 25 comma-separated tags.
         * @minLength 1
         */
        tags?: string;
        /**
         * Search public voices.
         * @minLength 1
         */
        query?: string;
      };
      output: {
        /** Results on this page. */
        data: Array<{
          /**
           * Voice ID from list_voices.
           * @minLength 1
           */
          voice_id: string;
          /** Resource name. */
          name: string;
          /** Audio preview URL. */
          preview_audio_url?: string | null;
          [key: string]: unknown;
        }>;
        /** Continue even after an empty page when true. */
        has_more: boolean;
        /** Cursor for the next request. */
        next_token: string | null;
        [key: string]: unknown;
      };
    };
    /** Upload an image, video, audio, PDF or SRT file to HeyGen. */
    "heygen.upload_asset": {
      input: {
        /**
         * Public download URL. Maximum 50 MB, or 32 MB for images.
         * @format uri
         */
        file_url: string;
        /**
         * File name with extension. Defaults to the URL file name.
         * @minLength 1
         */
        filename?: string;
        /**
         * Override the downloaded MIME type.
         * @minLength 1
         */
        mime_type?: string;
        /**
         * Reuse this key only to retry the same request within 24 hours.
         * @minLength 1
         * @maxLength 255
         * @pattern ^[A-Za-z0-9_:.-]+$
         */
        idempotency_key?: string;
      };
      output: {
        /**
         * Uploaded asset ID.
         * @minLength 1
         */
        asset_id: string;
        /** Asset URL. */
        url: string;
        /** MIME type. */
        mime_type: string;
        /** File size in bytes. */
        size_bytes: number;
        [key: string]: unknown;
      };
    };
  }
}
