import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Retrieve a Google Gemini Omni Flash 1.2 video task state and result when completed. */
    "gemini_omni_flash.get_video_generation": {
      input: {
        /**
         * The opaque Gemini Omni Flash task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
      output: {
        /**
         * The opaque Gemini Omni Flash task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task is queued or running. */
        state: "processing";
      } | {
        /**
         * The opaque Gemini Omni Flash task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task succeeded. */
        state: "succeeded";
        /**
         * The generated video URL.
         * @minLength 1
         */
        videoUrl: string;
        /** The generated video MIME type when available. */
        contentType?: string;
        /** The generated video file name when available. */
        fileName?: string;
        /**
         * The generated video file size in bytes when available.
         * @minimum 0
         */
        fileSize?: number;
      } | {
        /**
         * The opaque Gemini Omni Flash task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** The task failed. */
        state: "failed";
        /** The upstream terminal error. */
        error?: {
          /** The upstream error code when available. */
          code?: string;
          /** The upstream error message when available. */
          message?: string;
        };
      };
    };
    /** Submit an asynchronous Google Gemini Omni Flash 1.2 video generation, editing or extension task. */
    "gemini_omni_flash.submit_video_generation": {
      input: (unknown) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown);
      output: {
        /**
         * The opaque Gemini Omni Flash task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
    };
  }
}
