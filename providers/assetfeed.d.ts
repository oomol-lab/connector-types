import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Estimate how much of an English text reads as AI-written. Returns the AI-written share, an overall verdict and per-segment scores. The overall share covers only approximately the first 3,000 words; longer text still receives segment scores. The result is a probabilistic estimate, not proof. */
    "assetfeed.detect_ai_text": {
      input: {
        /**
         * The English text to check, one paragraph per line. Between 50 and 30,000 words; shorter or non-English text is rejected.
         * @minLength 1
         */
        text: string;
      };
      output: {
        /**
         * The AI-written share of approximately the first 3,000 words, between 0 and 1.
         * @minimum 0
         * @maximum 1
         */
        aiFraction: number | null;
        /**
         * A share between 0 and 1.
         * @minimum 0
         * @maximum 1
         */
        unsureFraction: number | null;
        /** The overall classification: AI, HUMAN or UNSURE. */
        verdict: string | null;
        /** The number of words in the checked text. */
        words: number | null;
        /** Per-segment scores, in text order. */
        segments: Array<{
          /** The paragraph indexes this segment covers. */
          paragraphs: Array<number> | null;
          /** The number of words in this segment. */
          words: number | null;
          /**
           * A share between 0 and 1.
           * @minimum 0
           * @maximum 1
           */
          score: number | null;
          /** The classification for this segment: AI, HUMAN or UNSURE. */
          verdict: string | null;
        }>;
        /** A reminder that the result is an estimate and not proof. */
        note: string;
      };
    };
  }
}
