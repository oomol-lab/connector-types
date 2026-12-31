import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Start an asynchronous image generation on ImagineArt, billed in credits. Returns a pending generation; poll get_generation_status for the result. */
    "imagineart.generate_image": {
      input: {
        /**
         * Model ID from list_models, such as imagineart-2.0, imagineart-2.0-edit or nano-banana-3.
         * @minLength 1
         */
        model: string;
        /** Model inputs from list_models, such as prompt and aspect_ratio for text-to-image models. URL inputs must be public https URLs. */
        input: Record<string, unknown>;
      };
      output: {
        /** Request status, such as success. */
        status: string;
        /** The generation. */
        data: {
          /**
           * Generation ID. Pass it to get_generation_status.
           * @minLength 1
           */
          id: string;
          /** Generation progress. */
          status: "pending" | "processing" | "completed" | "failed";
          /** Generated images, once completed. URLs are signed and expire, so download what you keep. */
          images?: Array<Record<string, unknown>>;
          /** Generated videos, once completed. URLs are signed and expire, so download what you keep. */
          videos?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Start an asynchronous video generation on ImagineArt, billed in credits. Returns a pending generation; poll get_generation_status for the result. */
    "imagineart.generate_video": {
      input: {
        /**
         * Model ID from list_models, such as kling-4.5, seedance-2.5 or imagineart-frame-1.0.
         * @minLength 1
         */
        model: string;
        /** Model inputs from list_models, such as prompt and aspect_ratio for text-to-image models. URL inputs must be public https URLs. */
        input: Record<string, unknown>;
      };
      output: {
        /** Request status, such as success. */
        status: string;
        /** The generation. */
        data: {
          /**
           * Generation ID. Pass it to get_generation_status.
           * @minLength 1
           */
          id: string;
          /** Generation progress. */
          status: "pending" | "processing" | "completed" | "failed";
          /** Generated images, once completed. URLs are signed and expire, so download what you keep. */
          images?: Array<Record<string, unknown>>;
          /** Generated videos, once completed. URLs are signed and expire, so download what you keep. */
          videos?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Check an ImagineArt generation. Completed image results are in data.images and video results in data.videos; failed generations are refunded. */
    "imagineart.get_generation_status": {
      input: {
        /**
         * Generation ID returned by generate_image or generate_video.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Request status, such as success. */
        status: string;
        /** The generation. */
        data: {
          /**
           * Generation ID. Pass it to get_generation_status.
           * @minLength 1
           */
          id: string;
          /** Generation progress. */
          status: "pending" | "processing" | "completed" | "failed";
          /** Generated images, once completed. URLs are signed and expire, so download what you keep. */
          images?: Array<Record<string, unknown>>;
          /** Generated videos, once completed. URLs are signed and expire, so download what you keep. */
          videos?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** List the image and video models available to the connected ImagineArt API key, with each model's inputs and allowed values. */
    "imagineart.list_models": {
      input: {
        /**
         * Maximum number of models to return.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * Pagination cursor from a previous response.
         * @minLength 1
         */
        cursor?: string;
      };
      output: {
        /** Request status, such as success. */
        status: string;
        /** Model entries. */
        data: Array<{
          /**
           * Model ID, such as imagineart-2.0.
           * @minLength 1
           */
          id: string;
          /** Model kind. */
          type: "image" | "video";
          /** Inputs the model accepts. */
          inputs?: Array<Record<string, unknown>>;
          /** Outputs the model produces. */
          outputs?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        /** Pagination with limit, has_more and next_cursor. */
        pagination?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
