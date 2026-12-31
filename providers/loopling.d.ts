import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Cancel a loopling video that is still waiting, at no charge. Once rendering has started, loopling refuses the cancellation and the video runs on. */
    "loopling.cancel_video": {
      input: {
        /**
         * The video id returned by create_video, such as vgen_01J9X6K3M8Q2.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** A video generation in the shape of the loopling API. */
        generation: {
          /**
           * The video id used with get_video and cancel_video.
           * @minLength 1
           */
          id: string;
          /** queued, running, succeeded, failed or cancelled. The last three are final. */
          status: string;
          /** The model id. */
          model?: string;
          /** Progress from 0 to 100 while the video is queued or running, when reported. */
          progress?: number;
          /** How long a video like this one usually takes, in seconds. */
          estimated_seconds?: number;
          /** While the video is queued or running, the latest time it ends by itself. It can move later. */
          deadline_at?: string;
          /** The finished file, once the status is succeeded. */
          video?: {
            /** A signed link to the file. It needs no API key. */
            url?: string;
            /** When the link stops working. get_video returns a fresh one. */
            expires_at?: string;
            [key: string]: unknown;
          };
          /** The USD held for the video, the most it can cost. */
          usd_payg_reserved?: number;
          /** The USD charged. Present only once the status is final; 0 for a failed video. */
          usd_payg_charged?: number;
          /** Why the video failed. */
          error?: {
            /** A stable error code. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            /** Whether the same request can succeed when it is sent again. */
            retryable?: boolean;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Start a loopling video from a prompt, a first frame or reference media, and return it queued. The video is billed. Poll get_video with its id until the status is final, every 5 seconds or slower, and no more often than a tenth of estimated_seconds when the video carries it. Keep polling until a minute past deadline_at: a video that is no longer polled is still made and charged. Each request is tagged with the client name Oomol Connector. */
    "loopling.create_video": {
      input: Record<string, unknown>;
      output: {
        /** A video generation in the shape of the loopling API. */
        generation: {
          /**
           * The video id used with get_video and cancel_video.
           * @minLength 1
           */
          id: string;
          /** queued, running, succeeded, failed or cancelled. The last three are final. */
          status: string;
          /** The model id. */
          model?: string;
          /** Progress from 0 to 100 while the video is queued or running, when reported. */
          progress?: number;
          /** How long a video like this one usually takes, in seconds. */
          estimated_seconds?: number;
          /** While the video is queued or running, the latest time it ends by itself. It can move later. */
          deadline_at?: string;
          /** The finished file, once the status is succeeded. */
          video?: {
            /** A signed link to the file. It needs no API key. */
            url?: string;
            /** When the link stops working. get_video returns a fresh one. */
            expires_at?: string;
            [key: string]: unknown;
          };
          /** The USD held for the video, the most it can cost. */
          usd_payg_reserved?: number;
          /** The USD charged. Present only once the status is final; 0 for a failed video. */
          usd_payg_charged?: number;
          /** Why the video failed. */
          error?: {
            /** A stable error code. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            /** Whether the same request can succeed when it is sent again. */
            retryable?: boolean;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve the USD balance behind the connected loopling API key and the spending limit of the key. */
    "loopling.get_balance": {
      input: Record<string, never>;
      output: {
        /** The balance available for new videos. */
        balanceUsd: number;
        /** The spending limit of the key, or null when it has none. */
        keyLimitUsd: number | null;
        /** What the key has charged so far. It counts against the spending limit. */
        keyChargedUsd: number;
      };
    };
    /** Retrieve a loopling video with its status and progress and, once it succeeded, a link to the file and what it cost. Poll at intervals of at least max(5, estimated_seconds / 10) seconds. Download the link without an Authorization header. */
    "loopling.get_video": {
      input: {
        /**
         * The video id returned by create_video, such as vgen_01J9X6K3M8Q2.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** A video generation in the shape of the loopling API. */
        generation: {
          /**
           * The video id used with get_video and cancel_video.
           * @minLength 1
           */
          id: string;
          /** queued, running, succeeded, failed or cancelled. The last three are final. */
          status: string;
          /** The model id. */
          model?: string;
          /** Progress from 0 to 100 while the video is queued or running, when reported. */
          progress?: number;
          /** How long a video like this one usually takes, in seconds. */
          estimated_seconds?: number;
          /** While the video is queued or running, the latest time it ends by itself. It can move later. */
          deadline_at?: string;
          /** The finished file, once the status is succeeded. */
          video?: {
            /** A signed link to the file. It needs no API key. */
            url?: string;
            /** When the link stops working. get_video returns a fresh one. */
            expires_at?: string;
            [key: string]: unknown;
          };
          /** The USD held for the video, the most it can cost. */
          usd_payg_reserved?: number;
          /** The USD charged. Present only once the status is final; 0 for a failed video. */
          usd_payg_charged?: number;
          /** Why the video failed. */
          error?: {
            /** A stable error code. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            /** Whether the same request can succeed when it is sent again. */
            retryable?: boolean;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** List the loopling video models that take requests now, with the resolutions, aspect ratios, durations and frame images each one accepts. Free to call. */
    "loopling.list_models": {
      input: Record<string, never>;
      output: {
        /** The available video models. */
        models: Array<{
          /**
           * The model id used with create_video.
           * @minLength 1
           */
          id: string;
          /** The model display name. */
          name: string;
          /** The resolutions available now. */
          resolutions: Array<string>;
          /** The aspect ratios the model accepts. */
          aspectRatios: Array<string>;
          /** The shortest duration in seconds. */
          minDuration: number;
          /** The longest duration in seconds. */
          maxDuration: number;
          /** Whether the model accepts firstFrameUrl. */
          firstFrame: boolean;
          /** Whether the model accepts lastFrameUrl. */
          lastFrame: boolean;
          /** Whether every video has sound, so generateAudio cannot be false. */
          soundAlways: boolean;
          /** The standard price per second of video, by resolution. */
          usdPerSecond: Record<string, number>;
        }>;
      };
    };
    /** Upload an image from a public URL for use as a video frame. */
    "loopling.upload_image": {
      input: {
        /**
         * Public URL of the image to upload, up to 20 MiB.
         * @format uri
         */
        fileUrl: string;
      };
      output: {
        /** The file as loopling keeps it. */
        file: {
          /**
           * The file id, such as file_0b7c6f1e2d4a4e8b9c3f5a1d7e2b8c40.
           * @minLength 1
           */
          id: string;
          [key: string]: unknown;
        };
      };
    };
  }
}
