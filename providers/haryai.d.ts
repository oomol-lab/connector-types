import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Start a Seedance or Kling video task from text, a first and last frame, or, on Seedance only, reference images, videos and audio, and return its id. The task is billed. If the outcome of a call is unknown, look for the task with list_video_tasks before creating it again. */
    "haryai.create_video_task": {
      input: Record<string, unknown>;
      output: {
        /**
         * The task id to poll with.
         * @minLength 1
         */
        taskId: string;
      };
    };
    /** Start a HappyWan or Wan 3.0 video task from text, a first and last frame, or reference media, and return its id. The task is billed, so do not repeat a call whose outcome is unknown without checking the account's usage first. */
    "haryai.create_wan_video_task": {
      input: {
        /**
         * A video model id whose api is dashscope in list_models, such as happywan or wan3.0-video.
         * @minLength 1
         */
        model: string;
        /**
         * What happens in the video. Refer to media as "image 1", "video 1" or "audio 1", in the order given.
         * @minLength 1
         */
        prompt: string;
        /**
         * Public HTTPS URL of the image the clip starts from.
         * @pattern ^https://
         * @format uri
         */
        firstFrameUrl?: string;
        /**
         * Public HTTPS URL of the image the clip ends on.
         * @pattern ^https://
         * @format uri
         */
        lastFrameUrl?: string;
        /**
         * Reference images. Frames and references cannot be combined.
         * @minItems 1
         * @maxItems 50
         */
        referenceImageUrls?: Array<string>;
        /**
         * Reference videos.
         * @minItems 1
         * @maxItems 10
         */
        referenceVideoUrls?: Array<string>;
        /**
         * Reference audio clips.
         * @minItems 1
         * @maxItems 10
         */
        referenceAudioUrls?: Array<string>;
        /**
         * Clip length in whole seconds, within the range list_models shows for the model. -1 lets the model choose and holds the price of its longest clip until the task ends.
         * @minimum -1
         * @maximum 45
         */
        duration: number;
        /** Output resolution. list_models shows which ones a model offers. */
        resolution?: "480p" | "720p" | "1080p";
        /** Output aspect ratio. adaptive follows the input media. */
        ratio?: "adaptive" | "21:9" | "16:9" | "4:3" | "1:1" | "3:4" | "9:16";
        /** Whether to generate sound with the video. */
        generateAudio?: boolean;
        /** Whether to add a watermark. */
        watermark?: boolean;
        /** Also return the last frame as an image. HappyWan only. */
        returnLastFrame?: boolean;
        /** How to use the reference media: as references for a new clip (reference), or to change (edit, with a duration of -1) or continue (extend) a reference video. The model decides when left out. HappyWan only. */
        referenceTask?: "reference" | "edit" | "extend";
        /** Container of the video file. HappyWan only. */
        outputFormat?: "mp4" | "mov";
        /**
         * Random seed. Wan 3.0 only.
         * @minimum 0
         * @maximum 2147483647
         */
        seed?: number;
        /** Let the model rewrite the prompt first. Wan 3.0 only. */
        promptExtend?: boolean;
      };
      output: {
        /**
         * The task id to poll with.
         * @minLength 1
         */
        taskId: string;
      };
    };
    /** Generate images from a prompt, or edit reference images, and wait for the result. Each image is billed. GPT-Image returns image bytes, which are saved to transit file storage. */
    "haryai.generate_image": {
      input: {
        /**
         * An image model id from list_models, such as gemini-nano-banana-3.
         * @minLength 1
         */
        model: string;
        /**
         * What to draw, or how to change the reference images.
         * @minLength 1
         */
        prompt: string;
        /**
         * Images to edit or follow, which HaryAI receives as uploads. At most 20 MiB each and 64 MiB together.
         * @minItems 1
         * @maxItems 16
         */
        referenceImageUrls?: Array<string>;
        /** Add a visible watermark on Seedream images. */
        watermark?: boolean;
        /**
         * Pixels as WIDTHxHEIGHT, such as 1536x1024. Seedream also takes the tiers 1K, 1.5K and 2K.
         * @minLength 1
         */
        size?: string;
        /**
         * Aspect ratio such as 16:9, instead of size. Nano Banana only.
         * @minLength 1
         */
        aspectRatio?: string;
        /** Size tier, instead of size. Nano Banana only. */
        imageSize?: "1K" | "2K" | "4K";
        /** Image quality. GPT-Image only. */
        quality?: "low" | "medium" | "high";
        /**
         * How many images to generate. Nano Banana takes 1 only.
         * @minimum 1
         * @maximum 10
         */
        count?: number;
      };
      output: {
        /** The images. */
        images: Array<{
          /** URL of the image. It is temporary: download the image within a day. */
          url: string;
        }>;
      };
    };
    /** Retrieve a Seedance or Kling video task with its status and, once it succeeded, the video URL. */
    "haryai.get_video_task": {
      input: {
        /**
         * The task id returned when the task was created.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        taskId: string;
      };
      output: {
        /** A video task. Poll until status is succeeded or failed. */
        task: {
          /**
           * The task id.
           * @minLength 1
           */
          id: string;
          /** The model the task runs. */
          model?: string;
          /** The task status. A cancelled or expired task is reported as failed. */
          status: "queued" | "running" | "succeeded" | "failed";
          /** The result, present once the task succeeded. */
          content?: {
            /** URL of the video. It needs no API key and expires after 24 hours. */
            video_url?: string;
            /** URL of the last frame, when returnLastFrame was set. It expires after 24 hours. */
            last_frame_url?: string;
            [key: string]: unknown;
          };
          /** Why the task failed. A failed task is refunded. */
          error?: {
            /** The error code. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            [key: string]: unknown;
          };
          /** The billing tokens of a finished Seedance task. */
          usage?: {
            /** Billed output tokens. */
            completion_tokens?: number;
            /** Billed tokens in total. */
            total_tokens?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve a HappyWan or Wan 3.0 video task with its status and, once it succeeded, the video URL. */
    "haryai.get_wan_video_task": {
      input: {
        /**
         * The task id returned when the task was created.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        taskId: string;
      };
      output: {
        /** A HappyWan or Wan task. Poll until task_status is SUCCEEDED, FAILED, CANCELED or UNKNOWN. */
        task: {
          /**
           * The task id.
           * @minLength 1
           */
          task_id?: string;
          /** The task status. UNKNOWN means there is no such task. */
          task_status: "PENDING" | "RUNNING" | "SUCCEEDED" | "FAILED" | "CANCELED" | "UNKNOWN";
          /** URL of the video once the task succeeded. It needs no API key and expires after 24 hours. */
          video_url?: string;
          /** URL of the last frame, when returnLastFrame was set. */
          last_frame_url?: string;
          /** The error code of a failed task, such as DataInspectionFailed for content moderation. */
          code?: string;
          /** A readable description of the failure. */
          message?: string;
          [key: string]: unknown;
        };
      };
    };
    /** List the video and image generation models the connected HaryAI key can use, with their limits and prices. Read it before creating a task. Free to call. */
    "haryai.list_models": {
      input: {
        /** Only list models that generate this kind of media. */
        type?: "video" | "image";
      };
      output: {
        /** The models. */
        models: Array<{
          /**
           * The model id the other actions take.
           * @minLength 1
           */
          id: string;
          /** The model display name. */
          display_name?: string;
          /** The media the model generates. */
          model_type: "video" | "image";
          /** The company that made the model. */
          owned_by?: string;
          /** What the model is suited to. */
          bestFor?: string;
          /** For a video model, the action to use: ark means create_video_task, dashscope means create_wan_video_task. */
          api?: string;
          /** Output resolutions of a video model. */
          resolutions?: Array<string>;
          /** Output sizes of an image model. */
          sizes?: Array<string>;
          /** Shortest (min) and longest (max) clip of a video model. */
          seconds?: Record<string, unknown>;
          /** Whether a video model can render a 480p draft first. */
          draft?: boolean;
          /** How many reference images, videos and audio clips the model takes. */
          references?: Record<string, unknown>;
          /** The price in USD with its unit. */
          price?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the account's Seedance and Kling video tasks of the last 7 days, newest first. */
    "haryai.list_video_tasks": {
      input: {
        /** Only list tasks with this status. */
        status?: "queued" | "running" | "succeeded" | "failed";
        /**
         * Only list tasks of this model id.
         * @minLength 1
         */
        model?: string;
        /**
         * Only list these tasks.
         * @minItems 1
         * @maxItems 100
         */
        taskIds?: Array<string>;
        /**
         * Page number, from 1.
         * @minimum 1
         * @maximum 500
         * @default 1
         */
        page?: number;
        /**
         * Tasks per page.
         * @minimum 1
         * @maximum 500
         * @default 20
         */
        pageSize?: number;
      };
      output: {
        /** The tasks on this page. */
        tasks: Array<{
          /**
           * The task id.
           * @minLength 1
           */
          id: string;
          /** The model the task runs. */
          model?: string;
          /** The task status. A cancelled or expired task is reported as failed. */
          status: "queued" | "running" | "succeeded" | "failed";
          /** The result, present once the task succeeded. */
          content?: {
            /** URL of the video. It needs no API key and expires after 24 hours. */
            video_url?: string;
            /** URL of the last frame, when returnLastFrame was set. It expires after 24 hours. */
            last_frame_url?: string;
            [key: string]: unknown;
          };
          /** Why the task failed. A failed task is refunded. */
          error?: {
            /** The error code. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            [key: string]: unknown;
          };
          /** The billing tokens of a finished Seedance task. */
          usage?: {
            /** Billed output tokens. */
            completion_tokens?: number;
            /** Billed tokens in total. */
            total_tokens?: number;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
        /**
         * How many tasks match in all.
         * @minimum 0
         */
        total: number;
      };
    };
    /** Render a succeeded 480p draft at 1080p, keeping its prompt, media, duration and ratio, and return the id of the new task. The task is billed. If the outcome of a call is unknown, look for the task with list_video_tasks before creating it again. */
    "haryai.render_video_draft": {
      input: {
        /**
         * The model id the draft was created with.
         * @minLength 1
         */
        model: string;
        /**
         * The task id returned when the task was created.
         * @minLength 1
         * @maxLength 256
         * @pattern \S
         */
        draftTaskId: string;
      };
      output: {
        /**
         * The task id to poll with.
         * @minLength 1
         */
        taskId: string;
      };
    };
  }
}
