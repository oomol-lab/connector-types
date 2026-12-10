import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Retrieve a Tripo3D task state and generated or processed 3D model outputs when completed. */
    "tripo3d.get_3d_task": {
      input: {
        /**
         * The opaque Tripo3D task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
      output: {
        /**
         * The opaque Tripo3D task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
        /** Normalized task state. */
        state: "processing" | "succeeded" | "failed" | "cancelled" | "expired";
        /**
         * Upstream progress percentage when available.
         * @minimum 0
         * @maximum 100
         */
        progress?: number;
        /** Download URL of the generated model when available. */
        modelUrl?: string;
        /** Preview render URL when available. */
        renderedImageUrl?: string;
        /** Whether the generated assets have expired. */
        filesExpired?: boolean;
        /** Asset expiration timestamp when reported by the upstream. */
        filesExpireAt?: string;
        /** Original task output, including additional upstream fields. */
        output?: Record<string, unknown>;
        /** Task failure details. */
        error?: {
          /** Upstream error code. */
          code?: string;
          /** Upstream error message. */
          message?: string;
        };
      };
    };
    /** Submit an asynchronous Tripo3D text-to-3D, image-to-3D, or multiview-to-3D generation task using H3.5 or P2. */
    "tripo3d.submit_3d_generation": {
      input: (unknown) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown) & (unknown);
      output: {
        /**
         * The opaque Tripo3D task identifier returned by the selected connection.
         * @minLength 1
         * @maxLength 512
         */
        taskId: string;
      };
    };
  }
}
