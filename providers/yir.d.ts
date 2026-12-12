import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Cancel a Yir job. Before any channel starts it, nothing is charged; afterwards no further fallback attempts start, and attempts a channel already billed are still charged. */
    "yir.cancel_job": {
      input: {
        /**
         * The job id returned by create_job.
         * @minLength 1
         */
        jobId: string;
      };
      output: {
        /** A Yir job, in the shape of the Yir job API. */
        job: {
          /**
           * The job id used with get_job and cancel_job.
           * @minLength 1
           */
          id: string;
          /** The job status: queued, running, delivering, succeeded, failed or cancelled. */
          status: string;
          /** The canonical model id the job runs. */
          model: string;
          /** The channel that produced the delivered result. Present only on succeeded jobs. */
          final_provider?: string;
          /** The delivered result. Once the job succeeded, files lists short-lived HTTPS URLs with media_type and expires_at. */
          result?: Record<string, unknown>;
          /** Billing facts. total_charged_by_yir is the USD charged so far; it is final when status is settled. */
          billing?: Record<string, unknown>;
          /** The failure reason with a stable code, a message and whether retrying can help. */
          error: {
            /** A stable Yir error code, such as YIR_CONTENT_REJECTED. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        };
      };
    };
    /** Create a Yir image, video, audio or 3D generation job and return it queued. The job is billed; poll get_job with its id for the result. When an attempt fails and fallback is allowed, Yir retries on another eligible channel inside the same job. */
    "yir.create_job": {
      input: {
        /** The media the job generates. audio covers music, sound effects and text to speech; the model decides which one. */
        kind: "image" | "video" | "audio" | "3d";
        /**
         * The model id or alias. The canonical Yir model id in creator/model form, such as openai/gpt-image-2, google/veo-3.1-fast-generate-001 or prodia/flux-fast-schnell. Use list_models to find one.
         * @minLength 1
         */
        model: string;
        /** The job input. Use {type: text, prompt} for text prompts, or {type: image, prompt, references: [{role: reference_image, url}]} for image references; get_model with view contract lists the input modes each model accepts. */
        input: {
          /**
           * The input mode, such as text, image, reference or multiview.
           * @minLength 1
           */
          type: string;
          [key: string]: unknown;
        };
        /** Generation parameters such as resolution, aspect_ratio, duration or n. get_model with view contract lists the allowed values and defaults; omitted parameters take the model default. */
        parameters?: Record<string, unknown>;
        /** Optional routing intent: preference (cost or speed), fallback (true lets Yir retry on another channel when an attempt fails), only (allowlist of channel ids) and fidelity (original, genuine or any). */
        routing?: Record<string, unknown>;
        /**
         * Optional cap on the total USD charge of the job across all attempts, as a decimal string such as 0.10. Channels whose estimate exceeds what remains of it are skipped, so a tight cap can leave no channel to fall back to.
         * @pattern ^[0-9]{1,13}(\.[0-9]{1,6})?$
         */
        maxCost?: string;
        /**
         * A key that makes the request safe to repeat. The same key with the same request returns the original job; the same key with a different request is rejected. When the outcome of a call is unknown, retry with the original key and request. A random key is used when omitted, so two calls without a key can create two billed jobs.
         * @pattern ^[!-~]{1,200}$
         */
        idempotencyKey?: string;
        /**
         * An HTTPS URL that receives the job when it finishes.
         * @pattern ^https://
         * @format uri
         */
        webhookUrl?: string;
      };
      output: {
        /** A Yir job, in the shape of the Yir job API. */
        job: {
          /**
           * The job id used with get_job and cancel_job.
           * @minLength 1
           */
          id: string;
          /** The job status: queued, running, delivering, succeeded, failed or cancelled. */
          status: string;
          /** The canonical model id the job runs. */
          model: string;
          /** The channel that produced the delivered result. Present only on succeeded jobs. */
          final_provider?: string;
          /** The delivered result. Once the job succeeded, files lists short-lived HTTPS URLs with media_type and expires_at. */
          result?: Record<string, unknown>;
          /** Billing facts. total_charged_by_yir is the USD charged so far; it is final when status is settled. */
          billing?: Record<string, unknown>;
          /** The failure reason with a stable code, a message and whether retrying can help. */
          error: {
            /** A stable Yir error code, such as YIR_CONTENT_REJECTED. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve the USD wallet balance of the Yir account behind the connected API key. */
    "yir.get_balance": {
      input: Record<string, never>;
      output: {
        /** The wallet currency, USD. */
        currency: string;
        /** The balance available for new jobs. It can be negative after settlement. */
        availableAmount: string;
        /** The balance held by jobs that are still running. */
        heldAmount: string;
        /** The total balance. */
        totalAmount: string;
      };
    };
    /** Retrieve a Yir job with its status and, once it succeeded, the URLs of the generated files. */
    "yir.get_job": {
      input: {
        /**
         * The job id returned by create_job.
         * @minLength 1
         */
        jobId: string;
      };
      output: {
        /** A Yir job, in the shape of the Yir job API. */
        job: {
          /**
           * The job id used with get_job and cancel_job.
           * @minLength 1
           */
          id: string;
          /** The job status: queued, running, delivering, succeeded, failed or cancelled. */
          status: string;
          /** The canonical model id the job runs. */
          model: string;
          /** The channel that produced the delivered result. Present only on succeeded jobs. */
          final_provider?: string;
          /** The delivered result. Once the job succeeded, files lists short-lived HTTPS URLs with media_type and expires_at. */
          result?: Record<string, unknown>;
          /** Billing facts. total_charged_by_yir is the USD charged so far; it is final when status is settled. */
          billing?: Record<string, unknown>;
          /** The failure reason with a stable code, a message and whether retrying can help. */
          error: {
            /** A stable Yir error code, such as YIR_CONTENT_REJECTED. */
            code?: string;
            /** A readable description of the failure. */
            message?: string;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        };
      };
    };
    /** Retrieve one Yir model. The pricing view lists each specification with the availability of every channel that serves it and its price where one is published; the contract view lists the input modes, parameters, allowed values and defaults for building a job. Free to call. */
    "yir.get_model": {
      input: {
        /**
         * The canonical Yir model id in creator/model form, such as openai/gpt-image-2, google/veo-3.1-fast-generate-001 or prodia/flux-fast-schnell.
         * @minLength 1
         */
        modelId: string;
        /** pricing for live channel prices, contract for the parameter contract. */
        view?: "pricing" | "contract";
      };
      output: {
        /** The model in the shape of the Yir model API. The contract view returns the model object of the Yir model contract. In the pricing view, specifications[].channels[] carries provider_code and availability, plus amount_micros (USD millionths) when a price is published. */
        model: Record<string, unknown>;
      };
    };
    /** Search the Yir catalog of image, video, audio and 3D generation models by keyword or media kind. Free to call. */
    "yir.list_models": {
      input: {
        /**
         * Words that must all appear in the model id, alias, name or description, such as seedance or flux.
         * @minLength 1
         */
        query?: string;
        /** The media the job generates. audio covers music, sound effects and text to speech; the model decides which one. */
        kind?: "image" | "video" | "audio" | "3d";
        /**
         * Maximum number of models to return.
         * @minimum 1
         * @maximum 200
         * @default 50
         */
        limit?: number;
      };
      output: {
        /** The models that match the search. */
        models: Array<{
          /**
           * The canonical Yir model id in creator/model form, such as openai/gpt-image-2, google/veo-3.1-fast-generate-001 or prodia/flux-fast-schnell.
           * @minLength 1
           */
          id: string;
          /** Short aliases accepted in place of the id. */
          aliases: Array<string>;
          /** The model display name. */
          name: string;
          /** What the model does. */
          description: string;
          /** The operations the model supports, such as generate_image or generate_video. */
          operations: Array<string>;
          /** The input modes the model accepts, such as text, image or reference. */
          inputModes: Array<string>;
        }>;
        /**
         * The number of models that matched before the limit was applied.
         * @minimum 0
         */
        total: number;
      };
    };
    /** Estimate the cost of a Yir job before creating it and check that a channel can serve it. Nothing is charged. A quote applies no cost cap, so it cannot confirm that a maxCost passed to create_job fits. */
    "yir.quote_job": {
      input: {
        /** The media the job generates. audio covers music, sound effects and text to speech; the model decides which one. */
        kind: "image" | "video" | "audio" | "3d";
        /**
         * The model id or alias. The canonical Yir model id in creator/model form, such as openai/gpt-image-2, google/veo-3.1-fast-generate-001 or prodia/flux-fast-schnell. Use list_models to find one.
         * @minLength 1
         */
        model: string;
        /** The job input. Use {type: text, prompt} for text prompts, or {type: image, prompt, references: [{role: reference_image, url}]} for image references; get_model with view contract lists the input modes each model accepts. */
        input: {
          /**
           * The input mode, such as text, image, reference or multiview.
           * @minLength 1
           */
          type: string;
          [key: string]: unknown;
        };
        /** Generation parameters such as resolution, aspect_ratio, duration or n. get_model with view contract lists the allowed values and defaults; omitted parameters take the model default. */
        parameters?: Record<string, unknown>;
        /** Optional routing intent: preference (cost or speed), fallback (true lets Yir retry on another channel when an attempt fails), only (allowlist of channel ids) and fidelity (original, genuine or any). */
        routing?: Record<string, unknown>;
      };
      output: {
        /** The quote in the shape of the Yir quote API. */
        quote: {
          /** The canonical model id, also when the request used an alias. */
          model: string;
          /** The operation, such as generate_image or generate_video. */
          operation: string;
          /** The quote currency, USD. */
          currency: string;
          /** Whether any channel can serve the request now. */
          supply: {
            /** True when at least one channel can serve the request. */
            available: boolean;
            [key: string]: unknown;
          };
          /** The USD estimate for the preferred channel. Omitted when no channel matches or the channel has no reliable estimate before generation. Fallback channels may cost more. */
          expected_amount?: string;
          [key: string]: unknown;
        };
      };
    };
  }
}
