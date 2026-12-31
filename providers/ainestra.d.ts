import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Run a zero-cost pre-flight video render cost estimate and parameter check before submitting a job. */
    "ainestra.estimate_video_cost": {
      input: {
        /**
         * Target video model ID (for example seedance-2.0-mini-720p or kling-v3-pro).
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * Clip duration in seconds.
         * @minimum 1
         * @maximum 60
         */
        seconds?: number;
        /**
         * Output aspect ratio (for example 16:9, 9:16, or 1:1).
         * @minLength 1
         * @pattern \S
         */
        aspect_ratio?: string;
        /**
         * Optional resolution tier (for example 720p or 1080p).
         * @minLength 1
         * @pattern \S
         */
        resolution?: string;
      };
      output: Record<string, unknown>;
    };
    /** Retrieve the current status and generated 3D mesh URLs for a submitted Ainestra Cloud 3D task. */
    "ainestra.get_3d_task": {
      input: {
        /**
         * Asynchronous task identifier returned by the submission action.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        task_id: string;
      };
      output: {
        /** Task identifier (mus_* or m3d_*). */
        id?: string;
        /** Object type (music.task or threed.task). */
        object?: string;
        /** Media domain (music or threed). */
        domain?: string;
        /** Task action (for example generate). */
        action?: string;
        /** Canonical model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, or expired). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud artifacts expire. */
        media_expires_at?: number;
        /** Generated output artifacts. */
        outputs?: Array<{
          /**
           * Zero-based output artifact index.
           * @minimum 0
           */
          index?: number;
          /** Artifact role (for example primary, cover, or render_preview). */
          role?: string;
          /** Artifact name. */
          name?: string;
          /** File format (for example mp3, glb, or webp). */
          format?: string;
          /** Artifact MIME type. */
          mime_type?: string;
          /**
           * Artifact size in bytes.
           * @minimum 0
           */
          size_bytes?: number;
          /**
           * Temporary signed CDN download URL.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        }>;
        /** Task billing hold and settlement summary. */
        usage?: {
          /** Billing currency code (USD). */
          currency?: string;
          /** Billing state (held, settled, refunded, or manual_review). */
          billing_state?: string;
          /** Pre-authorized hold amount in USD. */
          held_amount?: number;
          /** Final settled charge in USD. */
          actual_amount?: number;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve the current status and generated image assets for a submitted Ainestra Cloud image task. */
    "ainestra.get_image_task": {
      input: {
        /**
         * Asynchronous task identifier returned by the submission action.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        task_id: string;
      };
      output: {
        /** Image task identifier (imgtask_*). */
        id?: string;
        /** Task identifier alias returned alongside id. */
        task_id?: string;
        /** Object type (image.task). */
        object?: string;
        /** Current task status (processing, completed, or failed). */
        status?: string;
        /** HTTP status of the completed generation. */
        http_status?: number;
        /**
         * Temporary keyless direct URL for the first generated image when completed.
         * @format uri
         */
        image_url?: string;
        /** Relative polling path (/v1/images/tasks/{task_id}). */
        poll_url?: string;
        /** Unix timestamp when temporary hosted images expire. */
        expires_at?: number;
        /** Completed image generation result payload. */
        result?: {
          /** Generated image entries. */
          data?: Array<{
            /**
             * Temporary keyless direct image URL.
             * @format uri
             */
            url?: string;
            [key: string]: unknown;
          }>;
          /** Token usage summary. */
          usage?: Record<string, unknown>;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve the current status and generated audio tracks for a submitted Ainestra Cloud music task. */
    "ainestra.get_music_task": {
      input: {
        /**
         * Asynchronous task identifier returned by the submission action.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        task_id: string;
      };
      output: {
        /** Task identifier (mus_* or m3d_*). */
        id?: string;
        /** Object type (music.task or threed.task). */
        object?: string;
        /** Media domain (music or threed). */
        domain?: string;
        /** Task action (for example generate). */
        action?: string;
        /** Canonical model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, or expired). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud artifacts expire. */
        media_expires_at?: number;
        /** Generated output artifacts. */
        outputs?: Array<{
          /**
           * Zero-based output artifact index.
           * @minimum 0
           */
          index?: number;
          /** Artifact role (for example primary, cover, or render_preview). */
          role?: string;
          /** Artifact name. */
          name?: string;
          /** File format (for example mp3, glb, or webp). */
          format?: string;
          /** Artifact MIME type. */
          mime_type?: string;
          /**
           * Artifact size in bytes.
           * @minimum 0
           */
          size_bytes?: number;
          /**
           * Temporary signed CDN download URL.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        }>;
        /** Task billing hold and settlement summary. */
        usage?: {
          /** Billing currency code (USD). */
          currency?: string;
          /** Billing state (held, settled, refunded, or manual_review). */
          billing_state?: string;
          /** Pre-authorized hold amount in USD. */
          held_amount?: number;
          /** Final settled charge in USD. */
          actual_amount?: number;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve the current status and completed video output URL for a submitted Ainestra Cloud video task. */
    "ainestra.get_video_task": {
      input: {
        /**
         * Asynchronous task identifier returned by the submission action.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        task_id: string;
      };
      output: {
        /** Video task identifier (vid_*). */
        id?: string;
        /** Object type (video). */
        object?: string;
        /** Canonical video model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, expired, or ambiguous). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /**
         * Temporary signed CDN download URL when completed.
         * @format uri
         */
        video_url?: string;
        /** Relative authenticated download path (/v1/videos/{id}/content). */
        content_url?: string;
        /** Generated clip duration in seconds. */
        duration?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud media expires. */
        expires_at?: number;
        /** Billing state (held, settled, refunded, or manual_review). */
        billing_state?: string;
        /** Pre-authorized hold amount in USD. */
        held_amount?: number;
        /** Final settled charge in USD. */
        actual_amount?: number;
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List video generation models, capabilities, and supported aspect/duration options on Ainestra Cloud. */
    "ainestra.list_video_models": {
      input: Record<string, never>;
      output: {
        /** Available video models. */
        data?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Submit an asynchronous text-to-3D or image-to-3D mesh generation job on Ainestra Cloud with optional X-Max-Cost caps and caller-supplied Idempotency-Key replay protection. */
    "ainestra.submit_3d_generation": {
      input: Record<string, unknown>;
      output: {
        /** Task identifier (mus_* or m3d_*). */
        id?: string;
        /** Object type (music.task or threed.task). */
        object?: string;
        /** Media domain (music or threed). */
        domain?: string;
        /** Task action (for example generate). */
        action?: string;
        /** Canonical model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, or expired). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud artifacts expire. */
        media_expires_at?: number;
        /** Generated output artifacts. */
        outputs?: Array<{
          /**
           * Zero-based output artifact index.
           * @minimum 0
           */
          index?: number;
          /** Artifact role (for example primary, cover, or render_preview). */
          role?: string;
          /** Artifact name. */
          name?: string;
          /** File format (for example mp3, glb, or webp). */
          format?: string;
          /** Artifact MIME type. */
          mime_type?: string;
          /**
           * Artifact size in bytes.
           * @minimum 0
           */
          size_bytes?: number;
          /**
           * Temporary signed CDN download URL.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        }>;
        /** Task billing hold and settlement summary. */
        usage?: {
          /** Billing currency code (USD). */
          currency?: string;
          /** Billing state (held, settled, refunded, or manual_review). */
          billing_state?: string;
          /** Pre-authorized hold amount in USD. */
          held_amount?: number;
          /** Final settled charge in USD. */
          actual_amount?: number;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Submit an asynchronous high-resolution image generation job on Ainestra Cloud (returns temporary direct image URLs) with optional X-Max-Cost caps and caller-supplied Idempotency-Key. */
    "ainestra.submit_image_generation": {
      input: {
        /**
         * Image model ID (for example gpt-image-2.6-sunburst or seedream-5.5).
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * Visual description prompt for the image.
         * @minLength 1
         * @pattern \S
         */
        prompt: string;
        /** Background mode. Transparency requires PNG or WebP. */
        background?: "auto" | "transparent" | "opaque";
        /** Image encoding. */
        output_format?: "png" | "jpeg" | "webp";
        /**
         * Output resolution (for example 1024x1024 or 2048x2048).
         * @minLength 1
         * @pattern \S
         * @default "2048x2048"
         */
        size?: string;
        /**
         * Optional number of images to generate.
         * @minimum 1
         * @maximum 4
         */
        n?: number;
        /**
         * Optional USD spending ceiling sent via the X-Max-Cost header.
         * @minimum 0.01
         * @maximum 500
         */
        max_cost_usd?: number;
        /**
         * Optional caller-supplied Idempotency-Key header. Reuse the same key across retries of an identical payload to prevent duplicate paid submissions.
         * @minLength 1
         * @maxLength 128
         * @pattern \S
         */
        idempotency_key?: string;
      };
      output: {
        /** Image task identifier (imgtask_*). */
        id?: string;
        /** Task identifier alias returned alongside id. */
        task_id?: string;
        /** Object type (image.task). */
        object?: string;
        /** Current task status (processing, completed, or failed). */
        status?: string;
        /** HTTP status of the completed generation. */
        http_status?: number;
        /**
         * Temporary keyless direct URL for the first generated image when completed.
         * @format uri
         */
        image_url?: string;
        /** Relative polling path (/v1/images/tasks/{task_id}). */
        poll_url?: string;
        /** Unix timestamp when temporary hosted images expire. */
        expires_at?: number;
        /** Completed image generation result payload. */
        result?: {
          /** Generated image entries. */
          data?: Array<{
            /**
             * Temporary keyless direct image URL.
             * @format uri
             */
            url?: string;
            [key: string]: unknown;
          }>;
          /** Token usage summary. */
          usage?: Record<string, unknown>;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Submit an asynchronous song or instrumental music generation job on Ainestra Cloud with optional X-Max-Cost caps and caller-supplied Idempotency-Key replay protection. */
    "ainestra.submit_music_generation": {
      input: Record<string, unknown> | {
        custom: true;
        [key: string]: unknown;
      };
      output: {
        /** Task identifier (mus_* or m3d_*). */
        id?: string;
        /** Object type (music.task or threed.task). */
        object?: string;
        /** Media domain (music or threed). */
        domain?: string;
        /** Task action (for example generate). */
        action?: string;
        /** Canonical model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, or expired). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud artifacts expire. */
        media_expires_at?: number;
        /** Generated output artifacts. */
        outputs?: Array<{
          /**
           * Zero-based output artifact index.
           * @minimum 0
           */
          index?: number;
          /** Artifact role (for example primary, cover, or render_preview). */
          role?: string;
          /** Artifact name. */
          name?: string;
          /** File format (for example mp3, glb, or webp). */
          format?: string;
          /** Artifact MIME type. */
          mime_type?: string;
          /**
           * Artifact size in bytes.
           * @minimum 0
           */
          size_bytes?: number;
          /**
           * Temporary signed CDN download URL.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        }>;
        /** Task billing hold and settlement summary. */
        usage?: {
          /** Billing currency code (USD). */
          currency?: string;
          /** Billing state (held, settled, refunded, or manual_review). */
          billing_state?: string;
          /** Pre-authorized hold amount in USD. */
          held_amount?: number;
          /** Final settled charge in USD. */
          actual_amount?: number;
          [key: string]: unknown;
        };
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Submit an asynchronous text-to-video or image-to-video generation job on Ainestra Cloud with optional X-Max-Cost caps and caller-supplied Idempotency-Key replay protection. */
    "ainestra.submit_video_generation": {
      input: {
        /**
         * Video model ID (for example seedance-2.0-mini-720p, kling-v3-pro, or minimax-h3-O).
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * Scene, subject, camera movement, and lighting prompt.
         * @minLength 1
         * @pattern \S
         */
        prompt: string;
        /**
         * Target clip duration in seconds.
         * @minimum 1
         * @maximum 60
         * @default 5
         */
        seconds?: number;
        /**
         * Output aspect ratio (for example 16:9, 9:16, or 1:1).
         * @minLength 1
         * @pattern \S
         * @default "16:9"
         */
        aspect_ratio?: string;
        /**
         * Optional resolution tier (for example 720p or 1080p).
         * @minLength 1
         * @pattern \S
         */
        resolution?: string;
        /**
         * Last frame as a public HTTPS URL or an image data URI.
         * @pattern ^(https://|data:image/).+
         */
        last_frame?: string;
        /** Generate synchronized audio when the model supports it. */
        generate_audio?: boolean;
        /**
         * Optional public HTTPS first-frame reference image URL for image-to-video conditioning.
         * @minLength 10
         * @maxLength 2048
         * @pattern ^https://[^\s/@?#]+(?:[/?#]\S*)?$
         * @format uri
         */
        image_url?: string;
        /**
         * Optional USD spending ceiling sent via the X-Max-Cost header.
         * @minimum 0.01
         * @maximum 500
         */
        max_cost_usd?: number;
        /**
         * Optional caller-supplied Idempotency-Key header. Reuse the same key across retries of an identical payload to prevent duplicate paid submissions.
         * @minLength 1
         * @maxLength 128
         * @pattern \S
         */
        idempotency_key?: string;
      };
      output: {
        /** Video task identifier (vid_*). */
        id?: string;
        /** Object type (video). */
        object?: string;
        /** Canonical video model ID. */
        model?: string;
        /** Current task status (submitting, queued, in_progress, completed, failed, cancelled, expired, or ambiguous). */
        status?: string;
        /** Completion percentage (0-100). */
        progress?: number;
        /**
         * Temporary signed CDN download URL when completed.
         * @format uri
         */
        video_url?: string;
        /** Relative authenticated download path (/v1/videos/{id}/content). */
        content_url?: string;
        /** Generated clip duration in seconds. */
        duration?: number;
        /** Media availability state (none, ingesting, ready, fallback_gateway, or expired). */
        media_state?: string;
        /** Unix timestamp when temporary cloud media expires. */
        expires_at?: number;
        /** Billing state (held, settled, refunded, or manual_review). */
        billing_state?: string;
        /** Pre-authorized hold amount in USD. */
        held_amount?: number;
        /** Final settled charge in USD. */
        actual_amount?: number;
        /** Error details when a task fails. */
        error?: {
          /** Provider error code. */
          code?: string;
          /** Human-readable error message. */
          message?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
  }
}
