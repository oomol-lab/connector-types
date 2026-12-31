import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Answer named questions about a text with probabilities instead of prose, using the Decide v1 classifier. Each question is answered on its own, so ask independent ones in one call. */
    "nodecode.classify": {
      input: {
        /**
         * The text to judge.
         * @minLength 1
         */
        state: string;
        /** The questions, each under a name of your choice. */
        questions: Record<string, {
            /** A yes/no question. */
            type: "noul";
            /**
             * The question, such as: Is this message urgent?
             * @minLength 1
             */
            instructions: string;
            /** What counts as yes and as no. */
            criteria?: {
              /** When the answer is yes. */
              true: string;
              /** When the answer is no. */
              false: string;
            };
          } | {
            /** A question with named options. */
            type: "choice";
            /**
             * The question, such as: Is this message urgent?
             * @minLength 1
             */
            instructions: string;
            /** Two or more options by name, each with a description of when it applies, or null. */
            criteria: Record<string, string | null>;
          } | {
            /** A question on a scale. */
            type: "score";
            /**
             * The question, such as: Is this message urgent?
             * @minLength 1
             */
            instructions: string;
            /**
             * The levels in order, counted from 0.
             * @minItems 2
             */
            criteria: Array<string>;
          }>;
      };
      output: {
        /** The answers under the questions' names. */
        answers: Record<string, Record<string, unknown>>;
      };
    };
    /** Create a non-streaming Nodecode chat completion, optionally with tool calling. Cyber v1 is DeepSeek V4.1 Flash with its refusals removed, intended for authorized security testing. */
    "nodecode.create_chat_completion": {
      input: {
        /**
         * The id of a chat model from list_models.
         * @minLength 1
         * @example "nodecode-cyber-v1"
         */
        model: string;
        /**
         * The conversation history.
         * @minItems 1
         */
        messages: Array<Record<string, unknown>>;
        /** Tools and functions the model may call. */
        tools?: Array<Record<string, unknown>>;
        /**
         * The maximum number of output tokens. The model's reasoning counts too, so allow at least a few hundred.
         * @minimum 1
         */
        max_tokens?: number;
        /**
         * The sampling temperature.
         * @minimum 0
         * @maximum 2
         */
        temperature?: number;
        /**
         * The nucleus sampling threshold.
         * @minimum 0
         * @maximum 1
         */
        top_p?: number;
        /** The output format, such as {"type": "json_object"}. */
        response_format?: Record<string, unknown>;
        /** Streaming is not supported by connector actions. Omit it or pass false. */
        stream?: boolean;
        [key: string]: unknown;
      };
      output: {
        /** The generated choices. */
        choices: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Generate one PNG image from a prompt with Image v1, wait for it and save it to transit file storage. Each image is billed. */
    "nodecode.generate_image": {
      input: {
        /**
         * What to draw.
         * @minLength 1
         */
        prompt: string;
        /**
         * Pixels as WIDTHxHEIGHT. Each side is 256 to 2048 and a multiple of 16. Defaults to 1024x1024.
         * @minLength 1
         * @example "1024x1024"
         * @example "1536x1024"
         */
        size?: string;
        /**
         * Pass the same seed and input to get the same image again.
         * @minimum 0
         */
        seed?: number;
      };
      output: {
        /** Temporary file download URL. */
        transitUrl: string;
        /** File size in bytes. */
        sizeBytes: number;
        /** Filename. */
        filename: string;
        /** MIME type. */
        mimeType: string;
      };
    };
    /** Retrieve what the connected Nodecode account has left: its plan's requests and its balance. */
    "nodecode.get_usage": {
      input: Record<string, never>;
      output: {
        /** The plan with its requests used and left and its reset time, or null. */
        plan: Record<string, unknown> | null;
        /** The balance per currency. */
        balance: Array<{
          /** The currency code. */
          currency: string;
          /** The balance in millionths of the currency unit. */
          micros: number;
          [key: string]: unknown;
        }>;
        /** What the next request draws on, such as plan, balance or none. */
        pays: string;
        [key: string]: unknown;
      };
    };
    /** List the Nodecode models with their kind, context length and prices. */
    "nodecode.list_models": {
      input: Record<string, never>;
      output: {
        /** The available models. */
        data: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
  }
}
