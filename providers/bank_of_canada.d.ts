import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the values of all series in a group, such as FX_RATES_DAILY for every daily exchange rate. */
    "bank_of_canada.get_group_observations": {
      input: (unknown) & (unknown);
      output: {
        /** The group. */
        group: {
          /** The ID of the group, such as FX_RATES_DAILY. */
          id: string;
          /** The name of the group. */
          label: string | null;
          /** What the group contains. */
          description: string | null;
        };
        /** The series with their values. */
        series: Array<{
          /** The ID of the series, such as FXUSDCAD. */
          id: string;
          /** The short name of the series. */
          label: string | null;
          /** What the series measures. */
          description: string | null;
          /** The unit of the values, such as Percent or Canadian dollars per US dollar. */
          unit: string | null;
          /** How often a value is published, such as Business daily or Monthly. */
          frequency: string | null;
          /** The values, newest first. Days without a value are left out. */
          observations: Array<{
            /** The day of the value, or the first day of a longer period. A few series have a category such as 30 years or the ID of an auction instead. */
            key: string;
            /** The value. Most are numbers but the details of an auction can be text such as an ISIN. */
            value: number | string | null;
          }>;
        }>;
      };
    };
    /** Get the values of one or more series. Daily exchange rates are FXUSDCAD, FXEURCAD and so on, monthly averages FXMUSDCAD and yearly ones FXAUSDCAD. The policy interest rate is V39079. */
    "bank_of_canada.get_observations": {
      input: (unknown) & (unknown);
      output: {
        /** The series with their values. */
        series: Array<{
          /** The ID of the series, such as FXUSDCAD. */
          id: string;
          /** The short name of the series. */
          label: string | null;
          /** What the series measures. */
          description: string | null;
          /** The unit of the values, such as Percent or Canadian dollars per US dollar. */
          unit: string | null;
          /** How often a value is published, such as Business daily or Monthly. */
          frequency: string | null;
          /** The values, newest first. Days without a value are left out. */
          observations: Array<{
            /** The day of the value, or the first day of a longer period. A few series have a category such as 30 years or the ID of an auction instead. */
            key: string;
            /** The value. Most are numbers but the details of an auction can be text such as an ISIN. */
            value: number | string | null;
          }>;
        }>;
      };
    };
    /** Find groups of series that belong together, such as all daily exchange rates. Returns the IDs that get_group_observations needs. */
    "bank_of_canada.search_groups": {
      input: {
        /**
         * The words to look for, such as exchange rates or bond yields. Put a phrase in double quotes.
         * @minLength 1
         */
        query: string;
        /**
         * The page of results, 50 on each. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
      };
      output: {
        /** The matching groups. */
        groups: Array<{
          /** The ID of the group, such as FX_RATES_DAILY. */
          id: string;
          /** The name of the group. */
          label: string | null;
          /** What the group contains. */
          description: string | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries matched. */
        totalCount: number;
      };
    };
    /** Find data series by words in their name or description. Returns the IDs that get_observations needs. There are about 16,500 series. */
    "bank_of_canada.search_series": {
      input: {
        /**
         * The words to look for, such as overnight rate target or 10 year bond yield. Put a phrase in double quotes.
         * @minLength 1
         */
        query: string;
        /**
         * The page of results, 50 on each. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
      };
      output: {
        /** The matching series. */
        series: Array<{
          /** The ID of the series, such as FXUSDCAD. */
          id: string;
          /** The short name of the series. */
          label: string | null;
          /** What the series measures. */
          description: string | null;
          /** The unit of the values, such as Percent or Canadian dollars per US dollar. */
          unit: string | null;
          /** How often a value is published, such as Business daily or Monthly. */
          frequency: string | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries matched. */
        totalCount: number;
      };
    };
  }
}
