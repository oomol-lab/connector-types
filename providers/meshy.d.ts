import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Read a Meshy task's state and, once it succeeds, the generated model files. */
    "meshy.get_3d_task": {
      input: {
        /**
         * The Meshy task ID returned by submit_3d_generation.
         * @minLength 1
         * @maxLength 128
         */
        taskId: string;
      };
      output: {
        /**
         * The Meshy task ID returned by submit_3d_generation.
         * @minLength 1
         * @maxLength 128
         */
        taskId: string;
        /** Meshy task type, such as text-to-3d, image-to-3d or multi-image-to-3d. */
        type?: string;
        /** Normalized task state. */
        state: "processing" | "succeeded" | "failed" | "cancelled";
        /** Meshy task status: PENDING, IN_PROGRESS, SUCCEEDED, FAILED or CANCELED. */
        status: string;
        /**
         * Percentage of the work done.
         * @minimum 0
         * @maximum 100
         */
        progress?: number;
        /** Download URL of the GLB model when available. */
        modelUrl?: string;
        /** Download URLs of the generated model, keyed by file format. */
        modelUrls?: Record<string, string>;
        /** Preview image URL when available. */
        thumbnailUrl?: string;
        /** Time the download URLs stop working, in Unix milliseconds, when Meshy reports it. */
        expiresAt?: number;
        /** Credits charged for the task, after any refund. */
        consumedCredits?: number;
        /** The task output as Meshy returns it, including texture URLs. */
        output?: Record<string, unknown>;
        /** Failure details when the task failed. */
        error?: {
          /** Meshy error category. invalid_input means the same input will fail again. */
          type?: string;
          /** Meshy error code. */
          code?: string;
          /** Meshy error message. */
          message?: string;
        };
      };
    };
    /** Read how many Meshy credits the account can spend. Free to call. */
    "meshy.get_balance": {
      input: Record<string, never>;
      output: {
        /** Credits the account can spend. */
        balance: number;
        /** Credits from the monthly plan allowance. */
        monthlyCredits?: number;
        /** Credits that do not expire. */
        permanentCredits?: number;
        /** Time of the next monthly refresh, in Unix milliseconds. */
        monthlyResetsAt?: number | null;
      };
    };
    /** Start an asynchronous Meshy task that turns a text prompt, one image or up to four images of the same object into a 3D model. Spends Meshy credits. */
    "meshy.submit_3d_generation": {
      input: (Record<string, unknown>) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown);
      output: {
        /**
         * The Meshy task ID returned by submit_3d_generation.
         * @minLength 1
         * @maxLength 128
         */
        taskId: string;
      };
    };
  }
}
