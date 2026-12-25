import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Add a first description to an existing listing. */
    "mercado_livre.add_item_description": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
        /**
         * Plain text description with optional line breaks.
         * @minLength 1
         * @pattern \S
         */
        plain_text: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Send a public answer to a buyer question. */
    "mercado_livre.answer_question": {
      input: {
        /**
         * Buyer question ID.
         * @pattern ^[1-9][0-9]*$
         */
        question_id: string;
        /**
         * Reply text visible to buyers.
         * @minLength 1
         * @pattern \S
         */
        text: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Publish a listing using category-specific fields and the seller's listing model. */
    "mercado_livre.create_item": {
      input: {
        /** Listing payload. Use family_name for User Products or title for classic listings. Add required category fields. */
        item: {
          /**
           * Listing title for the classic model.
           * @minLength 1
           * @pattern \S
           */
          title?: string;
          /**
           * Family name for User Products listings.
           * @minLength 1
           * @pattern \S
           */
          family_name?: string;
          /**
           * Unit price in the listing currency.
           * @minimum 0
           */
          price?: number;
          /**
           * Units available for sale.
           * @minimum 0
           */
          available_quantity?: number;
          /** Product attributes for the selected category. */
          attributes?: Array<Record<string, unknown>>;
          /** Listing images. */
          pictures?: Array<Record<string, unknown>>;
          /**
           * Category ID including the site prefix.
           * @pattern ^[A-Za-z0-9]+$
           */
          category_id: string;
          /**
           * Currency code such as BRL.
           * @minLength 1
           */
          currency_id?: string;
          /**
           * Listing type such as gold_special.
           * @minLength 1
           */
          listing_type_id?: string;
          /**
           * Item condition such as new.
           * @minLength 1
           */
          condition?: string;
          /**
           * Buying mode such as buy_it_now.
           * @minLength 1
           */
          buying_mode?: string;
          [key: string]: unknown;
        };
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get a category, its ancestry, children and listing settings. */
    "mercado_livre.get_category": {
      input: {
        /**
         * Category ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        category_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get listing details including price, stock and variations. */
    "mercado_livre.get_item": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get the plain text description of a listing. */
    "mercado_livre.get_item_description": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get prices for a listing, including quantity pricing when available. */
    "mercado_livre.get_item_prices": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Fetch up to 20 listings and inspect individual response codes. */
    "mercado_livre.get_items": {
      input: {
        /**
         * Listing IDs.
         * @minItems 1
         * @maxItems 20
         */
        ids: Array<string>;
        /**
         * Limit the response to these fields.
         * @minItems 1
         */
        attributes?: Array<string>;
      };
      output: {
        /** Individual listing responses. */
        data: Array<{
          /** HTTP status for this listing. */
          code?: number;
          /** Resource returned by Mercado Livre. */
          body?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
      };
    };
    /** Get the connected Mercado Livre account. */
    "mercado_livre.get_me": {
      input: Record<string, never>;
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get order details and shipment reference. */
    "mercado_livre.get_order": {
      input: {
        /**
         * Order ID.
         * @pattern ^[0-9]+$
         */
        order_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get a buyer question and its answer. */
    "mercado_livre.get_question": {
      input: {
        /**
         * Buyer question ID.
         * @pattern ^[1-9][0-9]*$
         */
        question_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get shipment status, delivery and tracking details. */
    "mercado_livre.get_shipment": {
      input: {
        /**
         * Shipment ID from the order.
         * @pattern ^[0-9]+$
         */
        shipment_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Get shipping costs for the sender and receiver. */
    "mercado_livre.get_shipment_costs": {
      input: {
        /**
         * Shipment ID from the order.
         * @pattern ^[0-9]+$
         */
        shipment_id: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** List top-level categories for a site. */
    "mercado_livre.list_categories": {
      input: {
        /**
         * Site code. Defaults to MLB for Brazil.
         * @pattern ^[A-Z]{3}$
         * @default "MLB"
         */
        site_id?: string;
      };
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List supported and required category attributes. */
    "mercado_livre.list_category_attributes": {
      input: {
        /**
         * Category ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        category_id: string;
      };
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List changes to the shipment status over time. */
    "mercado_livre.list_shipment_history": {
      input: {
        /**
         * Shipment ID from the order.
         * @pattern ^[0-9]+$
         */
        shipment_id: string;
      };
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List items included in a shipment. */
    "mercado_livre.list_shipment_items": {
      input: {
        /**
         * Shipment ID from the order.
         * @pattern ^[0-9]+$
         */
        shipment_id: string;
      };
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List Mercado Livre marketplaces and site codes. */
    "mercado_livre.list_sites": {
      input: Record<string, never>;
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** Suggest listing categories from a product title. */
    "mercado_livre.predict_category": {
      input: {
        /**
         * Site code. Defaults to MLB for Brazil.
         * @pattern ^[A-Z]{3}$
         * @default "MLB"
         */
        site_id?: string;
        /**
         * Product title.
         * @minLength 1
         * @pattern \S
         */
        q: string;
      };
      output: {
        /** Matching resources. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** Search the connected seller's listings by status or SKU. */
    "mercado_livre.search_my_items": {
      input: {
        /**
         * Number of records to return.
         * @minimum 1
         */
        limit?: number;
        /**
         * Number of records to skip.
         * @minimum 0
         */
        offset?: number;
        /**
         * Listing status such as active or paused.
         * @minLength 1
         */
        status?: string;
        /**
         * Custom seller field value.
         * @minLength 1
         */
        sku?: string;
        /**
         * Value of the SELLER_SKU attribute.
         * @minLength 1
         */
        seller_sku?: string;
        /**
         * Listing sort option returned in available_orders.
         * @minLength 1
         */
        orders?: string;
        /** Use scan to retrieve more than 1000 listings without offset. */
        search_type?: "scan";
        /**
         * Continuation cursor returned by the previous scan.
         * @minLength 1
         */
        scroll_id?: string;
      };
      output: {
        /** Seller listing search page. */
        data: {
          /** Matching listing IDs. */
          results?: Array<string>;
          /** Resource returned by Mercado Livre. */
          paging?: Record<string, unknown>;
          /**
           * Continuation cursor returned by the previous scan.
           * @minLength 1
           */
          scroll_id?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Search the connected seller's orders by status, dates or keyword. */
    "mercado_livre.search_orders": {
      input: {
        /**
         * Number of records to return.
         * @minimum 1
         */
        limit?: number;
        /**
         * Number of records to skip.
         * @minimum 0
         */
        offset?: number;
        /**
         * Order search term.
         * @minLength 1
         */
        q?: string;
        /** Sort by order date. */
        sort?: "date_asc" | "date_desc";
        /**
         * Order status such as paid.
         * @minLength 1
         */
        "order.status"?: string;
        /**
         * Creation time from, in ISO 8601 with offset.
         * @minLength 1
         */
        "order.date_created.from"?: string;
        /**
         * Creation time to, in ISO 8601 with offset.
         * @minLength 1
         */
        "order.date_created.to"?: string;
        /**
         * Last update from, in ISO 8601 with offset.
         * @minLength 1
         */
        "order.date_last_updated.from"?: string;
        /**
         * Last update to, in ISO 8601 with offset.
         * @minLength 1
         */
        "order.date_last_updated.to"?: string;
      };
      output: {
        /** Order search page. */
        data: {
          /** Matching resources. */
          results?: Array<Record<string, unknown>>;
          /** Resource returned by Mercado Livre. */
          paging?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
    };
    /** Find buyer questions for the connected seller. */
    "mercado_livre.search_questions": {
      input: {
        /**
         * Number of records to return.
         * @minimum 1
         */
        limit?: number;
        /**
         * Number of records to skip.
         * @minimum 0
         */
        offset?: number;
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id?: string;
        /**
         * Question status such as UNANSWERED.
         * @minLength 1
         */
        status?: string;
        /**
         * Comma-separated fields such as date_created.
         * @minLength 1
         */
        sort_fields?: string;
        /** Question sort direction. */
        sort_types?: "ASC" | "DESC";
      };
      output: {
        /** Buyer question search page. */
        data: {
          /** Matching resources. */
          questions?: Array<Record<string, unknown>>;
          /** Total matching questions. */
          total?: number;
          [key: string]: unknown;
        };
      };
    };
    /** Change listing fields such as price or stock. This can also close or delete a listing. */
    "mercado_livre.update_item": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
        /** Changed fields only. Include all entries when replacing a collection. */
        changes: {
          /**
           * Listing title for the classic model.
           * @minLength 1
           * @pattern \S
           */
          title?: string;
          /**
           * Family name for User Products listings.
           * @minLength 1
           * @pattern \S
           */
          family_name?: string;
          /**
           * Unit price in the listing currency.
           * @minimum 0
           */
          price?: number;
          /**
           * Units available for sale.
           * @minimum 0
           */
          available_quantity?: number;
          /** Product attributes for the selected category. */
          attributes?: Array<Record<string, unknown>>;
          /** Listing images. */
          pictures?: Array<Record<string, unknown>>;
          /**
           * Listing state such as active, paused or closed.
           * @minLength 1
           */
          status?: string;
          [key: string]: unknown;
        };
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
    /** Replace the existing listing description. */
    "mercado_livre.update_item_description": {
      input: {
        /**
         * Listing ID including the site prefix.
         * @pattern ^[A-Za-z0-9]+$
         */
        item_id: string;
        /**
         * Plain text description with optional line breaks.
         * @minLength 1
         * @pattern \S
         */
        plain_text: string;
      };
      output: {
        /** Resource returned by Mercado Livre. */
        data: Record<string, unknown>;
      };
    };
  }
}
