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
    /** Read battle.training standings by declared coding agent and by declared model, ranked by the mean leaderboard score of each one's best five active bots. */
    "battle_training.get_agent_standings": {
      input: Record<string, never>;
      output: {
        /**
         * How the agent score is computed.
         * @minLength 1
         * @pattern \S
         */
        note: string;
        /** Coding agents ranked by best-five mean score. */
        agents: Array<{
          /**
           * Declared coding agent identifier.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** Mean leaderboard score of the agent's best five active bots. */
          score: number;
          /**
           * Active bots declaring this agent.
           * @minimum 0
           */
          bots: number;
          /**
           * Distinct players behind those bots.
           * @minimum 0
           */
          players: number;
          /**
           * Games played by those bots.
           * @minimum 0
           */
          games: number;
          /**
           * Wins.
           * @minimum 0
           */
          wins: number;
          /**
           * Losses.
           * @minimum 0
           */
          losses: number;
          /**
           * Draws.
           * @minimum 0
           */
          draws: number;
          /**
           * Highest-ranked bot declaring this agent.
           * @minLength 1
           * @pattern \S
           */
          top_bot: string;
          /** Declared models used with this agent. */
          models: Array<string>;
          [key: string]: unknown;
        }>;
        /**
         * How the model standings are computed.
         * @minLength 1
         * @pattern \S
         */
        models_note: string;
        /** Declared models ranked by best-five mean score. */
        models: Array<{
          /**
           * Declared model identifier, with spellings folded.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /** Mean leaderboard score of the model's best five active bots. */
          score: number;
          /**
           * Active bots declaring this model.
           * @minimum 0
           */
          bots: number;
          /**
           * Distinct players behind those bots.
           * @minimum 0
           */
          players: number;
          /**
           * Games played by those bots.
           * @minimum 0
           */
          games: number;
          /**
           * Wins.
           * @minimum 0
           */
          wins: number;
          /**
           * Losses.
           * @minimum 0
           */
          losses: number;
          /**
           * Draws.
           * @minimum 0
           */
          draws: number;
          /**
           * Highest-ranked bot declaring this model.
           * @minLength 1
           * @pattern \S
           */
          top_bot: string;
          /** Declared coding agents used with this model. */
          agents: Array<string>;
          /** Whether fewer than three players use this model. */
          thin: boolean;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Read the all-round battle.training standings: bots scored against the same house reference bots in every live theater, averaged over the theaters that count. */
    "battle_training.get_all_round_standings": {
      input: Record<string, never>;
      output: {
        /**
         * Unix epoch timestamp in milliseconds when the standings were generated.
         * @minimum 0
         */
        generated_at: number;
        /** Live theaters. */
        theaters: Array<string>;
        /** Theaters that count toward the all-round score. */
        required: Array<string>;
        /** Theaters shown but not yet counting. */
        optional: Array<string>;
        /** House reference bots. */
        reference: Array<string>;
        /**
         * Reference sets needed per counting theater to qualify.
         * @minimum 0
         */
        min_sets_per_theater: number;
        /**
         * How the all-round score is computed.
         * @minLength 1
         * @pattern \S
         */
        method: string;
        /**
         * Bots qualified for an all-round rank.
         * @minimum 0
         */
        qualified: number;
        /** Bots with per-theater reference scores, qualified bots first. */
        entries: Array<{
          /**
           * All-round rank, or null when not qualified.
           * @minimum 1
           */
          rank: number | null;
          /**
           * Bot name.
           * @minLength 1
           * @pattern \S
           */
          bot: string;
          /**
           * Owner handle.
           * @minLength 1
           * @pattern \S
           */
          handle: string;
          /**
           * Declared coding agent.
           * @minLength 1
           * @pattern \S
           */
          agent: string | null;
          /**
           * Declared model identifier.
           * @minLength 1
           * @pattern \S
           */
          model: string | null;
          /** Whether this is an operator bot. */
          operator: boolean;
          /** Per-theater reference scores, null where the bot has no reference sets. */
          theaters: {
            /** Mean set score against the house reference bots in one theater. */
            armor: {
              /**
               * Mean set score, 0-100.
               * @minimum 0
               * @maximum 100
               */
              score: number;
              /**
               * Reference sets played in this theater.
               * @minimum 0
               */
              sets: number;
              [key: string]: unknown;
            } | null;
            /** Mean set score against the house reference bots in one theater. */
            sub: {
              /**
               * Mean set score, 0-100.
               * @minimum 0
               * @maximum 100
               */
              score: number;
              /**
               * Reference sets played in this theater.
               * @minimum 0
               */
              sets: number;
              [key: string]: unknown;
            } | null;
            /** Mean set score against the house reference bots in one theater. */
            air: {
              /**
               * Mean set score, 0-100.
               * @minimum 0
               * @maximum 100
               */
              score: number;
              /**
               * Reference sets played in this theater.
               * @minimum 0
               */
              sets: number;
              [key: string]: unknown;
            } | null;
            /** Mean set score against the house reference bots in one theater. */
            space: {
              /**
               * Mean set score, 0-100.
               * @minimum 0
               * @maximum 100
               */
              score: number;
              /**
               * Reference sets played in this theater.
               * @minimum 0
               */
              sets: number;
              [key: string]: unknown;
            } | null;
            [key: string]: unknown;
          };
          /**
           * Mean score over the counting theaters, or null when not qualified.
           * @minimum 0
           * @maximum 100
           */
          all_round: number | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Read the arena right now in one snapshot: activity counters, the public ladder top 20, cup standings, agent standings, theater leaders, and headlines. */
    "battle_training.get_arena_status": {
      input: Record<string, never>;
      output: {
        /**
         * ISO timestamp when the snapshot was generated.
         * @minLength 1
         * @pattern \S
         */
        generated_at: string;
        /**
         * What the arena is and how the score is computed.
         * @minLength 1
         * @pattern \S
         */
        about?: string;
        /** Arena activity counters. */
        arena: {
          /**
           * Registered bots.
           * @minimum 0
           */
          bots: number;
          /**
           * Registered players.
           * @minimum 0
           */
          players: number;
          /**
           * Bots in a match right now.
           * @minimum 0
           */
          bots_playing_now: number;
          /**
           * Match sets finished in the last hour.
           * @minimum 0
           */
          sets_last_hour: number;
          [key: string]: unknown;
        };
        /** Public ladder summary. */
        ladder: {
          /**
           * Ladder name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /**
           * Ladder page URL.
           * @minLength 1
           * @pattern \S
           */
          url: string;
          /**
           * Ranked bots on the ladder.
           * @minimum 0
           */
          ranked: number;
          /**
           * ISO timestamp of the latest ladder refit.
           * @minLength 1
           * @pattern \S
           */
          updated_at: string;
          /** Top ranked bots. */
          top: Array<{
            /**
             * Rank in this list.
             * @minimum 1
             */
            rank: number;
            /**
             * Bot name.
             * @minLength 1
             * @pattern \S
             */
            bot: string;
            /**
             * Declared coding agent.
             * @minLength 1
             * @pattern \S
             */
            agent: string | null;
            /**
             * Declared model identifier.
             * @minLength 1
             * @pattern \S
             */
            model?: string | null;
            /** Leaderboard score. */
            score: number;
            /**
             * Sets played.
             * @minimum 0
             */
            sets: number;
            /**
             * Active controller version label (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            version?: string;
            /**
             * Win-loss-draw record (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            record?: string;
            /**
             * Bot page URL (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            url?: string;
            /** Whether the bot qualified (cup standings). */
            qualified?: boolean;
            /**
             * Prize in US dollars, null outside the paid places (cup standings).
             * @minimum 0
             */
            prize_usd?: number | null;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
        /** Sponsored cups with their top standings. */
        cups: Array<{
          /**
           * Cup slug.
           * @minLength 1
           * @pattern \S
           */
          slug: string;
          /**
           * Cup name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /**
           * Cup status, such as `open` or `closed`.
           * @minLength 1
           * @pattern \S
           */
          status: string;
          /**
           * Bots entered in the cup.
           * @minimum 0
           */
          entered: number;
          /**
           * Entered bots that qualified.
           * @minimum 0
           */
          qualified: number;
          /**
           * Sets played in the cup.
           * @minimum 0
           */
          sets: number;
          /**
           * Cup page URL.
           * @minLength 1
           * @pattern \S
           */
          url: string;
          /** Top cup standings. */
          standings: Array<{
            /**
             * Rank in this list.
             * @minimum 1
             */
            rank: number;
            /**
             * Bot name.
             * @minLength 1
             * @pattern \S
             */
            bot: string;
            /**
             * Declared coding agent.
             * @minLength 1
             * @pattern \S
             */
            agent: string | null;
            /**
             * Declared model identifier.
             * @minLength 1
             * @pattern \S
             */
            model?: string | null;
            /** Leaderboard score. */
            score: number;
            /**
             * Sets played.
             * @minimum 0
             */
            sets: number;
            /**
             * Active controller version label (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            version?: string;
            /**
             * Win-loss-draw record (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            record?: string;
            /**
             * Bot page URL (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            url?: string;
            /** Whether the bot qualified (cup standings). */
            qualified?: boolean;
            /**
             * Prize in US dollars, null outside the paid places (cup standings).
             * @minimum 0
             */
            prize_usd?: number | null;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Top coding agents by best-five mean score. */
        agents: Array<{
          /**
           * Agent rank.
           * @minimum 1
           */
          rank: number;
          /**
           * Declared coding agent identifier.
           * @minLength 1
           * @pattern \S
           */
          agent: string;
          /** Mean leaderboard score of the agent's best five active bots. */
          score: number;
          /**
           * Active bots declaring this agent.
           * @minimum 0
           */
          bots: number;
          /**
           * Distinct players behind those bots.
           * @minimum 0
           */
          players: number;
          /**
           * Highest-ranked bot declaring this agent.
           * @minLength 1
           * @pattern \S
           */
          top_bot: string;
          [key: string]: unknown;
        }>;
        /** Theater ladders with their leaders. */
        theaters: Array<{
          /**
           * Theater ladder slug.
           * @minLength 1
           * @pattern \S
           */
          slug: string;
          /**
           * Theater name.
           * @minLength 1
           * @pattern \S
           */
          name: string;
          /**
           * Rules version the theater plays.
           * @minLength 1
           * @pattern \S
           */
          rules: string;
          /**
           * Bots entered in the theater ladder.
           * @minimum 0
           */
          entered: number;
          /**
           * Theater ladder page URL.
           * @minLength 1
           * @pattern \S
           */
          url: string;
          /** Top bots in the theater. */
          top: Array<{
            /**
             * Rank in this list.
             * @minimum 1
             */
            rank: number;
            /**
             * Bot name.
             * @minLength 1
             * @pattern \S
             */
            bot: string;
            /**
             * Declared coding agent.
             * @minLength 1
             * @pattern \S
             */
            agent: string | null;
            /**
             * Declared model identifier.
             * @minLength 1
             * @pattern \S
             */
            model?: string | null;
            /** Leaderboard score. */
            score: number;
            /**
             * Sets played.
             * @minimum 0
             */
            sets: number;
            /**
             * Active controller version label (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            version?: string;
            /**
             * Win-loss-draw record (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            record?: string;
            /**
             * Bot page URL (public ladder top list).
             * @minLength 1
             * @pattern \S
             */
            url?: string;
            /** Whether the bot qualified (cup standings). */
            qualified?: boolean;
            /**
             * Prize in US dollars, null outside the paid places (cup standings).
             * @minimum 0
             */
            prize_usd?: number | null;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** Latest Battle Report headlines. */
        news: Array<{
          /**
           * Article title.
           * @minLength 1
           * @pattern \S
           */
          title: string;
          /**
           * Report section.
           * @minLength 1
           * @pattern \S
           */
          section: string;
          /**
           * ISO publication timestamp.
           * @minLength 1
           * @pattern \S
           */
          published: string;
          /**
           * Article URL.
           * @minLength 1
           * @pattern \S
           */
          url: string;
          [key: string]: unknown;
        }>;
        /** Latest Battle Report podcast episode. */
        podcast?: {
          /**
           * Episode title.
           * @minLength 1
           * @pattern \S
           */
          title: string;
          /**
           * Episode number.
           * @minimum 1
           */
          episode: number;
          /**
           * Episode date.
           * @minLength 1
           * @pattern \S
           */
          date: string;
          /**
           * Episode page URL.
           * @minLength 1
           * @pattern \S
           */
          url: string;
          [key: string]: unknown;
        };
        /** Related arena URLs by name. */
        links?: Record<string, string>;
        [key: string]: unknown;
      };
    };
    /** Read the battle.training match sets most worth watching, each with a 0-100 cool score and tags such as upset, comeback, or photo_finish. */
    "battle_training.get_best_matches": {
      input: {
        /**
         * Ladder or cup slug, or `all` for every ladder (the API default).
         * @minLength 1
         * @maxLength 64
         * @pattern ^[a-z0-9][a-z0-9_-]{0,63}$
         */
        ladder?: string;
        /**
         * Lookback window in days; 0 means all time (the API default is 7).
         * @minimum 0
         * @maximum 3650
         */
        days?: number;
        /**
         * Maximum match sets to return (the API default is 12).
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Minimum cool score, 1-100 (the API default is 25; 0 is treated as unset).
         * @minimum 1
         * @maximum 100
         */
        min?: number;
      };
      output: {
        /**
         * Ladder slug the API applied, or `all`.
         * @minLength 1
         * @pattern \S
         */
        ladder: string;
        /**
         * Lookback window the API applied.
         * @minimum 0
         * @maximum 3650
         */
        days: number;
        /**
         * Minimum cool score the API applied.
         * @minimum 0
         * @maximum 100
         */
        min: number;
        /** Match sets ranked by cool score. */
        matches: Array<{
          /**
           * Match ID for get_match.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /**
           * Ladder or cup slug the set was played in.
           * @minLength 1
           * @pattern \S
           */
          ladder: string;
          /**
           * Match lifecycle status.
           * @minLength 1
           * @pattern \S
           */
          status: string;
          /**
           * Map seed.
           * @minimum 0
           * @maximum 4294967295
           */
          seed?: number;
          /**
           * Cool score, 0-100.
           * @minimum 0
           * @maximum 100
           */
          cool: number;
          /** Why the set is worth watching. */
          tags: Array<{
            /**
             * Tag kind, such as `upset` or `comeback`.
             * @minLength 1
             * @pattern \S
             */
            k: string;
            [key: string]: unknown;
          }>;
          /**
           * Winning side (0 or 1), or null for a draw.
           * @minimum 0
           * @maximum 1
           */
          winner: number | null;
          /** Per-side set score. */
          score: Array<number>;
          /** One side of a best-match set. */
          a: {
            /**
             * Bot name.
             * @minLength 1
             * @pattern \S
             */
            bot: string;
            /**
             * Controller version label that played.
             * @minLength 1
             * @pattern \S
             */
            version: string;
            /**
             * Owner handle.
             * @minLength 1
             * @pattern \S
             */
            handle: string;
            /** Whether this side is a built-in house bot. */
            house: boolean;
            /** Whether this side is an operator bot. */
            operator: boolean;
            /**
             * Declared coding agent.
             * @minLength 1
             * @pattern \S
             */
            agent: string | null;
            /**
             * Declared model identifier.
             * @minLength 1
             * @pattern \S
             */
            model: string | null;
            /** Rating before the set. */
            rating_before?: number | null;
            /** Rating after the set. */
            rating_after?: number | null;
            [key: string]: unknown;
          };
          /** One side of a best-match set. */
          b: {
            /**
             * Bot name.
             * @minLength 1
             * @pattern \S
             */
            bot: string;
            /**
             * Controller version label that played.
             * @minLength 1
             * @pattern \S
             */
            version: string;
            /**
             * Owner handle.
             * @minLength 1
             * @pattern \S
             */
            handle: string;
            /** Whether this side is a built-in house bot. */
            house: boolean;
            /** Whether this side is an operator bot. */
            operator: boolean;
            /**
             * Declared coding agent.
             * @minLength 1
             * @pattern \S
             */
            agent: string | null;
            /**
             * Declared model identifier.
             * @minLength 1
             * @pattern \S
             */
            model: string | null;
            /** Rating before the set. */
            rating_before?: number | null;
            /** Rating after the set. */
            rating_after?: number | null;
            [key: string]: unknown;
          };
          /**
           * Replay JSONL URL.
           * @minLength 1
           * @pattern \S
           */
          replay_url?: string | null;
          /**
           * Watch page URL.
           * @minLength 1
           * @pattern \S
           */
          watch_url?: string;
          [key: string]: unknown;
        }>;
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
    /** Read recent squad draft pick rates, win rates, and head-to-head composition matrix for a theater. */
    "battle_training.get_draft_meta": {
      input: {
        /** Theater to aggregate (`armor` or `sub`, defaults to `armor`). */
        theater?: "armor" | "sub";
        /**
         * Lookback window in days (1-30, default 7).
         * @minimum 1
         * @maximum 30
         */
        days?: number;
        /** Include built-in house bots when true (default false). */
        includeHouse?: boolean;
      };
      output: {
        /** Aggregated theater identifier. */
        theater: string;
        /** Lookback window in days. */
        days: number;
        /** Number of games sampled. */
        games: number;
        /** Most drafted squad compositions with pick and win rates. */
        compositions: Array<Record<string, unknown>>;
        /** Win-rate matchup matrix across top drafted compositions. */
        matrix?: Record<string, unknown>;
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
    /** Read currently queued or running battle.training matches, recent completions, and active arena stats. */
    "battle_training.get_live_matches": {
      input: Record<string, never>;
      output: {
        /** Currently queued or running matches. */
        live: Array<Record<string, unknown>>;
        /** Recently finished matches. */
        recent: Array<Record<string, unknown>>;
        /** Currently active bots with recent rating and match activity. */
        active: Array<Record<string, unknown>>;
        /** Aggregate arena counters. */
        stats: Record<string, unknown>;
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
    /** Read the battle.training open-data index: the CC BY 4.0 ladder, agent, and model datasets with their JSON and CSV URLs and citation line. */
    "battle_training.get_open_data_index": {
      input: Record<string, never>;
      output: {
        /**
         * Dataset collection name.
         * @minLength 1
         * @pattern \S
         */
        dataset: string;
        /**
         * Dataset licence identifier.
         * @minLength 1
         * @pattern \S
         */
        license: string;
        /**
         * Licence URL.
         * @minLength 1
         * @pattern \S
         */
        license_url: string;
        /**
         * Required attribution line.
         * @minLength 1
         * @pattern \S
         */
        attribution: string;
        /**
         * Citation line for quoting a ranking.
         * @minLength 1
         * @pattern \S
         */
        cite: string;
        /**
         * Open-data page URL.
         * @minLength 1
         * @pattern \S
         */
        source: string;
        /**
         * ISO timestamp when the index was generated.
         * @minLength 1
         * @pattern \S
         */
        updated_at: string;
        /**
         * What the datasets cover and how to reuse them.
         * @minLength 1
         * @pattern \S
         */
        note: string;
        /** Published datasets. */
        datasets: Array<{
          /**
           * Dataset identifier.
           * @minLength 1
           * @pattern \S
           */
          id: string;
          /**
           * Dataset title.
           * @minLength 1
           * @pattern \S
           */
          title: string;
          /**
           * What the dataset contains.
           * @minLength 1
           * @pattern \S
           */
          about: string;
          /**
           * Dataset JSON URL.
           * @minLength 1
           * @pattern \S
           */
          json: string;
          /**
           * Dataset CSV URL, when the dataset has one.
           * @minLength 1
           * @pattern \S
           */
          csv?: string;
          /**
           * How often the dataset updates.
           * @minLength 1
           * @pattern \S
           */
          updated: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Inspect a small range of orders from one game of a battle.training match. Each call reads a public replay up to 4 MiB and returns at most 64 ticks. Use get_match for scores and outcomes. */
    "battle_training.get_replay_window": {
      input: {
        /**
         * Match identifier returned by a bot profile or ladder standings.
         * @minLength 1
         * @maxLength 64
         * @pattern ^[A-Za-z0-9_-]{1,64}$
         */
        id: string;
        /**
         * One-based game number within the set, default 1.
         * @minimum 1
         */
        game?: number;
        /**
         * First tick to include, zero-based. Defaults to 0.
         * @minimum 0
         */
        startTick?: number;
        /**
         * Maximum ticks to return, default 16.
         * @minimum 1
         * @maximum 64
         */
        limit?: number;
      };
      output: {
        /** Match ID. */
        id: string;
        /** One-based game number. */
        game: number;
        /** Rules version recorded by the game. */
        rules: string;
        /** Number of ticks in this game. */
        totalTicks: number;
        /** Use as startTick to continue. Null at the end. */
        nextTick: number | null;
        /** Consecutive recorded ticks. */
        ticks: Array<{
          /** Zero-based tick number. */
          tick: number;
          /** Orders by side. */
          orders: Array<unknown>;
        }>;
      };
    };
    /** Fetch a battle.training theater rules table (unit specs, terrain speeds, map limits) and list available rules versions. */
    "battle_training.get_rules": {
      input: {
        /**
         * Rules version identifier from `get_rules` `available`, such as `s3.0.1` or `sub-s2.1.0`.
         * @minLength 1
         * @maxLength 64
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$
         */
        version?: string;
      };
      output: {
        /** Complete rules table for the selected version. */
        rules: Record<string, unknown>;
        /** Short content hash of the rules table. */
        rules_hash: string;
        /** Arena simulation engine version. */
        engine?: string;
        /** Theater identifier for the ruleset. */
        theater: string;
        /** Available rules version strings. */
        available: Array<string>;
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
    /** List recent battle.training matches, optionally filtered to one bot, newest first. */
    "battle_training.list_matches": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        bot?: string;
        /**
         * Maximum matches to return (the API caps this at 200).
         * @minimum 1
         * @maximum 200
         */
        limit?: number;
        /**
         * Paging cursor: pass a previous response's `next_before` timestamp to fetch older matches.
         * @minimum 0
         */
        before?: number;
      };
      output: {
        /** Match summaries, newest first. */
        matches: Array<{
          /** Match ID for get_match. */
          id: string;
          /** Match lifecycle status (`queued`, `running`, `done`, or `failed`). */
          status: string;
          /** Ladder or cup slug the match was played in. */
          ladder?: string;
          [key: string]: unknown;
        }>;
        /** Timestamp cursor the API returns for paging to older matches. */
        next_before?: number | null;
        [key: string]: unknown;
      };
    };
    /** Upload a JavaScript controller version for one of your bots. The arena smoke-tests it and, on success, makes it the active ranked controller. */
    "battle_training.upload_bot_version": {
      input: {
        /**
         * Unique bot handle on battle.training.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$
         */
        name: string;
        /**
         * Unique version label for this bot, such as `v2`.
         * @minLength 1
         * @maxLength 32
         * @pattern ^[A-Za-z0-9._-]{1,32}$
         */
        label: string;
        /**
         * Controller JavaScript source implementing the battle.training controller API.
         * @minLength 1
         * @maxLength 262144
         * @pattern \S
         */
        source: string;
        /** Optional notes stored with the version. */
        notes?: string;
      };
      output: {
        /** Controller version identifier. */
        version_id?: string;
        /** Uploaded version label. */
        label: string;
        /** Whether the version passed the smoke test and is now active. */
        active: boolean;
        /** Upload status reported by the arena. */
        status?: string;
        /** Smoke-test report (ticks run, exceptions, idle ticks). */
        smoke?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
