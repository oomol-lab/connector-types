import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the values of one indicator for some or all countries, such as SP.POP.TOTL for the population or NY.GDP.MKTP.CD for the GDP in US dollars. */
    "world_bank.get_indicator_values": {
      input: (unknown) & (unknown);
      output: {
        /** The values on this page. */
        values: Array<{
          /** The code of three letters, such as CAN for Canada or WLD for the world. */
          countryCode: string;
          /** The name of the country or group. */
          countryName: string;
          /** The year. Some indicators have quarters such as 2026Q2 or months such as 2026M11. */
          date: string;
          /** The value, or null if there is none for this year. */
          value: number | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many values there are in total. */
        totalCount: number;
        /** The day the figures were last updated. */
        lastUpdated: string | null;
      };
    };
    /** Find the codes of countries and of groups such as the world, the European Union or all low income countries. */
    "world_bank.search_countries": {
      input: {
        /**
         * A part of the name or a code, such as Korea or EUU. Defaults to all of them.
         * @minLength 1
         */
        query?: string;
        /** Only countries or only groups. Defaults to both. */
        type?: "country" | "group";
      };
      output: {
        /** The matching countries and groups. */
        countries: Array<{
          /** The code of three letters, such as CAN for Canada or WLD for the world. */
          code: string;
          /** The code of two letters, such as CA. */
          shortCode: string | null;
          /** The name. */
          name: string;
          /** What the entry is. */
          type: "country" | "group";
          /** The World Bank region of a country, such as North America. */
          region: string | null;
          /** The income level of a country, such as High income. */
          incomeLevel: string | null;
          /** The capital city of a country. */
          capitalCity: string | null;
        }>;
      };
    };
    /** Find indicators by words in their name or description. Returns the IDs that get_indicator_values needs. Searches the World Development Indicators, the main collection with about 1,500 indicators. */
    "world_bank.search_indicators": {
      input: {
        /**
         * The words to look for, such as gdp per capita. An indicator has to contain all of them.
         * @minLength 1
         */
        query: string;
        /**
         * The most indicators to return. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The matching indicators. */
        indicators: Array<{
          /** The ID of the indicator, such as NY.GDP.PCAP.CD. */
          id: string;
          /** The name with the unit, such as GDP per capita (current US$). */
          name: string;
          /** What the indicator measures. */
          description: string | null;
          /** The organization that collected the figures. */
          source: string | null;
          /** The topics it belongs to. */
          topics: Array<string>;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
      };
    };
  }
}
