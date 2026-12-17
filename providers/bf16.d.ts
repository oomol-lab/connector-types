import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Generate a non-streaming chat completion on bf16.ai, billed per token from the connected account's prepaid balance. */
    "bf16.create_chat_completion": {
      input: {
        /**
         * Model ID from the model list, such as bf16/auto or deepseek/deepseek-v4.1-flash-uncensored.
         * @minLength 1
         * @example "bf16/auto"
         */
        model: string;
        /**
         * Conversation messages in order.
         * @minItems 1
         */
        messages: Array<{
          /** User message role. */
          role: "user";
          /** User message text or multimodal content parts. */
          content: string | Array<Record<string, unknown>>;
          /** Optional participant name. */
          name?: string;
          [key: string]: unknown;
        } | {
          /** Instruction message role. */
          role: "system" | "developer";
          /** Instruction text or content parts. */
          content: string | Array<Record<string, unknown>>;
          /** Optional participant name. */
          name?: string;
          [key: string]: unknown;
        } | {
          /** Assistant message role. */
          role: "assistant";
          /** Assistant reply text or content parts. */
          content: string | Array<Record<string, unknown>>;
          /**
           * Tool calls requested by the assistant.
           * @minItems 1
           */
          tool_calls?: Array<Record<string, unknown>>;
          /** Optional participant name. */
          name?: string;
          [key: string]: unknown;
        } | {
          /** Assistant message role. */
          role: "assistant";
          /** Optional assistant text accompanying tool calls. */
          content?: string | Array<Record<string, unknown>> | null;
          /**
           * Tool calls requested by the assistant.
           * @minItems 1
           */
          tool_calls: Array<Record<string, unknown>>;
          /** Optional participant name. */
          name?: string;
          [key: string]: unknown;
        } | {
          /** Tool result message role. */
          role: "tool";
          /**
           * Identifier of the tool call this message responds to.
           * @minLength 1
           */
          tool_call_id: string;
          /** Tool output text or content parts. */
          content: string | Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        /**
         * Sampling temperature, when supported by the model.
         * @minimum 0
         * @maximum 2
         */
        temperature?: number;
        /**
         * Maximum output token count, when supported by the model.
         * @exclusiveMinimum 0
         */
        max_tokens?: number;
        /**
         * Maximum completion token count, when supported by the model.
         * @exclusiveMinimum 0
         */
        max_completion_tokens?: number;
        /**
         * Nucleus sampling probability, when supported by the model.
         * @minimum 0
         * @maximum 1
         */
        top_p?: number;
        /** OpenAI-format tool definitions. */
        tools?: Array<Record<string, unknown>>;
        /** Tool selection policy. */
        tool_choice?: string | Record<string, unknown>;
        /** Model-supported response format configuration. */
        response_format?: Record<string, unknown>;
        /** Sequences that stop generation. */
        stop?: string | Array<string>;
        /** Sampling seed, when supported by the model. */
        seed?: number;
        /** Only false or omitted is supported. */
        stream?: false;
        [key: string]: unknown;
      };
      output: {
        /** Completion identifier. */
        id: string;
        /** Model that served the request. */
        model?: string;
        /** Completion choices. */
        choices: Array<Record<string, unknown>>;
        /** Token usage for the completion. */
        usage?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List the text and multimodal chat model IDs available to the connected bf16.ai API key, including smart router aliases such as bf16/auto. */
    "bf16.list_models": {
      input: Record<string, never>;
      output: {
        /** Model entries. */
        data: Array<{
          /**
           * Model ID, such as bf16/auto or deepseek/deepseek-v4.1-flash-uncensored.
           * @minLength 1
           */
          id: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
