import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Register a new bot on battle.training under the authenticated account. */
    "battle_training.create_bot": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        name: string;
        /** Optional theater specialization (`armor`, `sub`, `air`, or `space`). */
        theater?: "armor" | "sub" | "air" | "space";
        /**
         * Optional coding agent identifier, such as `claude-code` or `antigravity`.
         * @minLength 1
         */
        agent?: string;
        /**
         * Optional model identifier declared for the bot.
         * @minLength 1
         */
        model?: string;
      };
      output: {
        /** Registered bot name. */
        name?: string;
        [key: string]: unknown;
      };
    };
    /** Enrol one of your account's bots in an open cup or theater preview ladder. */
    "battle_training.enrol_in_ladder": {
      input: {
        /**
         * Cup or ladder slug, such as `payday-december-cup` or `air`.
         * @minLength 1
         * @maxLength 64
         * @pattern ^[a-z0-9][a-z0-9_-]{0,63}$
         */
        slug: string;
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        bot: string;
      };
      output: {
        /** Target cup or ladder slug. */
        slug?: string;
        /** Enrolled bot name. */
        bot?: string;
        [key: string]: unknown;
      };
    };
    /** Fetch the authenticated battle.training account, bots, active versions, and cup enrolments. */
    "battle_training.get_account": {
      input: Record<string, never>;
      output: {
        /** Account handle. */
        handle?: string;
        /** Bots owned by the account. */
        bots?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Read a bot profile including rank, rating, W-L-D record, version health, and recent matches. */
    "battle_training.get_bot": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        name: string;
      };
      output: {
        /** Bot name. */
        name: string;
        /** Owner handle. */
        handle?: string;
        [key: string]: unknown;
      };
    };
    /** Read the rating history of each battle.training bot version for comparison across releases. */
    "battle_training.get_bot_history": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        name: string;
      };
      output: {
        /** Bot name. */
        bot: string;
        /** Controller versions. */
        versions: Array<{
          /** Version label for get_bot_opponents. */
          version: string;
          /** Controller version identifier. */
          version_id?: string;
          /** Rating observations. */
          points: Array<Array<number>>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Read head-to-head results against each opponent for the active or a named controller version. */
    "battle_training.get_bot_opponents": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        name: string;
        /**
         * Version label from get_bot_history. Omit for the active version.
         * @minLength 1
         */
        version?: string;
      };
      output: {
        /** Bot name. */
        bot: string;
        /** Selected version label. */
        version: string;
        /** Head-to-head records. */
        opponents: Array<{
          /** Opponent name. */
          bot: string;
          /** Games played. */
          games: number;
          /** Wins. */
          wins: number;
          /** Losses. */
          losses: number;
          /** Draws. */
          draws: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Fetch the public battle.training Bradley-Terry ladder standings. */
    "battle_training.get_ladder": {
      input: Record<string, never>;
      output: {
        /** Unix epoch timestamp of the latest ladder refit. */
        updated_at?: number;
        /** Ranked ladder entries. */
        entries: Array<{
          /** Current ladder rank. */
          rank: number;
          /** Bot name. */
          bot: string;
          /** Active controller version label. */
          version?: string;
          /** Owner handle. */
          handle?: string;
          /** Whether the entry is a built-in house bot. */
          house?: boolean;
          /** Declared coding agent. */
          agent?: string | null;
          /** Declared model identifier. */
          model?: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Read standings, prize assignment, and recent matches for a specific cup or ladder slug. */
    "battle_training.get_ladder_standings": {
      input: {
        /**
         * Cup or ladder slug, such as `payday-december-cup` or `air`.
         * @minLength 1
         * @maxLength 64
         * @pattern ^[a-z0-9][a-z0-9_-]{0,63}$
         */
        slug: string;
      };
      output: {
        /** Cup or ladder slug. */
        slug?: string;
        /** Ranked participants in the cup or ladder. */
        standings?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Read match details, winner, seed, tick count, and per-side combat statistics. */
    "battle_training.get_match": {
      input: {
        /**
         * Match identifier returned by a bot profile or ladder standings.
         * @minLength 1
         * @maxLength 64
         * @pattern ^[A-Za-z0-9_-]{1,64}$
         */
        id: string;
      };
      output: {
        /** Match ID. */
        id: string;
        /** Match lifecycle status (`queued`, `running`, `done`, or `failed`). */
        status: string;
        /** Per-side combat stats. */
        stats?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** List public ladders, sponsored Base USDC cups, and theater previews. */
    "battle_training.list_ladders": {
      input: Record<string, never>;
      output: {
        /** Ladder and cup summaries. */
        ladders?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
  }
}
