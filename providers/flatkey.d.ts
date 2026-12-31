import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a paid image from a prompt, or edit, combine, and follow reference images. Waits for the finished image, which can take a few minutes, and returns its download address. If the call ends without an answer, the order may still have been accepted, so do not repeat it blindly. */
    "flatkey.create_image": {
      input: {
        /**
         * Image model ID from list_models, for example gemini-nano-banana-3, gpt-image-2.6-flare, seedream-5-0, or grok-imagine-image-2.0.
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * What the image shows, or what to change in the reference images.
         * @minLength 1
         * @pattern \S
         */
        prompt: string;
        /**
         * Images to edit, combine, or follow in person, product, or style. Each model has its own limit.
         * @minItems 1
         * @maxItems 14
         */
        reference_image_urls?: Array<string>;
        /**
         * Aspect ratio, for example 1:1, 16:9, or 9:16. Only for Gemini and Grok models.
         * @minLength 1
         * @pattern \S
         */
        ratio?: string;
        /**
         * Resolution that the model offers, for example 1K, 2K, or 4K. Only for Gemini and Grok models.
         * @minLength 1
         * @pattern \S
         */
        resolution?: string;
        /**
         * Width and height in pixels, for example 1536x1024 for GPT Image and 2560x1440 for Seedream models. Seedream models also take 2K or 4K. Not accepted by Gemini and Grok models.
         * @minLength 1
         * @pattern \S
         */
        size?: string;
        /** Quality of a GPT Image model, which also sets its price. Not accepted by other models. */
        quality?: "low" | "medium" | "high";
      };
      output: {
        /** Generated images, normally one. */
        images: Array<{
          /**
           * Download address of the image. It is temporary and works without an API key, so save the image and treat the address as private.
           * @format uri
           */
          url: string;
        }>;
      };
    };
    /** Start a paid video generation from a prompt, a first and last frame, or reference images and videos. Returns a task ID at once; the video itself takes minutes, so check get_video about every 15 seconds. If the call ends without an answer, the order may still have been accepted, so do not repeat it blindly. */
    "flatkey.create_video": {
      input: {
        /**
         * Video model ID from list_models, for example seedance-2.0-mini, kling-4.0, wan3.0-video, or MiniMax-H3.
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * What happens in the video, what is said, and what is heard.
         * @minLength 1
         * @pattern \S
         */
        prompt: string;
        /**
         * Length in seconds. Each model has its own range, for example 4 to 15 for seedance-2.0-mini and 3 to 30 for kling-4.0.
         * @minimum 1
         * @maximum 45
         */
        duration: number;
        /**
         * Resolution that the model offers, for example 480p, 720p, or 1080p. MiniMax-H3 uses 768P and 2K.
         * @minLength 1
         * @pattern \S
         */
        resolution: string;
        /**
         * Aspect ratio, for example 16:9, 9:16, or 1:1. Not accepted by Kling models; MiniMax-H3 needs it when no file is given.
         * @minLength 1
         * @pattern \S
         */
        ratio?: string;
        /** Whether the video has sound. Not accepted by Kling models. */
        generate_audio?: boolean;
        /**
         * Image that the video starts with.
         * @minLength 10
         * @maxLength 2048
         * @pattern ^https://[^\s/@?#]+(?:[/?#]\S*)?$
         * @format uri
         */
        first_frame_url?: string;
        /**
         * Image that the video ends with. Needs first_frame_url. Not accepted by Grok models.
         * @minLength 10
         * @maxLength 2048
         * @pattern ^https://[^\s/@?#]+(?:[/?#]\S*)?$
         * @format uri
         */
        last_frame_url?: string;
        /**
         * Images of a person, product, or style to keep. Not accepted by Kling models; Grok and MiniMax models take either frames or reference files.
         * @minItems 1
         * @maxItems 50
         */
        reference_image_urls?: Array<string>;
        /**
         * MP4 or MOV clips to work from. Not accepted by Kling and Grok models.
         * @minItems 1
         * @maxItems 10
         */
        reference_video_urls?: Array<string>;
      };
      output: {
        /** Video task ID. */
        id?: string;
        /** Object type (video). */
        object?: string;
        /** Video model ID. */
        model?: string;
        /** Task status (queued, in_progress, completed, or failed). */
        status?: string;
        /** Progress from 0 to 100. */
        progress?: number;
        /** Unix timestamp of the request. */
        created_at?: number;
        /** Unix timestamp of the finished video. */
        completed_at?: number;
        /** Result of a completed task. */
        metadata?: {
          /**
           * Download address of the video. It works without an API key, so treat it as private.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        };
        /** Why the video failed. The reserved balance is refunded. */
        error?: {
          /** Human-readable error message. */
          message?: string;
          /** Error code. */
          code?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get the balance that is left on the account and what has been used, in US dollars. */
    "flatkey.get_balance": {
      input: Record<string, never>;
      output: {
        /** Balance left in USD. */
        remaining?: number;
        /** Total used in USD. */
        used?: number;
        [key: string]: unknown;
      };
    };
    /** Get the status of a video task and, once it is completed, the download address of the video. */
    "flatkey.get_video": {
      input: {
        /**
         * Task ID that create_video returned as id.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        task_id: string;
      };
      output: {
        /** Video task ID. */
        id?: string;
        /** Object type (video). */
        object?: string;
        /** Video model ID. */
        model?: string;
        /** Task status (queued, in_progress, completed, or failed). */
        status?: string;
        /** Progress from 0 to 100. */
        progress?: number;
        /** Unix timestamp of the request. */
        created_at?: number;
        /** Unix timestamp of the finished video. */
        completed_at?: number;
        /** Result of a completed task. */
        metadata?: {
          /**
           * Download address of the video. It works without an API key, so treat it as private.
           * @format uri
           */
          url?: string;
          [key: string]: unknown;
        };
        /** Why the video failed. The reserved balance is refunded. */
        error?: {
          /** Human-readable error message. */
          message?: string;
          /** Error code. */
          code?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List the models that the API key can use, optionally only those of one type. */
    "flatkey.list_models": {
      input: {
        /** Return only models of this type. */
        type?: "video" | "image" | "text" | "audio";
      };
      output: {
        /** Models. */
        data: Array<{
          /** Model ID to use in requests. */
          id?: string;
          /** What the model makes (video, image, text, or audio). */
          type?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
