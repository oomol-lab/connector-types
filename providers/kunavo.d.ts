import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Send a conversation to a Kunavo chat model and return one non-streaming response. Inference is billed at the selected model's rate. A timed-out request may still incur a charge. */
    "kunavo.create_chat_completion": {
      input: {
        /**
         * Exact ID from list_chat_models. A family name such as sonnet is insufficient.
         * @minLength 1
         * @pattern \S
         */
        model: string;
        /**
         * Conversation in chronological order.
         * @minItems 1
         */
        messages: Array<Record<string, unknown>>;
        /**
         * Output token limit for this request.
         * @exclusiveMinimum 0
         */
        max_tokens?: number;
        /**
         * Sampling temperature.
         * @minimum 0
         * @maximum 2
         */
        temperature?: number;
        /**
         * Nucleus sampling threshold.
         * @minimum 0
         * @maximum 1
         */
        top_p?: number;
        /** Sampling seed. */
        seed?: number;
        /** Stop generation at a matching sequence. */
        stop?: string | Array<string>;
        /** Tools the model can request. */
        tools?: Array<Record<string, unknown>>;
        /** How the model chooses tools. */
        tool_choice?: string | Record<string, unknown>;
        /** Output format requested from the model. */
        response_format?: Record<string, unknown>;
        /** Omit or set to false to receive a single JSON response. */
        stream?: false;
      };
      output: {
        /** Completion ID. */
        id: string;
        /** Model used for this completion. */
        model?: string;
        /** Generated replies. */
        choices: Array<Record<string, unknown>>;
        /** Token counts for this request. */
        usage?: {
          /** Input tokens. */
          prompt_tokens?: number;
          /** Generated tokens. */
          completion_tokens?: number;
          /** Total input and generated tokens. */
          total_tokens?: number;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Find current Kunavo chat model IDs, context limits and capabilities without generating a completion. Excludes models that require other endpoints. */
    "kunavo.list_chat_models": {
      input: Record<string, never>;
      output: {
        /** Chat models in catalog order. */
        data: Array<{
          /**
           * Use this exact ID as the model in create_chat_completion.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** Display name. */
          name?: string;
          /** Context window in tokens, if known. */
          context_length?: number | null;
          /** Maximum tokens in one response, if known. */
          max_output_tokens?: number | null;
          /** Model features. The connector itself only supports non-streaming chat. */
          capabilities?: Array<string>;
        }>;
      };
    };
  }
}
