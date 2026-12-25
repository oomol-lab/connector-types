import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Retrieve a Kling AI task state and its generated video when available. */
    "kling.get_video_generation": {
      input: {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
      output: {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task creation Unix timestamp in milliseconds. */
        createdAt?: number;
        /** The task update Unix timestamp in milliseconds. */
        updatedAt?: number;
        /** The task is submitted or processing. */
        state: "processing";
      } | {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task creation Unix timestamp in milliseconds. */
        createdAt?: number;
        /** The task update Unix timestamp in milliseconds. */
        updatedAt?: number;
        /** The task succeeded. */
        state: "succeeded";
        /**
         * The generated video ID when reported. For Kling 4.5 Preview 480p drafts, pass this value as draftId to submit_draft_to_video.
         * @minLength 1
         */
        videoId?: string;
        /**
         * The temporary generated video URL.
         * @minLength 1
         */
        videoUrl: string;
        /**
         * The temporary watermarked video URL when requested.
         * @minLength 1
         */
        watermarkVideoUrl?: string;
        /** The generated video duration in seconds. */
        duration?: number;
        /** The generated video resolution when reported. */
        resolution?: string;
        /** The generated video frame rate when reported. */
        framesPerSecond?: number;
        /** How the generated video uses audio. */
        audioMode?: "off" | "native" | "original";
        /** The draft expiration Unix timestamp in milliseconds when reported for a 480p preview draft. */
        draftExpiresAt?: number;
      } | {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task creation Unix timestamp in milliseconds. */
        createdAt?: number;
        /** The task update Unix timestamp in milliseconds. */
        updatedAt?: number;
        /** The task is failed. */
        state: "failed";
        /** The terminal error reported for a Kling AI task. */
        error?: {
          /** The upstream terminal error code when available. */
          code?: string;
          /** The upstream terminal error message when available. */
          message?: string;
        };
      } | {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task creation Unix timestamp in milliseconds. */
        createdAt?: number;
        /** The task update Unix timestamp in milliseconds. */
        updatedAt?: number;
        /** The task is cancelled. */
        state: "cancelled";
        /** The terminal error reported for a Kling AI task. */
        error?: {
          /** The upstream terminal error code when available. */
          code?: string;
          /** The upstream terminal error message when available. */
          message?: string;
        };
      } | {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task creation Unix timestamp in milliseconds. */
        createdAt?: number;
        /** The task update Unix timestamp in milliseconds. */
        updatedAt?: number;
        /** The task is expired. */
        state: "expired";
        /** The terminal error reported for a Kling AI task. */
        error?: {
          /** The upstream terminal error code when available. */
          code?: string;
          /** The upstream terminal error message when available. */
          message?: string;
        };
      };
    };
    /** Convert a succeeded Kling 4.5 Preview 480p draft into a 1080p video asynchronously. */
    "kling.submit_draft_to_video": {
      input: {
        /**
         * The Kling AI model supporting draft-to-video conversion.
         * @default "kling-4.5-preview"
         */
        model?: "kling-4.5-preview";
        /**
         * The 480p draft video ID returned in videoId by a succeeded Kling 4.5 Preview task.
         * @minLength 1
         * @maxLength 1024
         */
        draftId: string;
        /**
         * Whether Kling AI should also generate a watermarked video.
         * @default false
         */
        watermark?: boolean;
      };
      output: {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
    };
    /** Submit an asynchronous Kling AI video generation task. */
    "kling.submit_video_generation": {
      input: Record<string, unknown>;
      output: {
        /**
         * The opaque Kling AI task handle returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
    };
  }
}
