import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Put two to four tools of one kind beside each other: what each costs in the same case and what each has. */
    "skip_the_rest.compare_tools": {
      input: {
        /**
         * The tools, each by its name, its tool value in an earlier answer, or its site.
         * @minItems 2
         * @maxItems 4
         */
        tools: Array<string>;
        /**
         * The kind of software, by its kind value in list_kinds, such as hours.
         * @minLength 1
         */
        kind?: string;
        /**
         * How many people will use it.
         * @minimum 0
         */
        people?: number;
        /** How much is needed of the other things that the price depends on, by the point value in list_kinds, such as projects or invoices. Things counted over time are per month. */
        amounts?: Record<string, number>;
        /** year gives whatever costs least over a year, paid at once. month leaves out what is only sold by the year. Without it, prices are by the month with the yearly saving beside them. */
        pay?: "month" | "year";
        /**
         * Points the tool has to have, each written as the ask value in list_kinds.
         * @minItems 1
         */
        must?: Array<string>;
      };
      output: {
        /** The case the prices are for. */
        for: string;
        /** The tools with their cost. */
        tools: Array<{
          /** The value that identifies this tool in the other actions. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /**
           * The page about this tool on Skip The Rest.
           * @format uri
           */
          page?: string;
          /** What the tool costs in this case. */
          costs?: {
            /** The price in words. It says so when the price is not known. */
            says?: string;
            /** The cost per month. Missing when it is not known. */
            a_month?: number;
            /** The cost of twelve months. */
            a_year?: number;
            /** The currency the maker charges in, such as usd. Prices are never converted. */
            currency?: string;
            /** The plan that this case needs. */
            plan?: string;
            /** How the amount is made up, or why it is not known. */
            how?: string;
            /** What it costs when a year is paid at once, where that is cheaper. */
            a_year_at_once?: Record<string, unknown>;
            /** The maker's pages that the price rests on. */
            seen_at?: Array<{
              /**
               * The page of the maker.
               * @format uri
               */
              page?: string;
              /** The words on that page, written by the maker. */
              words?: string;
              /**
               * The day the words were last seen there.
               * @format date
               */
              seen?: string;
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
        /** What is compared. */
        points: Array<{
          /** The value that identifies the point. */
          point?: string;
          /** The name of the point. */
          name?: string;
          /** What each tool has of it, by its tool value. */
          at?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        /**
         * The same comparison as a page for a person.
         * @format uri
         */
        page: string;
        [key: string]: unknown;
      };
    };
    /** Find software by describing a need in words or specifying a kind. Refine the search with filters and see up to three top choices, their prices and other matches. */
    "skip_the_rest.find_tools": {
      input: Record<string, unknown>;
      output: {
        /** How many tools fit, and of how many. */
        says?: string;
        /** What to take and why, in words. */
        answer?: string;
        /** The case the prices are for. */
        for?: string;
        /** The question as it was understood, in the fields of this action. */
        asked?: Record<string, unknown>;
        /** At most three first choices. */
        first?: Array<{
          /** The value that identifies this tool in the other actions. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /**
           * The page about this tool on Skip The Rest.
           * @format uri
           */
          page?: string;
          /** What the tool costs in this case. */
          costs?: {
            /** The price in words. It says so when the price is not known. */
            says?: string;
            /** The cost per month. Missing when it is not known. */
            a_month?: number;
            /** The cost of twelve months. */
            a_year?: number;
            /** The currency the maker charges in, such as usd. Prices are never converted. */
            currency?: string;
            /** The plan that this case needs. */
            plan?: string;
            /** How the amount is made up, or why it is not known. */
            how?: string;
            /** What it costs when a year is paid at once, where that is cheaper. */
            a_year_at_once?: Record<string, unknown>;
            /** The maker's pages that the price rests on. */
            seen_at?: Array<{
              /**
               * The page of the maker.
               * @format uri
               */
              page?: string;
              /** The words on that page, written by the maker. */
              words?: string;
              /**
               * The day the words were last seen there.
               * @format date
               */
              seen?: string;
              [key: string]: unknown;
            }>;
            [key: string]: unknown;
          };
          /** False when not everything needed to be sure is known. */
          surely_fits?: boolean;
          [key: string]: unknown;
        }>;
        /** The other tools that fit. */
        others_that_fit?: Array<{
          /** The value that identifies this tool in the other actions. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /**
           * The page about this tool on Skip The Rest.
           * @format uri
           */
          page?: string;
          /** What it costs in this case, in words. */
          costs?: string;
          [key: string]: unknown;
        }>;
        /** Tools of which not enough is known. */
        others_that_may_fit?: Array<{
          /** The value that identifies this tool in the other actions. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /**
           * The page about this tool on Skip The Rest.
           * @format uri
           */
          page?: string;
          /** What it costs in this case, in words. */
          costs?: string;
          [key: string]: unknown;
        }>;
        /** The kinds to choose from when the words do not say which one is meant. */
        kinds?: Array<{
          /** The value that identifies this kind in the other actions. */
          kind?: string;
          /** The name of the kind. */
          name?: string;
          /** What this kind of software does. */
          is?: string;
          /** How many tools of this kind there are. */
          tools?: number;
          /** What is compared in this kind. Only present when one kind was asked for. */
          points?: Array<{
            /** The value that identifies the point. */
            point?: string;
            /** The name of the point. */
            name?: string;
            /** What a yes means exactly, or what is counted. */
            means?: string;
            /** How to ask for it in must, nice, not or amounts. */
            ask?: string;
            [key: string]: unknown;
          }>;
          /** The tools of this kind. Only present when one kind was asked for. */
          all?: Array<{
            /** The value that identifies this tool in the other actions. */
            tool?: string;
            /** The name of the tool. */
            name?: string;
            /**
             * The page about this tool on Skip The Rest.
             * @format uri
             */
            page?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /**
         * The same answer as a page for a person.
         * @format uri
         */
        page?: string;
        [key: string]: unknown;
      };
    };
    /** Work out what one tool costs for an exact number of people, which plan that takes, how the amount is made up and what it becomes with more or fewer people. */
    "skip_the_rest.get_cost": {
      input: {
        /**
         * The tool: its name, its tool value in an earlier answer, or the address of its site.
         * @minLength 1
         */
        tool: string;
        /**
         * The kind of software, by its kind value in list_kinds, such as hours.
         * @minLength 1
         */
        kind?: string;
        /**
         * How many people will use it.
         * @minimum 0
         */
        people?: number;
        /** How much is needed of the other things that the price depends on, by the point value in list_kinds, such as projects or invoices. Things counted over time are per month. */
        amounts?: Record<string, number>;
        /** year gives whatever costs least over a year, paid at once. month leaves out what is only sold by the year. Without it, prices are by the month with the yearly saving beside them. */
        pay?: "month" | "year";
        /**
         * Points the tool has to have, each written as the ask value in list_kinds.
         * @minItems 1
         */
        must?: Array<string>;
      };
      output: {
        /** The value that identifies this tool in the other actions. */
        tool: string;
        /** The name of the tool. */
        name: string;
        /**
         * The page about this tool on Skip The Rest.
         * @format uri
         */
        page?: string;
        /** The case the price is for. Without a case it is the one most people have. */
        for: string;
        /** What the tool costs in this case. */
        costs: {
          /** The price in words. It says so when the price is not known. */
          says?: string;
          /** The cost per month. Missing when it is not known. */
          a_month?: number;
          /** The cost of twelve months. */
          a_year?: number;
          /** The currency the maker charges in, such as usd. Prices are never converted. */
          currency?: string;
          /** The plan that this case needs. */
          plan?: string;
          /** How the amount is made up, or why it is not known. */
          how?: string;
          /** What it costs when a year is paid at once, where that is cheaper. */
          a_year_at_once?: Record<string, unknown>;
          /** The maker's pages that the price rests on. */
          seen_at?: Array<{
            /**
             * The page of the maker.
             * @format uri
             */
            page?: string;
            /** The words on that page, written by the maker. */
            words?: string;
            /**
             * The day the words were last seen there.
             * @format date
             */
            seen?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
        /** Each part of the amount. */
        sum?: Array<Record<string, unknown>>;
        /** The cost in some other cases. */
        with_more_or_less?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Get everything known about one tool: the verdict, who should and should not take it, every plan, its limits, alternatives and recent changes, with the source of each fact. */
    "skip_the_rest.get_tool": {
      input: {
        /**
         * The tool: its name, its tool value in an earlier answer, or the address of its site.
         * @minLength 1
         */
        tool: string;
      };
      output: {
        /** The value that identifies this tool in the other actions. */
        tool: string;
        /** The name of the tool. */
        name: string;
        /**
         * The page about this tool on Skip The Rest.
         * @format uri
         */
        page?: string;
        /** What the tool is, in one line. */
        is?: string;
        /**
         * The day the tool stopped. Everything else is then what it was.
         * @format date
         */
        stopped?: string;
        /** The kinds it belongs to. */
        kinds: Array<string>;
        /**
         * The site of the maker.
         * @format uri
         */
        site?: string;
        /** The verdict on the tool. */
        verdict?: string;
        /** When it is a good choice. */
        take_it_if?: Array<string>;
        /** When it is not. */
        leave_it_if?: Array<string>;
        /** Its limits. */
        limits?: Array<string>;
        /** Every plan as the maker shows it. */
        plans?: Array<Record<string, unknown>>;
        /** What it has, with the source of each point. */
        points?: Array<Record<string, unknown>>;
        /** What to take instead, and what each does better. */
        instead?: Array<Record<string, unknown>>;
        /** What changed, newest first. */
        changes?: Array<{
          /**
           * The day the change was seen.
           * @format date
           */
          day?: string;
          /** The tool it is about. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /** What changed: price, plan, limit, point, closed or name. */
          what?: string;
          /** The change in words. */
          says?: string;
          /** What it was before. */
          was?: string;
          /** What it is now. */
          now?: string;
          /** Whether a price went up. */
          dearer?: boolean;
          /**
           * The page of the maker that shows it.
           * @format uri
           */
          page?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List what changed at the tools since a day: prices that went up or down, plans that came or went, and tools that stopped. */
    "skip_the_rest.list_changes": {
      input: {
        /**
         * The first day to return, as YYYY-MM-DD. Defaults to 30 days ago.
         * @format date
         */
        since?: string;
        /**
         * The tool: its name, its tool value in an earlier answer, or the address of its site.
         * @minLength 1
         */
        tool?: string;
        /**
         * The kind of software, by its kind value in list_kinds, such as hours.
         * @minLength 1
         */
        kind?: string;
      };
      output: {
        /**
         * The first day that was looked at.
         * @format date
         */
        since: string;
        /** The changes, newest first. */
        changes: Array<{
          /**
           * The day the change was seen.
           * @format date
           */
          day?: string;
          /** The tool it is about. */
          tool?: string;
          /** The name of the tool. */
          name?: string;
          /** What changed: price, plan, limit, point, closed or name. */
          what?: string;
          /** The change in words. */
          says?: string;
          /** What it was before. */
          was?: string;
          /** What it is now. */
          now?: string;
          /** Whether a price went up. */
          dearer?: boolean;
          /**
           * The page of the maker that shows it.
           * @format uri
           */
          page?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the kinds of software that can be compared, such as time tracking or invoicing. Give one kind to also get its tools and the points to filter on in find_tools. */
    "skip_the_rest.list_kinds": {
      input: {
        /**
         * The kind of software, by its kind value in list_kinds, such as hours.
         * @minLength 1
         */
        kind?: string;
      };
      output: {
        /** The kinds of software. */
        kinds: Array<{
          /** The value that identifies this kind in the other actions. */
          kind?: string;
          /** The name of the kind. */
          name?: string;
          /** What this kind of software does. */
          is?: string;
          /** How many tools of this kind there are. */
          tools?: number;
          /** What is compared in this kind. Only present when one kind was asked for. */
          points?: Array<{
            /** The value that identifies the point. */
            point?: string;
            /** The name of the point. */
            name?: string;
            /** What a yes means exactly, or what is counted. */
            means?: string;
            /** How to ask for it in must, nice, not or amounts. */
            ask?: string;
            [key: string]: unknown;
          }>;
          /** The tools of this kind. Only present when one kind was asked for. */
          all?: Array<{
            /** The value that identifies this tool in the other actions. */
            tool?: string;
            /** The name of the tool. */
            name?: string;
            /**
             * The page about this tool on Skip The Rest.
             * @format uri
             */
            page?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
  }
}
