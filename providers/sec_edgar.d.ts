import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the SEC profile of a company or other filer, with its industry, tickers, fiscal year end, addresses and former names. */
    "sec_edgar.get_company": {
      input: {
        /**
         * The CIK, the number the SEC gives each filer, such as 320193 for Apple. Leading zeros are fine. Use search_companies to find it.
         * @pattern ^[0-9]{1,10}$
         */
        cik: string;
      };
      output: {
        /** The company profile. */
        company: {
          /** The CIK without leading zeros. */
          cik: string;
          /** The current name. */
          name: string;
          /** The kind of filer, such as operating or investment. */
          entityType: string | null;
          /** The ticker symbols of the company. */
          listings: Array<{
            /** The ticker symbol. */
            ticker: string;
            /** The exchange it trades on. */
            exchange: string | null;
          }>;
          /** The SIC industry code. */
          industryCode: string | null;
          /** The SIC industry name. */
          industry: string | null;
          /** The size category of the filer, such as Large accelerated filer. */
          filerCategory: string | null;
          /** The month and day the fiscal year ends, such as 09-25. */
          fiscalYearEnd: string | null;
          /** The SEC code of the state or country of incorporation. */
          stateOfIncorporation: string | null;
          /** The employer identification number. */
          ein: string | null;
          /** The phone number. */
          phone: string | null;
          /** The website given to the SEC. */
          website: string | null;
          /** A company address. */
          businessAddress: {
            /** The first address line. */
            street1: string | null;
            /** The second address line. */
            street2: string | null;
            /** The city. */
            city: string | null;
            /** The SEC code of the state or country. */
            stateOrCountry: string | null;
            /** The postal code. */
            zipCode: string | null;
          } | null;
          /** A company address. */
          mailingAddress: {
            /** The first address line. */
            street1: string | null;
            /** The second address line. */
            street2: string | null;
            /** The city. */
            city: string | null;
            /** The SEC code of the state or country. */
            stateOrCountry: string | null;
            /** The postal code. */
            zipCode: string | null;
          } | null;
          /** The names used before the current one. */
          formerNames: Array<{
            /** The former name. */
            name: string;
            /** When the name was first used in a filing. */
            from: string | null;
            /** When the name was last used in a filing. */
            to: string | null;
          }>;
        };
      };
    };
    /** Get every value a company has reported for one figure, such as net income, newest first. Use list_company_concepts to find the tag. */
    "sec_edgar.get_company_concept": {
      input: {
        /**
         * The CIK, the number the SEC gives each filer, such as 320193 for Apple. Leading zeros are fine. Use search_companies to find it.
         * @pattern ^[0-9]{1,10}$
         */
        cik: string;
        /**
         * The reporting standard the tag belongs to, as returned by list_company_concepts. US companies use us-gaap, most foreign companies ifrs-full and general company data is in dei. Defaults to us-gaap.
         * @pattern ^[a-z][a-z0-9-]*$
         */
        taxonomy?: string;
        /**
         * The XBRL tag of the figure, such as NetIncomeLoss, Assets or EarningsPerShareDiluted.
         * @pattern ^[A-Za-z][A-Za-z0-9]*$
         */
        tag: string;
        /**
         * Only return values in this unit, such as USD or USD/shares.
         * @minLength 1
         */
        unit?: string;
        /** Return one value for each calendar year or quarter. This leaves out values repeated in later filings and other periods such as nine month totals. */
        onePerPeriod?: boolean;
        /**
         * The most values to return. Defaults to 100.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
      };
      output: {
        /** The CIK without leading zeros. */
        cik: string;
        /** The company name. */
        companyName: string;
        /** The readable name of the figure. */
        label: string | null;
        /** What the figure covers, as defined by the reporting standard. */
        description: string | null;
        /** The values, newest first. */
        facts: Array<{
          /** The value. */
          value: number;
          /** The unit of the value. */
          unit: string;
          /** The first day of the period, or null for a figure at one point in time. */
          start: string | null;
          /** The last day of the period, or the day of a figure at one point in time. */
          end: string;
          /** The fiscal year of the filing. */
          fiscalYear: number | null;
          /** The fiscal period of the filing, such as Q1 or FY. */
          fiscalPeriod: string | null;
          /** The form type of the filing. */
          form: string | null;
          /** The day the filing was made. */
          filingDate: string | null;
          /** The accession number, which identifies the filing. */
          accessionNumber: string;
          /** The calendar period this value stands for, such as CY2025Q1, if it has one. */
          frame: string | null;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
      };
    };
    /** Compare one figure across all companies for one calendar period, such as total assets at the end of a quarter, sorted by value. */
    "sec_edgar.get_frame": {
      input: {
        /**
         * The reporting standard the tag belongs to, as returned by list_company_concepts. US companies use us-gaap, most foreign companies ifrs-full and general company data is in dei. Defaults to us-gaap.
         * @pattern ^[a-z][a-z0-9-]*$
         */
        taxonomy?: string;
        /**
         * The XBRL tag of the figure, such as NetIncomeLoss, Assets or EarningsPerShareDiluted.
         * @pattern ^[A-Za-z][A-Za-z0-9]*$
         */
        tag: string;
        /**
         * The unit, such as USD, shares or USD/shares. Defaults to USD.
         * @minLength 1
         */
        unit?: string;
        /**
         * CY2024 for a year, CY2024Q1 for a quarter or CY2024Q1I for a figure at one point in time, such as those on a balance sheet.
         * @pattern ^CY[0-9]{4}(Q[1-4]I?)?$
         */
        period: string;
        /** Which values come first. Defaults to largest. */
        order?: "largest" | "smallest";
        /**
         * The most companies to return. Defaults to 50.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
      };
      output: {
        /** The readable name of the figure. */
        label: string | null;
        /** What the figure covers, as defined by the reporting standard. */
        description: string | null;
        /** The companies in the chosen order. */
        companies: Array<{
          /** The CIK without leading zeros. */
          cik: string;
          /** The company name. */
          companyName: string;
          /** The country and state, such as US-CA. */
          location: string | null;
          /** The value. */
          value: number;
          /** The first day of the period, or null for a figure at one point in time. */
          start: string | null;
          /** The last day of the period, or the day of a figure at one point in time. */
          end: string;
          /** The accession number, which identifies the filing. */
          accessionNumber: string;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
      };
    };
    /** List the figures a company has reported, such as revenue, debt or shares outstanding, with the XBRL tags needed to read them. Tags in current use come first. */
    "sec_edgar.list_company_concepts": {
      input: {
        /**
         * The CIK, the number the SEC gives each filer, such as 320193 for Apple. Leading zeros are fine. Use search_companies to find it.
         * @pattern ^[0-9]{1,10}$
         */
        cik: string;
        /**
         * Only return figures with this text in the tag or label, such as revenue.
         * @minLength 1
         */
        query?: string;
        /**
         * The most figures to return. Defaults to 50.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
      };
      output: {
        /** The CIK without leading zeros. */
        cik: string;
        /** The company name. */
        companyName: string;
        /** The figures, starting with those reported for the latest date. */
        concepts: Array<{
          /** The reporting standard, such as us-gaap. */
          taxonomy: string;
          /** The XBRL tag. */
          tag: string;
          /** The readable name of the figure. */
          label: string | null;
          /** The units it was reported in, such as USD or USD/shares. */
          units: Array<string>;
          /** How many values were reported. */
          factCount: number;
          /** The latest date with a reported value. */
          latestEnd: string;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
      };
    };
    /** List the filings of a company, newest first, with links to the documents. Can be filtered by form type, such as 10-K, 10-Q or 8-K, and by filing date. */
    "sec_edgar.list_filings": {
      input: {
        /**
         * The CIK, the number the SEC gives each filer, such as 320193 for Apple. Leading zeros are fine. Use search_companies to find it.
         * @pattern ^[0-9]{1,10}$
         */
        cik: string;
        /**
         * Only return these form types, such as 10-K. Amendments are a type of their own, such as 10-K/A.
         * @minItems 1
         */
        forms?: Array<string>;
        /**
         * Only return filings from this date on, in YYYY-MM-DD format.
         * @format date
         */
        filedFrom?: string;
        /**
         * Only return filings up to this date, in YYYY-MM-DD format.
         * @format date
         */
        filedTo?: string;
        /**
         * The most filings to return. Defaults to 20.
         * @minimum 1
         * @maximum 1000
         */
        limit?: number;
        /**
         * Read an older part of the history. Use a name from olderFiles in the first response for this company.
         * @pattern ^CIK[0-9]{10}-submissions-[0-9]+\.json$
         */
        olderFile?: string;
      };
      output: {
        /** The CIK without leading zeros. */
        cik: string;
        /** The matching filings, newest first. */
        filings: Array<{
          /** The accession number, which identifies the filing. */
          accessionNumber: string;
          /** The form type. */
          form: string;
          /** The day it was filed. */
          filingDate: string;
          /** The last day of the period it covers or the day of the event. */
          reportDate: string | null;
          /** When the SEC accepted it. */
          acceptedAt: string | null;
          /** The item numbers of an 8-K, such as 2.02 for results of operations. A few other forms list details of their own here. */
          items: Array<string>;
          /** The description of the main document. */
          description: string | null;
          /** The link to the main document. */
          documentUrl: string | null;
          /** The link to the page with all documents of the filing. */
          indexUrl: string;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
        /** The older parts of the history that these filings leave out. The SEC keeps at least one year or 1,000 filings in the first part. */
        olderFiles: Array<{
          /** The name to pass as olderFile. */
          name: string;
          /** How many filings it holds. */
          filingCount: number;
          /** The date of its oldest filing. */
          filedFrom: string;
          /** The date of its newest filing. */
          filedTo: string;
        }>;
      };
    };
    /** Find listed companies by ticker symbol or by a part of their name. Returns the CIK that the other SEC EDGAR actions need. */
    "sec_edgar.search_companies": {
      input: {
        /**
         * A ticker symbol such as AAPL or BRK.B, or a part of the company name.
         * @minLength 1
         */
        query: string;
        /**
         * The most companies to return. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The matching companies. A company with several share classes has one entry for each ticker. */
        companies: Array<{
          /** The CIK without leading zeros. */
          cik: string;
          /** The company name. */
          name: string;
          /** The ticker symbol. */
          ticker: string;
          /** The exchange, such as Nasdaq, NYSE or OTC. */
          exchange: string | null;
        }>;
        /** How many entries matched before the limit was applied. */
        matchCount: number;
      };
    };
  }
}
