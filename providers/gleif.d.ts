import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Find the entity behind a bank code, a security or a number in a business register. */
    "gleif.find_by_identifier": {
      input: {
        /** What the identifier is. */
        type: "bic" | "isin" | "registration_number";
        /**
         * The identifier, such as ROYCCAT2 for a BIC or US0378331005 for an ISIN. Several registers can use the same registration number and a part such as 30000 also finds HRB 30000.
         * @minLength 1
         */
        value: string;
        /**
         * The page of results. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * How many entries to return on a page. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The entities. */
        entities: Array<{
          /** The LEI. */
          lei: string;
          /** The official name in the language of the registration. */
          legalName: string;
          /** Former names, trading names and names in other languages. */
          otherNames: Array<{
            /** The name. */
            name: string;
            /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
            type: string | null;
          }>;
          /** ACTIVE, or INACTIVE for an entity that no longer exists. */
          status: string | null;
          /** The kind of entity, such as GENERAL, BRANCH or FUND. */
          category: string | null;
          /** The country or region whose law applies, such as US-DE. */
          jurisdiction: string | null;
          /** The number in the local business register. */
          registrationNumber: string | null;
          /** The GLEIF code of that register, such as RA000598. */
          registrationAuthority: string | null;
          /** The day the entity was founded, if known. */
          createdOn: string | null;
          /** An address. */
          legalAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** An address. */
          headquartersAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** The BIC (SWIFT) codes of a bank. */
          bics: Array<string>;
          /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
          leiStatus: string | null;
          /** The day the LEI has to be renewed. */
          leiRenewalDate: string | null;
          /** When the record was last updated. */
          leiUpdatedAt: string | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries there are in total. */
        totalCount: number;
      };
    };
    /** Get one entity by its LEI. */
    "gleif.get_entity": {
      input: {
        /**
         * The LEI, a code of 20 letters and digits. Use search_entities to find it.
         * @pattern ^[A-Z0-9]{18}[0-9]{2}$
         */
        lei: string;
      };
      output: {
        /** A company or other legal entity. */
        entity: {
          /** The LEI. */
          lei: string;
          /** The official name in the language of the registration. */
          legalName: string;
          /** Former names, trading names and names in other languages. */
          otherNames: Array<{
            /** The name. */
            name: string;
            /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
            type: string | null;
          }>;
          /** ACTIVE, or INACTIVE for an entity that no longer exists. */
          status: string | null;
          /** The kind of entity, such as GENERAL, BRANCH or FUND. */
          category: string | null;
          /** The country or region whose law applies, such as US-DE. */
          jurisdiction: string | null;
          /** The number in the local business register. */
          registrationNumber: string | null;
          /** The GLEIF code of that register, such as RA000598. */
          registrationAuthority: string | null;
          /** The day the entity was founded, if known. */
          createdOn: string | null;
          /** An address. */
          legalAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** An address. */
          headquartersAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** The BIC (SWIFT) codes of a bank. */
          bics: Array<string>;
          /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
          leiStatus: string | null;
          /** The day the LEI has to be renewed. */
          leiRenewalDate: string | null;
          /** When the record was last updated. */
          leiUpdatedAt: string | null;
        };
      };
    };
    /** Get the direct and the ultimate parent company of an entity, or the reason it gave for not having one. */
    "gleif.get_parents": {
      input: {
        /**
         * The LEI, a code of 20 letters and digits. Use search_entities to find it.
         * @pattern ^[A-Z0-9]{18}[0-9]{2}$
         */
        lei: string;
      };
      output: {
        /** The parent company. */
        directParent: {
          /** A company or other legal entity. */
          entity: {
            /** The LEI. */
            lei: string;
            /** The official name in the language of the registration. */
            legalName: string;
            /** Former names, trading names and names in other languages. */
            otherNames: Array<{
              /** The name. */
              name: string;
              /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
              type: string | null;
            }>;
            /** ACTIVE, or INACTIVE for an entity that no longer exists. */
            status: string | null;
            /** The kind of entity, such as GENERAL, BRANCH or FUND. */
            category: string | null;
            /** The country or region whose law applies, such as US-DE. */
            jurisdiction: string | null;
            /** The number in the local business register. */
            registrationNumber: string | null;
            /** The GLEIF code of that register, such as RA000598. */
            registrationAuthority: string | null;
            /** The day the entity was founded, if known. */
            createdOn: string | null;
            /** An address. */
            legalAddress: {
              /** The street and other address lines. */
              lines: Array<string>;
              /** The city. */
              city: string | null;
              /** The ISO 3166-2 code of the state or province, such as US-CA. */
              region: string | null;
              /** The ISO 3166-1 code of the country, such as US. */
              country: string | null;
              /** The postal code. */
              postalCode: string | null;
            } | null;
            /** An address. */
            headquartersAddress: {
              /** The street and other address lines. */
              lines: Array<string>;
              /** The city. */
              city: string | null;
              /** The ISO 3166-2 code of the state or province, such as US-CA. */
              region: string | null;
              /** The ISO 3166-1 code of the country, such as US. */
              country: string | null;
              /** The postal code. */
              postalCode: string | null;
            } | null;
            /** The BIC (SWIFT) codes of a bank. */
            bics: Array<string>;
            /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
            leiStatus: string | null;
            /** The day the LEI has to be renewed. */
            leiRenewalDate: string | null;
            /** When the record was last updated. */
            leiUpdatedAt: string | null;
          } | null;
          /** Why there is no parent company, such as NATURAL_PERSONS if people own the entity or NO_KNOWN_PERSON if nobody controls it. A branch reports neither a parent nor a reason. */
          reason: string | null;
        };
        /** The parent company. */
        ultimateParent: {
          /** A company or other legal entity. */
          entity: {
            /** The LEI. */
            lei: string;
            /** The official name in the language of the registration. */
            legalName: string;
            /** Former names, trading names and names in other languages. */
            otherNames: Array<{
              /** The name. */
              name: string;
              /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
              type: string | null;
            }>;
            /** ACTIVE, or INACTIVE for an entity that no longer exists. */
            status: string | null;
            /** The kind of entity, such as GENERAL, BRANCH or FUND. */
            category: string | null;
            /** The country or region whose law applies, such as US-DE. */
            jurisdiction: string | null;
            /** The number in the local business register. */
            registrationNumber: string | null;
            /** The GLEIF code of that register, such as RA000598. */
            registrationAuthority: string | null;
            /** The day the entity was founded, if known. */
            createdOn: string | null;
            /** An address. */
            legalAddress: {
              /** The street and other address lines. */
              lines: Array<string>;
              /** The city. */
              city: string | null;
              /** The ISO 3166-2 code of the state or province, such as US-CA. */
              region: string | null;
              /** The ISO 3166-1 code of the country, such as US. */
              country: string | null;
              /** The postal code. */
              postalCode: string | null;
            } | null;
            /** An address. */
            headquartersAddress: {
              /** The street and other address lines. */
              lines: Array<string>;
              /** The city. */
              city: string | null;
              /** The ISO 3166-2 code of the state or province, such as US-CA. */
              region: string | null;
              /** The ISO 3166-1 code of the country, such as US. */
              country: string | null;
              /** The postal code. */
              postalCode: string | null;
            } | null;
            /** The BIC (SWIFT) codes of a bank. */
            bics: Array<string>;
            /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
            leiStatus: string | null;
            /** The day the LEI has to be renewed. */
            leiRenewalDate: string | null;
            /** When the record was last updated. */
            leiUpdatedAt: string | null;
          } | null;
          /** Why there is no parent company, such as NATURAL_PERSONS if people own the entity or NO_KNOWN_PERSON if nobody controls it. A branch reports neither a parent nor a reason. */
          reason: string | null;
        };
      };
    };
    /** List the entities that name this one as their parent company. */
    "gleif.list_children": {
      input: {
        /**
         * The LEI, a code of 20 letters and digits. Use search_entities to find it.
         * @pattern ^[A-Z0-9]{18}[0-9]{2}$
         */
        lei: string;
        /** direct for the entities right below it, ultimate for all that have it at the top. Defaults to direct. */
        level?: "direct" | "ultimate";
        /**
         * The page of results. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * How many entries to return on a page. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The entities. */
        entities: Array<{
          /** The LEI. */
          lei: string;
          /** The official name in the language of the registration. */
          legalName: string;
          /** Former names, trading names and names in other languages. */
          otherNames: Array<{
            /** The name. */
            name: string;
            /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
            type: string | null;
          }>;
          /** ACTIVE, or INACTIVE for an entity that no longer exists. */
          status: string | null;
          /** The kind of entity, such as GENERAL, BRANCH or FUND. */
          category: string | null;
          /** The country or region whose law applies, such as US-DE. */
          jurisdiction: string | null;
          /** The number in the local business register. */
          registrationNumber: string | null;
          /** The GLEIF code of that register, such as RA000598. */
          registrationAuthority: string | null;
          /** The day the entity was founded, if known. */
          createdOn: string | null;
          /** An address. */
          legalAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** An address. */
          headquartersAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** The BIC (SWIFT) codes of a bank. */
          bics: Array<string>;
          /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
          leiStatus: string | null;
          /** The day the LEI has to be renewed. */
          leiRenewalDate: string | null;
          /** When the record was last updated. */
          leiUpdatedAt: string | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries there are in total. */
        totalCount: number;
      };
    };
    /** List the ISINs of the securities that an entity has issued. */
    "gleif.list_isins": {
      input: {
        /**
         * The LEI, a code of 20 letters and digits. Use search_entities to find it.
         * @pattern ^[A-Z0-9]{18}[0-9]{2}$
         */
        lei: string;
        /**
         * The page of results. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * How many entries to return on a page. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The ISINs. */
        isins: Array<string>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries there are in total. */
        totalCount: number;
      };
    };
    /** Find companies and other legal entities by name. Former names and names in other languages count too. */
    "gleif.search_entities": {
      input: {
        /**
         * The name or a part of it, such as Royal Bank of Canada.
         * @minLength 1
         */
        name: string;
        /**
         * Only entities with their legal address in this country, as a code such as CA.
         * @pattern ^[A-Z]{2}$
         */
        country?: string;
        /**
         * The page of results. Defaults to 1.
         * @exclusiveMinimum 0
         */
        page?: number;
        /**
         * How many entries to return on a page. Defaults to 10.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
      };
      output: {
        /** The entities. */
        entities: Array<{
          /** The LEI. */
          lei: string;
          /** The official name in the language of the registration. */
          legalName: string;
          /** Former names, trading names and names in other languages. */
          otherNames: Array<{
            /** The name. */
            name: string;
            /** The kind of name, such as PREVIOUS_LEGAL_NAME. */
            type: string | null;
          }>;
          /** ACTIVE, or INACTIVE for an entity that no longer exists. */
          status: string | null;
          /** The kind of entity, such as GENERAL, BRANCH or FUND. */
          category: string | null;
          /** The country or region whose law applies, such as US-DE. */
          jurisdiction: string | null;
          /** The number in the local business register. */
          registrationNumber: string | null;
          /** The GLEIF code of that register, such as RA000598. */
          registrationAuthority: string | null;
          /** The day the entity was founded, if known. */
          createdOn: string | null;
          /** An address. */
          legalAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** An address. */
          headquartersAddress: {
            /** The street and other address lines. */
            lines: Array<string>;
            /** The city. */
            city: string | null;
            /** The ISO 3166-2 code of the state or province, such as US-CA. */
            region: string | null;
            /** The ISO 3166-1 code of the country, such as US. */
            country: string | null;
            /** The postal code. */
            postalCode: string | null;
          } | null;
          /** The BIC (SWIFT) codes of a bank. */
          bics: Array<string>;
          /** The state of the LEI, such as ISSUED or LAPSED if it was not renewed. */
          leiStatus: string | null;
          /** The day the LEI has to be renewed. */
          leiRenewalDate: string | null;
          /** When the record was last updated. */
          leiUpdatedAt: string | null;
        }>;
        /** The page that was returned. */
        page: number;
        /** How many pages there are. */
        pageCount: number;
        /** How many entries there are in total. */
        totalCount: number;
      };
    };
  }
}
