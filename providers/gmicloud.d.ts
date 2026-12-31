import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a non-streaming GMI Cloud chat completion, optionally with tool calling. */
    "gmicloud.create_chat_completion": {
      input: {
        /**
         * The model id from list_models.
         * @minLength 1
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
         * The maximum number of output tokens.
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
        /**
         * The top-k sampling limit.
         * @minimum 1
         */
        top_k?: number;
        /** Whether to continue past the end-of-sequence token. */
        ignore_eos?: boolean;
        /**
         * Stop sequences.
         * @maxItems 4
         */
        stop?: Array<string>;
        /** The output format, such as {"type": "json_object"}. */
        response_format?: Record<string, unknown>;
        /** What to do when the context is too long. */
        context_length_exceeded_behavior?: "truncate" | "error";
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
    /** Retrieve one GMI Cloud video model with its parameters. Read it before building a video request payload. */
    "gmicloud.get_video_model": {
      input: {
        /**
         * A video model id returned by list_video_models.
         * @minLength 1
         */
        model: string;
      };
      output: {
        /** The model id. */
        model: string;
        /** The payload parameters. */
        parameters?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Retrieve the status of a GMI Cloud video request and, once it succeeds, the result in outcome. */
    "gmicloud.get_video_request": {
      input: {
        /**
         * The request_id returned by submit_video_request.
         * @minLength 1
         */
        requestId: string;
      };
      output: {
        /**
         * The request id used with get_video_request.
         * @minLength 1
         */
        request_id: string;
        /** The request status, such as queued, dispatched, processing, success, failed or cancelled. */
        status: string;
        /** The model that runs the request. */
        model?: string;
        /** The result, including file URLs such as video_url once the request succeeds. */
        outcome?: Record<string, unknown> | null;
        /** The Unix timestamp when the request was created. */
        created_at?: number;
        /** The Unix timestamp when the request was last updated. */
        updated_at?: number;
        /** The Unix timestamp when the request was queued. */
        queued_at?: number;
        [key: string]: unknown;
      };
    };
    /** List the GMI Cloud language models available to the connected API key. */
    "gmicloud.list_models": {
      input: Record<string, never>;
      output: {
        /** The available models. */
        data: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List the GMI Cloud video model ids available to the connected API key. */
    "gmicloud.list_video_models": {
      input: Record<string, never>;
      output: {
        /** The video model ids. */
        model_ids: Array<string>;
        [key: string]: unknown;
      };
    };
    /** Queue an asynchronous GMI Cloud video request, which may be billed. Poll get_video_request, passing the returned request_id as requestId, for the status and result. */
    "gmicloud.submit_video_request": {
      input: {
        /**
         * A video model id returned by list_video_models.
         * @minLength 1
         */
        model: string;
        /** The model parameters listed by get_video_model, such as prompt. */
        payload: Record<string, unknown>;
      };
      output: {
        /**
         * The request id used with get_video_request.
         * @minLength 1
         */
        request_id: string;
        /** The request status, such as queued, dispatched, processing, success, failed or cancelled. */
        status: string;
        /** The model that runs the request. */
        model?: string;
        /** The result, including file URLs such as video_url once the request succeeds. */
        outcome?: Record<string, unknown> | null;
        /** The Unix timestamp when the request was created. */
        created_at?: number;
        /** The Unix timestamp when the request was last updated. */
        updated_at?: number;
        /** The Unix timestamp when the request was queued. */
        queued_at?: number;
        [key: string]: unknown;
      };
    };
  }
}
