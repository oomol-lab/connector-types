import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Cancel a queued Higgsfield generation request. */
    "higgsfield_ai.cancel_request": {
      input: {
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
        /** Whether Higgsfield accepted the cancellation request. */
        accepted: boolean;
      };
    };
    /** Create and train a Higgsfield Soul ID custom character reference from image URLs. */
    "higgsfield_ai.create_custom_reference": {
      input: {
        /**
         * The display name for the custom character reference.
         * @minLength 1
         * @maxLength 100
         */
        name: string;
        /**
         * Publicly accessible reference image URLs used to train the custom reference.
         * @minItems 1
         * @maxItems 100
         */
        imageUrls: Array<string>;
        /** The Soul model version used to train the custom reference. */
        modelVersion?: "v1" | "v2" | "cinema";
      };
      output: {
        /**
         * The Higgsfield custom reference identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The display name of the custom reference.
         * @minLength 1
         */
        name: string;
        /** The Soul model version used to train the custom reference. */
        modelVersion: "v1" | "v2" | "cinema" | null;
        /** The current training status of the custom reference. */
        status: "not_ready" | "queued" | "in_progress" | "completed" | "failed";
        /**
         * The preview thumbnail URL for the custom reference.
         * @format uri
         */
        thumbnailUrl: string | null;
        /** The ISO 8601 timestamp when the custom reference was created. */
        createdAt: string | null;
        /** The ISO 8601 timestamp when custom reference training started. */
        inProgressAt: string | null;
        /** The failure reason when custom reference training failed. */
        failReason: string | null;
        /** The raw Higgsfield custom reference payload. */
        raw: Record<string, unknown>;
      };
    };
    /** Delete a Higgsfield Soul ID custom character reference. */
    "higgsfield_ai.delete_custom_reference": {
      input: {
        /**
         * The Higgsfield custom reference identifier.
         * @minLength 1
         */
        referenceId: string;
      };
      output: {
        /**
         * The Higgsfield custom reference identifier.
         * @minLength 1
         */
        referenceId: string;
        /** Whether Higgsfield deleted the custom reference. */
        deleted: boolean;
      };
    };
    /** Permanently delete stored outputs and data for a completed Higgsfield request. */
    "higgsfield_ai.delete_request_data": {
      input: {
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
        /**
         * The deletion status returned by Higgsfield.
         * @minLength 1
         */
        status: string;
      };
    };
    /** Retrieve training status and metadata for a Higgsfield Soul ID custom reference. */
    "higgsfield_ai.get_custom_reference": {
      input: {
        /**
         * The Higgsfield custom reference identifier.
         * @minLength 1
         */
        referenceId: string;
      };
      output: {
        /**
         * The Higgsfield custom reference identifier.
         * @minLength 1
         */
        id: string;
        /**
         * The display name of the custom reference.
         * @minLength 1
         */
        name: string;
        /** The Soul model version used to train the custom reference. */
        modelVersion: "v1" | "v2" | "cinema" | null;
        /** The current training status of the custom reference. */
        status: "not_ready" | "queued" | "in_progress" | "completed" | "failed";
        /**
         * The preview thumbnail URL for the custom reference.
         * @format uri
         */
        thumbnailUrl: string | null;
        /** The ISO 8601 timestamp when the custom reference was created. */
        createdAt: string | null;
        /** The ISO 8601 timestamp when custom reference training started. */
        inProgressAt: string | null;
        /** The failure reason when custom reference training failed. */
        failReason: string | null;
        /** The raw Higgsfield custom reference payload. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve the current status and outputs for a Higgsfield generation request. */
    "higgsfield_ai.get_request_status": {
      input: {
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /** The current Higgsfield request status. */
        status: "queued" | "in_progress" | "nsfw" | "failed" | "completed" | "canceled";
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
        /**
         * The Higgsfield status URL for this request.
         * @format uri
         */
        statusUrl: string | null;
        /**
         * The Higgsfield cancel URL for this request.
         * @format uri
         */
        cancelUrl: string | null;
        /** The ISO 8601 timestamp when generated outputs expire. */
        expiresAt: string | null;
        /** The retention duration in seconds after the request finishes before generated outputs expire. */
        expiresAfter: number | null;
        /** Generated image outputs when available. */
        images: Array<{
          /**
           * The generated image URL.
           * @format uri
           */
          url: string;
        }>;
        /** The generated video result. */
        video: {
          /**
           * The generated video URL.
           * @format uri
           */
          url: string;
        } | null;
        /** The generated audio result. */
        audio: {
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        } | null;
        /** Generated audio outputs when available. */
        audios: Array<{
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        }>;
        /** The Higgsfield error message when the request failed. */
        error: string | null;
        /** The raw Higgsfield response payload. */
        raw: Record<string, unknown>;
      };
    };
    /** List trained and in-progress Higgsfield Soul ID custom character references. */
    "higgsfield_ai.list_custom_references": {
      input: {
        /**
         * The 1-based page number to retrieve.
         * @minimum 1
         */
        page?: number;
        /**
         * The number of custom references to return per page.
         * @minimum 1
         */
        pageSize?: number;
      };
      output: {
        /**
         * The total number of custom references.
         * @minimum 0
         */
        total: number;
        /**
         * The current 1-based page number.
         * @minimum 1
         */
        page: number;
        /**
         * The number of items returned per page.
         * @minimum 1
         */
        pageSize: number;
        /**
         * The total number of available pages.
         * @minimum 0
         */
        totalPages: number;
        /** The custom references on this page. */
        items: Array<{
          /**
           * The Higgsfield custom reference identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The display name of the custom reference.
           * @minLength 1
           */
          name: string;
          /** The Soul model version used to train the custom reference. */
          modelVersion: "v1" | "v2" | "cinema" | null;
          /** The current training status of the custom reference. */
          status: "not_ready" | "queued" | "in_progress" | "completed" | "failed";
          /**
           * The preview thumbnail URL for the custom reference.
           * @format uri
           */
          thumbnailUrl: string | null;
          /** The ISO 8601 timestamp when the custom reference was created. */
          createdAt: string | null;
          /** The ISO 8601 timestamp when custom reference training started. */
          inProgressAt: string | null;
          /** The failure reason when custom reference training failed. */
          failReason: string | null;
          /** The raw Higgsfield custom reference payload. */
          raw: Record<string, unknown>;
        }>;
      };
    };
    /** List available Higgsfield DoP camera motion presets for video generation. */
    "higgsfield_ai.list_motions": {
      input: Record<string, never>;
      output: {
        /** Available camera motion presets. */
        motions: Array<{
          /**
           * The Higgsfield camera motion identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The display name of the camera motion.
           * @minLength 1
           */
          name: string;
          /** The description of the camera motion. */
          description: string | null;
          /**
           * The preview media URL for the camera motion.
           * @format uri
           */
          previewUrl: string | null;
          /** Whether the camera motion supports start and end frame control. */
          startEndFrame: boolean | null;
        }>;
      };
    };
    /** List available Higgsfield Soul preset styles for image generation. */
    "higgsfield_ai.list_soul_styles": {
      input: {
        /**
         * The Soul model version whose preset styles should be listed (defaults to v1 to match submit_image_generation).
         * @default "v1"
         */
        modelVersion?: "v1" | "v2";
      };
      output: {
        /** The Soul model version for the returned preset styles. */
        modelVersion: "v1" | "v2";
        /**
         * The matching Higgsfield image generation modelId to use with these styles.
         * @minLength 1
         */
        modelId: string;
        /** Available Soul preset styles. */
        styles: Array<{
          /**
           * The Higgsfield Soul style identifier.
           * @minLength 1
           */
          id: string;
          /**
           * The display name of the Soul style.
           * @minLength 1
           */
          name: string;
          /** The description of the Soul style. */
          description: string | null;
          /**
           * The preview image URL for the Soul style.
           * @format uri
           */
          previewUrl: string | null;
        }>;
      };
    };
    /** Submit a Higgsfield image generation request with optional Soul style, custom reference, and batch parameters. */
    "higgsfield_ai.submit_image_generation": {
      input: {
        /**
         * The text prompt describing the image to generate.
         * @minLength 1
         */
        prompt: string;
        /**
         * The Higgsfield model identifier to call.
         * @minLength 1
         */
        modelId?: string;
        /**
         * The image aspect ratio, such as 16:9 or 3:4.
         * @minLength 1
         */
        aspectRatio?: string;
        /**
         * The requested image resolution, such as 720p or 1080p.
         * @minLength 1
         */
        resolution?: string;
        /** Whether Higgsfield should automatically enhance the prompt. */
        enhancePrompt?: boolean;
        /**
         * The Soul style identifier returned by list_soul_styles.
         * @minLength 1
         */
        styleId?: string;
        /**
         * The strength of the selected Soul style between 0 and 1.
         * @minimum 0
         * @maximum 1
         */
        styleStrength?: number;
        /**
         * The Soul ID custom character reference identifier to apply; requires an explicit matching modelId (higgsfield-ai/soul/standard for v1, higgsfield-ai/soul/v2/standard for v2, or higgsfield-ai/soul/cinema for cinema).
         * @minLength 1
         */
        customReferenceId?: string;
        /**
         * The likeness strength of the custom character reference between 0 and 1.
         * @minimum 0
         * @maximum 1
         */
        customReferenceStrength?: number;
        /**
         * A publicly accessible reference image URL for visual guidance.
         * @format uri
         */
        imageReferenceUrl?: string;
        /**
         * The number of images to generate in one request (Higgsfield Soul models accept 1 or 4).
         * @minimum 1
         * @maximum 4
         */
        batchSize?: number;
        /**
         * The random seed for reproducible image generation.
         * @minimum 1
         */
        seed?: number;
        /** Whether the model camera should remain fixed. */
        cameraFixed?: boolean;
        /**
         * An optional idempotency key (1-255 visible ASCII characters) to safely deduplicate generation requests.
         * @minLength 1
         * @maxLength 255
         */
        idempotencyKey?: string;
        /**
         * The public webhook URL that Higgsfield should notify.
         * @format uri
         */
        webhookUrl?: string;
        /** Additional model-specific Higgsfield request arguments. */
        arguments?: Record<string, unknown>;
      };
      output: {
        /** The current Higgsfield request status. */
        status: "queued" | "in_progress" | "nsfw" | "failed" | "completed" | "canceled";
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
        /**
         * The Higgsfield status URL for this request.
         * @format uri
         */
        statusUrl: string | null;
        /**
         * The Higgsfield cancel URL for this request.
         * @format uri
         */
        cancelUrl: string | null;
        /** The ISO 8601 timestamp when generated outputs expire. */
        expiresAt: string | null;
        /** The retention duration in seconds after the request finishes before generated outputs expire. */
        expiresAfter: number | null;
        /** Generated image outputs when available. */
        images: Array<{
          /**
           * The generated image URL.
           * @format uri
           */
          url: string;
        }>;
        /** The generated video result. */
        video: {
          /**
           * The generated video URL.
           * @format uri
           */
          url: string;
        } | null;
        /** The generated audio result. */
        audio: {
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        } | null;
        /** Generated audio outputs when available. */
        audios: Array<{
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        }>;
        /** The Higgsfield error message when the request failed. */
        error: string | null;
        /** The raw Higgsfield response payload. */
        raw: Record<string, unknown>;
      };
    };
    /** Submit a Higgsfield video generation request for DoP, Cinema Studio, text-to-video, or image-to-video models. */
    "higgsfield_ai.submit_video_generation": {
      input: {
        /**
         * The prompt describing the video scene or camera animation.
         * @minLength 1
         */
        prompt: string;
        /**
         * The publicly accessible source image URL for image-to-video models.
         * @format uri
         */
        imageUrl?: string;
        /**
         * Publicly accessible reference or keyframe image URLs.
         * @minItems 1
         */
        imageUrls?: Array<string>;
        /**
         * The Higgsfield model identifier to call.
         * @minLength 1
         */
        modelId?: string;
        /**
         * The requested video duration in seconds.
         * @minimum 1
         */
        duration?: number;
        /**
         * The video aspect ratio, such as 16:9 or 9:16.
         * @minLength 1
         */
        aspectRatio?: string;
        /**
         * The requested video resolution, such as 720p or 1080p.
         * @minLength 1
         */
        resolution?: string;
        /**
         * DoP camera motion directives applied to the video generation.
         * @minItems 1
         */
        motions?: Array<{
          /**
           * The camera motion identifier returned by list_motions.
           * @minLength 1
           */
          id: string;
          /**
           * The motion strength between 0 and 1.
           * @minimum 0
           * @maximum 1
           */
          strength?: number;
        }>;
        /**
         * The camera movement preset name for models such as Cinema Studio.
         * @minLength 1
         */
        cameraMovement?: string;
        /** Whether the model should generate synchronized audio. */
        generateAudio?: boolean;
        /** Whether Higgsfield should automatically enhance the prompt. */
        enhancePrompt?: boolean;
        /**
         * The random seed for reproducible video generation.
         * @minimum 1
         */
        seed?: number;
        /**
         * An optional idempotency key (1-255 visible ASCII characters) to safely deduplicate generation requests.
         * @minLength 1
         * @maxLength 255
         */
        idempotencyKey?: string;
        /**
         * The public webhook URL that Higgsfield should notify.
         * @format uri
         */
        webhookUrl?: string;
        /** Additional model-specific Higgsfield request arguments. */
        arguments?: Record<string, unknown>;
      };
      output: {
        /** The current Higgsfield request status. */
        status: "queued" | "in_progress" | "nsfw" | "failed" | "completed" | "canceled";
        /**
         * The Higgsfield request identifier returned by submit.
         * @minLength 1
         */
        requestId: string;
        /**
         * The Higgsfield status URL for this request.
         * @format uri
         */
        statusUrl: string | null;
        /**
         * The Higgsfield cancel URL for this request.
         * @format uri
         */
        cancelUrl: string | null;
        /** The ISO 8601 timestamp when generated outputs expire. */
        expiresAt: string | null;
        /** The retention duration in seconds after the request finishes before generated outputs expire. */
        expiresAfter: number | null;
        /** Generated image outputs when available. */
        images: Array<{
          /**
           * The generated image URL.
           * @format uri
           */
          url: string;
        }>;
        /** The generated video result. */
        video: {
          /**
           * The generated video URL.
           * @format uri
           */
          url: string;
        } | null;
        /** The generated audio result. */
        audio: {
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        } | null;
        /** Generated audio outputs when available. */
        audios: Array<{
          /**
           * The generated audio URL.
           * @format uri
           */
          url: string;
        }>;
        /** The Higgsfield error message when the request failed. */
        error: string | null;
        /** The raw Higgsfield response payload. */
        raw: Record<string, unknown>;
      };
    };
  }
}
