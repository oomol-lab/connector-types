import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Synthesize speech audio synchronously with Doubao Speech. */
    "doubao_speech.generate_speech": {
      input: {
        /**
         * The text to synthesize.
         * @minLength 1
         * @maxLength 10000
         */
        text: string;
        /**
         * The Doubao Speech speaker ID.
         * @minLength 1
         */
        voice: string;
        /**
         * The synthesized audio format.
         * @default "mp3"
         */
        format?: "mp3" | "wav" | "pcm" | "ogg_opus";
        /** The audio sample rate in hertz. Defaults to 48000 for ogg_opus and 24000 for other formats. */
        sampleRate?: 8000 | 16000 | 22050 | 24000 | 32000 | 44100 | 48000;
        /**
         * Speech rate adjustment from -50 to 100, where 0 is normal speed.
         * @minimum -50
         * @maximum 100
         */
        speechRate?: number;
        /**
         * Loudness adjustment from -50 to 100, where 0 is normal volume.
         * @minimum -50
         * @maximum 100
         */
        loudnessRate?: number;
      };
      output: {
        /**
         * The downloadable synthesized audio URL.
         * @minLength 1
         */
        audioUrl: string;
        /** The synthesized audio format. */
        format: "mp3" | "wav" | "pcm" | "ogg_opus";
        /** The audio sample rate in hertz. */
        sampleRate: number;
        /**
         * The input text length in UTF-16 code units.
         * @minimum 0
         */
        requestedTextLength?: number;
        /**
         * The billed character count reported by Doubao Speech when available.
         * @minimum 0
         */
        synthesizedTextLength?: number;
      };
    };
    /** Retrieve a Doubao recording-file speech recognition task state and output. */
    "doubao_speech.get_stt": {
      input: {
        /**
         * The opaque Doubao Speech task identifier returned by the selected connection.
         * @minLength 1
         */
        taskId: string;
      };
      output: {
        /**
         * The opaque Doubao Speech task identifier returned by the selected connection.
         * @minLength 1
         */
        taskId: string;
        /** The task is queued or processing. */
        state: "processing";
        /**
         * The task progress percentage when available.
         * @minimum 0
         * @maximum 100
         */
        progress?: number;
      } | {
        /**
         * The opaque Doubao Speech task identifier returned by the selected connection.
         * @minLength 1
         */
        taskId: string;
        /** The task succeeded. */
        state: "succeeded";
        /** The complete recognized text. */
        text: string;
        /** Recognized speech segments. */
        utterances?: Array<{
          /** The recognized segment text. */
          text: string;
          /**
           * The segment start time in milliseconds.
           * @minimum 0
           */
          startTime: number;
          /**
           * The segment end time in milliseconds.
           * @minimum 0
           */
          endTime: number;
        }>;
        /**
         * The source audio duration in milliseconds.
         * @minimum 0
         */
        duration?: number;
      } | {
        /**
         * The opaque Doubao Speech task identifier returned by the selected connection.
         * @minLength 1
         */
        taskId: string;
        /** The task failed. */
        state: "failed";
        /** The terminal speech recognition error. */
        error: {
          /** The upstream speech recognition status code. */
          code: number;
          /** The upstream error message. */
          message: string;
        };
      };
    };
    /** Submit an asynchronous Doubao recording-file speech recognition task. */
    "doubao_speech.submit_stt": {
      input: {
        /**
         * A public URL for the audio file to recognize.
         * @minLength 1
         */
        audioUrl: string;
        /** The audio container format. */
        format: "raw" | "wav" | "mp3" | "ogg";
        /** The recognition language code, such as zh-CN or en-US. */
        language?: string;
        /**
         * Whether to return speaker clustering information.
         * @default false
         */
        enableSpeakerInfo?: boolean;
      };
      output: {
        /**
         * The opaque Doubao Speech task identifier returned by the selected connection.
         * @minLength 1
         */
        taskId: string;
      };
    };
  }
}
