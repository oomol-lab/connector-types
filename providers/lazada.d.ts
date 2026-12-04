import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Retrieve required and optional product attributes for a Lazada leaf category. */
    "lazada.get_category_attributes": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /** Leaf category ID obtained from get_category_tree (integer or numeric string). */
        primary_category_id: number | string;
        /**
         * Language code for attribute labels and options (for example en_US or en_SG).
         * @minLength 1
         */
        language_code?: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Attribute definitions for the requested category. */
        attributes: Array<{
          /** Attribute field name. */
          name?: string;
          /** Localized attribute label. */
          label?: string;
          /** Whether the attribute is mandatory (1) or optional (0). */
          is_mandatory?: number;
          /** Expected attribute input control type. */
          input_type?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Retrieve the hierarchical Lazada product category tree for a marketplace. */
    "lazada.get_category_tree": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Language code for category names (for example en_US, en_SG, ms_MY, th_TH, id_ID, vi_VN, fil_PH). Defaults to en_US.
         * @minLength 1
         */
        language_code?: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Top-level product categories and nested children. */
        categories: Array<{
          /** Lazada category ID. */
          category_id?: number;
          /** Category display name. */
          name?: string;
          /** Whether this category is a leaf category. */
          leaf?: boolean;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Retrieve line items for up to 50 Lazada orders in a single request. */
    "lazada.get_multiple_order_items": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Order IDs to fetch (1 to 50 orders).
         * @minItems 1
         * @maxItems 50
         */
        order_ids: Array<string>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Order entries containing their line items. */
        orders: Array<{
          /** Unique Lazada order ID. */
          order_id?: string | number;
          /** Line items belonging to this order. */
          order_items?: Array<{
            /** Unique order item ID. */
            order_item_id?: string | number;
            /** Current fulfillment status of the item. */
            status?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Retrieve details for a single Lazada order by order_id. Buyer fields may be masked unless Data Unmask privileges are approved. */
    "lazada.get_order": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Unique Lazada order ID.
         * @minLength 1
         */
        order_id: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Detailed Lazada order record. */
        order: {
          /** Unique Lazada order ID. */
          order_id?: string | number;
          /** Display order number. */
          order_number?: string | number;
          /** Order item subtotal price. */
          price?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Retrieve all line items belonging to a single Lazada order. */
    "lazada.get_order_items": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Unique Lazada order ID.
         * @minLength 1
         */
        order_id: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Items contained in the order. */
        order_items: Array<{
          /** Unique order item ID. */
          order_item_id?: string | number;
          /** Parent order ID. */
          order_id?: string | number;
          /** Seller SKU. */
          sku?: string;
          /** Current fulfillment status of the item. */
          status?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Query logistics tracking events and milestones for a Lazada order after Ready to Ship. */
    "lazada.get_order_trace": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Lazada order ID.
         * @minLength 1
         */
        order_id: string;
        /**
         * Language locale for tracking event descriptions (for example en).
         * @minLength 1
         */
        locale?: string;
        /** Optional fulfillment package IDs to filter tracking details. */
        ofc_package_id_list?: Array<string>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream logistics tracking modules and events. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Retrieve Air Waybill (AWB) shipping labels or documents for up to 20 Lazada fulfillment packages. */
    "lazada.get_package_documents": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /** Document output format. */
        doc_type: "PDF" | "HTML";
        /**
         * Package IDs to print (1 to 20 packages).
         * @minItems 1
         * @maxItems 20
         */
        package_ids: Array<string>;
        /** Whether to include item details on the AWB label. */
        print_item_list?: boolean;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream document URL or content payload. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Retrieve detailed information and child SKUs for a single Lazada product by item_id or seller_sku. */
    "lazada.get_product": {
      input: Record<string, unknown>;
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Detailed Lazada product and SKU information. */
        product: {
          /** Lazada product item ID. */
          item_id?: number;
          /** Primary category ID. */
          primary_category?: number;
          /** Product status. */
          status?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get profile metadata for the connected Lazada seller, including seller ID, shop name, short code, location, and cross-border status. */
    "lazada.get_seller": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Authenticated Lazada seller profile. */
        seller: {
          /** Unique Lazada seller ID. */
          seller_id?: number;
          /** Seller short code. */
          short_code?: string;
          /** Display name of the store. */
          name?: string;
          /** Seller country or region code. */
          location?: string;
          /** Whether the seller is a cross-border seller. */
          cb?: boolean;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Query available shipment providers and allocation types before packing Lazada order items. */
    "lazada.get_shipment_providers": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Orders to query (1 to 20 orders).
         * @minItems 1
         * @maxItems 20
         */
        orders: Array<{
          /**
           * Numeric Lazada order ID.
           * @minLength 1
           */
          order_id: string;
          /**
           * Numeric order item IDs within the order.
           * @minItems 1
           */
          order_item_ids: Array<string>;
        }>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream shipment provider result object. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** List orders in the connected Lazada store. Requires at least one of created_after or update_after. Buyer fields may be masked unless the app has Data Unmask privileges. */
    "lazada.list_orders": {
      input: Record<string, unknown>;
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Number of orders returned in this response. */
        count?: number;
        /** Total number of matching orders. */
        count_total?: number;
        /** Orders matching the query. */
        orders: Array<{
          /** Unique Lazada order ID. */
          order_id?: string | number;
          /** Display order number. */
          order_number?: string | number;
          /** Order item subtotal price. */
          price?: string;
          /** Order creation timestamp. */
          created_at?: string;
          /** Order last-updated timestamp. */
          updated_at?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Retrieve seller payout statements and settlement statuses created after a given date. */
    "lazada.list_payout_statuses": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Start date or ISO 8601 timestamp for payout statements (for example 2026-01-01).
         * @minLength 1
         */
        created_after: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Seller payout statement records. */
        statements: Array<{
          /** Unique statement number. */
          statement_number?: string;
          /** Net payout amount. */
          payout?: string;
          /** Payment status indicator (1 for paid, 0 for unpaid). */
          paid?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List products in the connected Lazada store with status, keyword, SKU, update time, and pagination filters. */
    "lazada.list_products": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Product status filter. Defaults to all.
         * @default "all"
         */
        filter?: "all" | "live" | "inactive" | "deleted" | "pending" | "rejected" | "sold-out" | "image-missing";
        /**
         * Keyword matching product title or Seller SKU.
         * @minLength 1
         */
        search?: string;
        /**
         * ISO 8601 lower bound for product creation time (for example 2026-01-01T00:00:00+08:00).
         * @minLength 1
         */
        created_after?: string;
        /**
         * ISO 8601 upper bound for product creation time.
         * @minLength 1
         */
        created_before?: string;
        /**
         * ISO 8601 lower bound for product update time.
         * @minLength 1
         */
        update_after?: string;
        /**
         * ISO 8601 upper bound for product update time.
         * @minLength 1
         */
        update_before?: string;
        /**
         * Filter by up to 100 exact Seller SKU values.
         * @minItems 1
         * @maxItems 100
         */
        sku_seller_list?: Array<string>;
        /** Set to 1 to include detailed warehouse and reserved stock breakdown. */
        options?: number;
        /**
         * Zero-based offset of records to skip for pagination.
         * @minimum 0
         */
        offset?: number;
        /**
         * Maximum number of products to return (1 to 50). Defaults to 20.
         * @minimum 1
         * @maximum 50
         * @default 20
         */
        limit?: number;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Total number of products matching the query. */
        total_products?: number;
        /** Products returned on this page. */
        products: Array<{
          /** Lazada product item ID. */
          item_id?: number;
          /** Primary category ID. */
          primary_category?: number;
          /** Product status. */
          status?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List reverse order items (returns, refunds, and cancellations) for the connected Lazada seller. */
    "lazada.list_reverse_orders": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * One-based page number. Defaults to 1.
         * @exclusiveMinimum 0
         * @default 1
         */
        page_no?: number;
        /**
         * Maximum number of reverse order lines per page (1 to 100). Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /**
         * Filter by original forward trade order ID.
         * @minLength 1
         */
        trade_order_id?: string;
        /**
         * Filter by specific reverse order ID.
         * @minLength 1
         */
        reverse_order_id?: string;
        /**
         * Filter by return destination type (for example RTM).
         * @minLength 1
         */
        return_to_type?: string;
        /**
         * Filter by request type (for example ONLY_REFUND, RETURN_AND_REFUND).
         * @minItems 1
         */
        request_type_list?: Array<string>;
        /**
         * Filter by reverse order statuses.
         * @minItems 1
         */
        reverse_status_list?: Array<string>;
        /**
         * Filter by fulfillment center reverse statuses.
         * @minItems 1
         */
        ofc_status_list?: Array<string>;
        /**
         * Lower bound for reverse order line creation time in Unix milliseconds.
         * @minimum 0
         */
        reverse_order_line_time_range_start?: number;
        /**
         * Upper bound for reverse order line creation time in Unix milliseconds.
         * @minimum 0
         */
        reverse_order_line_time_range_end?: number;
        /**
         * Lower bound for reverse order line update time in Unix milliseconds.
         * @minimum 0
         */
        reverse_order_line_modified_time_range_start?: number;
        /**
         * Upper bound for reverse order line update time in Unix milliseconds.
         * @minimum 0
         */
        reverse_order_line_modified_time_range_end?: number;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream paginated reverse order items result. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Query seller transaction and fee ledger entries within a date range (up to 180 days). */
    "lazada.list_transaction_details": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Start date for transaction records (for example 2026-01-01).
         * @minLength 1
         */
        start_time: string;
        /**
         * End date for transaction records (for example 2026-01-31). Range must not exceed 180 days.
         * @minLength 1
         */
        end_time: string;
        /**
         * Optional transaction type ID filter.
         * @minLength 1
         */
        trans_type?: string;
        /**
         * Optional forward trade order ID filter.
         * @minLength 1
         */
        trade_order_id?: string;
        /**
         * Optional order item ID filter.
         * @minLength 1
         */
        trade_order_line_id?: string;
        /**
         * Zero-based offset of records to skip for pagination.
         * @minimum 0
         */
        offset?: number;
        /**
         * Maximum number of transaction lines to return (1 to 500).
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Seller transaction ledger lines. */
        transactions: Array<{
          /** Unique transaction number. */
          transaction_number?: string;
          /** Transaction amount. */
          amount?: string;
          /** Transaction fee or revenue type. */
          transaction_type?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Mark up to 20 packed Lazada fulfillment packages as Ready to Ship (RTS). */
    "lazada.mark_packages_ready_to_ship": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Package IDs to mark Ready to Ship (1 to 20 packages).
         * @minItems 1
         * @maxItems 20
         */
        package_ids: Array<string>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream Ready to Ship result. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Pack pending or repacked Lazada order items into fulfillment packages and retrieve generated package IDs and tracking numbers. */
    "lazada.pack_orders": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * Orders and item IDs to pack (1 to 20 orders).
         * @minItems 1
         * @maxItems 20
         */
        pack_order_list: Array<{
          /**
           * Numeric Lazada order ID.
           * @minLength 1
           */
          order_id: string;
          /**
           * Numeric order item IDs to pack together.
           * @minItems 1
           */
          order_item_list: Array<string>;
        }>;
        /**
         * Delivery type required by Lazada pack API. Defaults to dropship.
         * @default "dropship"
         */
        delivery_type?: "dropship";
        /**
         * Shipping allocation type returned by get_shipment_providers (for example TFS, NTFS, or DBS).
         * @minLength 1
         */
        shipping_allocate_type: string;
        /**
         * Selected shipment provider code returned by get_shipment_providers. Required when shipping_allocate_type is NTFS (cross-border); omitted for TFS and DBS.
         * @minLength 1
         */
        shipment_provider_code?: string;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream pack result containing package_id and tracking_number. */
        result: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Update retail price, promotional sale price, promotional window, and stock quantity for up to 50 Lazada SKUs. */
    "lazada.update_price_quantity": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * SKUs to update (1 to 50 items).
         * @minItems 1
         * @maxItems 50
         */
        skus: Array<Record<string, unknown>>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream result payload returned by Lazada. */
        data: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Override sellable inventory quantities for up to 50 Lazada SKUs (single-warehouse or multi-warehouse). Batch sizes up to 20 are recommended. */
    "lazada.update_sellable_stock": {
      input: {
        /** Lazada marketplace country code. Defaults to the connected seller country (or SG). */
        country?: "SG" | "MY" | "TH" | "VN" | "ID" | "PH";
        /**
         * SKUs to update (1 to 50 items).
         * @minItems 1
         * @maxItems 50
         */
        skus: Array<Record<string, unknown>>;
      };
      output: {
        /** Lazada Open Platform request ID for upstream troubleshooting. */
        request_id?: string;
        /** Upstream result payload returned by Lazada. */
        data: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
  }
}
