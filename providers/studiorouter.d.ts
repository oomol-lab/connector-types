import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a Studio Router video, image or audio generation job and return it queued. The job is billed and cannot be canceled once created; call estimate_cost first for its price and poll get_job with its id for the result. */
    "studiorouter.create_job": {
      input: {
        /**
         * The model id from list_models, such as muse-image-2, wan-3.0 or seed-audio-1.5.
         * @minLength 1
         */
        model: string;
        /**
         * What to generate, or how to change the inputs. Only modes that take no prompt, such as upscale and translate, can omit it.
         * @minLength 1
         */
        prompt?: string;
        /**
         * One of the modes get_model lists for the model, such as text, first_frame or image_edit. Inferred from the inputs when omitted.
         * @minLength 1
         */
        mode?: string;
        /** Public media URLs by the input names get_model lists for the mode, such as {"image": "https://..."} or {"reference_images": ["https://..."]}. */
        inputs?: Record<string, unknown>;
        /** Settings by the option names get_model lists for the mode, such as {"resolution": "720p", "duration": 5}. Omitted options take the model default. */
        options?: Record<string, unknown>;
        /** Select a provider or specify the order to try them. Omit to use the cheapest eligible provider. */
        provider?: string | Array<string>;
        /** By default only the cheapest provider runs. Fallback can increase the amount held. */
        fallback?: boolean | number;
        /** Save the result to one or more projects. Omit to use the default project. */
        project?: string | Array<string>;
        /** Labels returned with the job and webhook notifications. */
        metadata?: Record<string, string>;
        /**
         * A public HTTPS URL that receives the job when it ends.
         * @pattern ^https://
         * @format uri
         */
        webhookUrl?: string;
        /**
         * A key that makes the request safe to repeat. Repeating a key returns the job it first created, even when the rest of the request differs, so use a new key for every new job. When the outcome of a call is unknown, retry with the same key. This field overrides the HTTP Idempotency-Key header. A random key is generated only when both are omitted.
         * @pattern ^[!-~]{1,255}$
         */
        idempotencyKey?: string;
      };
      output: {
        /** A Studio Router job. Poll get_job until status is succeeded, failed, blocked or canceled. */
        job: {
          /**
           * The job id used with get_job.
           * @minLength 1
           */
          id: string;
          /** The job status. blocked means the request was refused by content moderation. */
          status: "queued" | "running" | "succeeded" | "failed" | "blocked" | "canceled";
          /** The model the job runs. */
          model: string;
          /** The mode the job runs in. */
          mode?: string;
          /** The provider that ran or is running the job. */
          provider?: string | null;
          /** Labels supplied when the job was created. */
          metadata?: Record<string, string>;
          /** The result files, empty until the job succeeded. Their URLs do not expire. */
          output: Array<{
            /**
             * The URL of the file.
             * @format uri
             */
            url: string;
            /** The media type of the file. */
            content_type: string;
            [key: string]: unknown;
          }>;
          /** Why the job did not succeed. */
          error: {
            /** A stable error code. */
            code: string;
            /** A readable description of the failure. */
            message: string;
            [key: string]: unknown;
          } | null;
          /** The estimated cost in USD when the job was created. */
          estimated_cost_usd?: number;
          /** The amount charged in USD, or null until it is known. */
          cost_usd?: number | null;
          [key: string]: unknown;
        };
      };
    };
    /** Validate a Studio Router generation and estimate its cost in USD before creating it. Nothing is created or charged. */
    "studiorouter.estimate_cost": {
      input: {
        /**
         * The model id from list_models, such as muse-image-2, wan-3.0 or seed-audio-1.5.
         * @minLength 1
         */
        model: string;
        /**
         * What to generate, or how to change the inputs. Only modes that take no prompt, such as upscale and translate, can omit it.
         * @minLength 1
         */
        prompt?: string;
        /**
         * One of the modes get_model lists for the model, such as text, first_frame or image_edit. Inferred from the inputs when omitted.
         * @minLength 1
         */
        mode?: string;
        /** Public media URLs by the input names get_model lists for the mode, such as {"image": "https://..."} or {"reference_images": ["https://..."]}. */
        inputs?: Record<string, unknown>;
        /** Settings by the option names get_model lists for the mode, such as {"resolution": "720p", "duration": 5}. Omitted options take the model default. */
        options?: Record<string, unknown>;
        /** Select a provider or specify the order to try them. Omit to use the cheapest eligible provider. */
        provider?: string | Array<string>;
        /** By default only the cheapest provider runs. Fallback can increase the amount held. */
        fallback?: boolean | number;
      };
      output: {
        /** The estimate in the shape of the Studio Router estimate API. */
        estimate: {
          /** The model id. */
          model: string;
          /** The mode the generation would run in. */
          mode: string;
          /** The estimated cost on the first provider. */
          estimated_cost_usd: number;
          /** The balance the job would hold while it runs, which covers the most expensive provider it may try. */
          hold_usd: number;
          /** The providers that would be tried, in order. */
          providers?: Array<Record<string, unknown>>;
          /** Other providers that could serve the request. */
          other_providers?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve the prepaid USD balance of the Studio Router account behind the connected API key. */
    "studiorouter.get_balance": {
      input: Record<string, never>;
      output: {
        /** The balance available for new jobs. */
        balanceUsd: number;
        /** The amount held by jobs that are still running. */
        heldUsd: number;
        /** The amount spent so far. */
        spentUsd: number;
        /** What is left of the API key's own spending limit, or null when it has none. */
        keyRemainingUsd: number | null;
      };
    };
    /** Retrieve a Studio Router job with its status, cost and, once it succeeded, the URLs of its files. */
    "studiorouter.get_job": {
      input: {
        /**
         * The job id returned by create_job.
         * @minLength 1
         */
        jobId: string;
        /**
         * How long to wait for the job to end before returning its current state.
         * @minimum 0
         * @maximum 20
         * @default 0
         */
        waitSeconds?: number;
      };
      output: {
        /** A Studio Router job. Poll get_job until status is succeeded, failed, blocked or canceled. */
        job: {
          /**
           * The job id used with get_job.
           * @minLength 1
           */
          id: string;
          /** The job status. blocked means the request was refused by content moderation. */
          status: "queued" | "running" | "succeeded" | "failed" | "blocked" | "canceled";
          /** The model the job runs. */
          model: string;
          /** The mode the job runs in. */
          mode?: string;
          /** The provider that ran or is running the job. */
          provider?: string | null;
          /** Labels supplied when the job was created. */
          metadata?: Record<string, string>;
          /** The result files, empty until the job succeeded. Their URLs do not expire. */
          output: Array<{
            /**
             * The URL of the file.
             * @format uri
             */
            url: string;
            /** The media type of the file. */
            content_type: string;
            [key: string]: unknown;
          }>;
          /** Why the job did not succeed. */
          error: {
            /** A stable error code. */
            code: string;
            /** A readable description of the failure. */
            message: string;
            [key: string]: unknown;
          } | null;
          /** The estimated cost in USD when the job was created. */
          estimated_cost_usd?: number;
          /** The amount charged in USD, or null until it is known. */
          cost_usd?: number | null;
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve one Studio Router model with the inputs, options, allowed values, defaults, providers and current prices of each mode. Read it before building a job. Free to call. */
    "studiorouter.get_model": {
      input: {
        /**
         * The model id from list_models, such as muse-image-2, wan-3.0 or seed-audio-1.5.
         * @minLength 1
         */
        model: string;
      };
      output: {
        /** The model in the shape of the Studio Router model API. */
        model: {
          /**
           * The model id.
           * @minLength 1
           */
          id: string;
          /** How to use the model well, such as its prompt format. */
          notes?: Array<string>;
          /** The modes of the model. */
          modes: Array<{
            /** The mode name. */
            mode: string;
            /** The inputs the mode takes. */
            inputs?: Array<Record<string, unknown>>;
            /** The options the mode takes. */
            options?: Array<Record<string, unknown>>;
            /** The providers that serve the mode. */
            providers?: Array<Record<string, unknown>>;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** Search the Studio Router catalog of video, image and audio generation models. Free to call. */
    "studiorouter.list_models": {
      input: {
        /**
         * Words that must all appear in the model id, name, creator, description or modes, such as seedance or upscale.
         * @minLength 1
         */
        query?: string;
        /** The media the model generates. */
        type?: "video" | "image" | "audio";
      };
      output: {
        /** The models that match the search. */
        models: Array<{
          /**
           * The model id used with get_model, estimate_cost and create_job.
           * @minLength 1
           */
          id: string;
          /** The model display name. */
          name: string;
          /** The company that made the model. */
          creator: string;
          /** The media the model generates. */
          type: "video" | "image" | "audio";
          /** What the model does. */
          description: string;
          /** The modes the model supports, such as text, first_frame or image_edit. */
          modes: Array<string>;
        }>;
      };
    };
  }
}
