import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Activate up to 20 deactivated TikTok Shop products to submit them for listing review. */
    "tiktok_shop.activate_products": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Up to 20 product IDs to activate.
         * @minItems 1
         * @maxItems 20
         */
        product_ids: Array<string>;
        /** Listing platforms for migrated Tokopedia sellers. */
        listing_platforms?: Array<"TOKOPEDIA" | "TIKTOK_SHOP">;
      };
      output: {
        /** Per-product activation errors when partial failures occur. */
        errors?: Array<{
          /** Upstream error code. */
          code?: number;
          /** Upstream error message. */
          message?: string;
          /** Structured error detail. */
          detail?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Approve a pending buyer-initiated order cancellation request in TikTok Shop. */
    "tiktok_shop.approve_cancellation": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        cancel_id: string;
        /**
         * Unique idempotency key (up to 255 characters) for safe retries.
         * @minLength 1
         * @maxLength 255
         */
        idempotency_key?: string;
      };
      output: Record<string, unknown>;
    };
    /** Approve a buyer return, refund or replacement request, or offer a partial or returnless refund. */
    "tiktok_shop.approve_return": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        return_id: string;
        /**
         * Unique idempotency key (up to 255 characters) for safe retries.
         * @minLength 1
         * @maxLength 255
         */
        idempotency_key?: string;
        /** Seller approval decision matching the return type and status. */
        decision: "APPROVE_REFUND" | "APPROVE_RETURN" | "APPROVE_RECEIVED_PACKAGE" | "APPROVE_REPLACEMENT" | "ISSUE_REPLACEMENT_REFUND" | "OFFER_PARTIAL_REFUND" | "DIRECT_REFUND";
        /** Issue a returnless full refund when decision is APPROVE_RETURN. */
        buyer_keep_item?: boolean;
        /** Partial refund amount required only when decision is OFFER_PARTIAL_REFUND. */
        partial_refund?: {
          /**
           * Refund currency matching the return request.
           * @minLength 1
           */
          currency: string;
          /**
           * Partial refund amount.
           * @minLength 1
           */
          amount: string;
        };
      };
      output: Record<string, unknown>;
    };
    /** Deactivate up to 20 active TikTok Shop products and hide them from buyers. */
    "tiktok_shop.deactivate_products": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Up to 20 product IDs to deactivate.
         * @minItems 1
         * @maxItems 20
         */
        product_ids: Array<string>;
        /** Listing platforms for migrated Tokopedia sellers. */
        listing_platforms?: Array<"TOKOPEDIA" | "TIKTOK_SHOP">;
      };
      output: {
        /** Per-product deactivation errors when partial failures occur. */
        errors?: Array<{
          /** Upstream error code. */
          code?: number;
          /** Upstream error message. */
          message?: string;
          /** Structured error detail. */
          detail?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Deactivate an ongoing or upcoming TikTok Shop promotion activity. */
    "tiktok_shop.deactivate_promotion_activity": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        activity_id: string;
      };
      output: {
        /** Activity ID. */
        activity_id?: string;
        /** Activity title. */
        title?: string;
        /** Activity status. */
        status?: string;
        /** Deactivation timestamp in Unix seconds. */
        update_time?: number;
        [key: string]: unknown;
      };
    };
    /** Get detailed price, voucher, shipping fee and tax breakdowns for a TikTok Shop order and its line items. */
    "tiktok_shop.get_order_price_detail": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        order_id: string;
      };
      output: {
        /** ISO 4217 currency code. */
        currency?: string;
        /** Total original price. */
        total?: string;
        /** Subtotal promotional price including tax. */
        subtotal?: string;
        /** Line-item price breakdowns. */
        line_items?: Array<{
          /** Order line item ID. */
          id?: string;
          /** Line-item original price. */
          total?: string;
          /** Buyer payment amount for the line item. */
          payment?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get logistics tracking milestones for a TikTok Shop order. */
    "tiktok_shop.get_order_tracking": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        order_id: string;
      };
      output: {
        /** Logistics tracking milestones. */
        tracking?: Array<{
          /** Tracking status description. */
          description?: string;
          /** Milestone update timestamp in Unix milliseconds. */
          update_time_millis?: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get details of up to 50 TikTok Shop orders using API 202507, including payment, items and fulfillment information. */
    "tiktok_shop.get_orders": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Order IDs to retrieve.
         * @minItems 1
         * @maxItems 50
         */
        ids: Array<string>;
      };
      output: {
        /** Requested orders. */
        orders: Array<{
          /** Order ID. */
          id?: string;
          /** Order status. */
          status?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get details for a TikTok Shop package, including orders, delivery option, handover method and tracking number. */
    "tiktok_shop.get_package": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        package_id: string;
      };
      output: {
        /** Package ID. */
        package_id?: string;
        /** Orders included in this package. */
        orders?: Array<{
          /** Order ID. */
          id?: string;
          [key: string]: unknown;
        }>;
        /** Carrier tracking number. */
        tracking_number?: string;
        /** Shipping provider ID. */
        shipping_provider_id?: string;
        /** Shipping provider name. */
        shipping_provider_name?: string;
        /** Package fulfillment status. */
        package_status?: string;
        [key: string]: unknown;
      };
    };
    /** Get pickup and drop-off availability and selectable pickup time slots for a TikTok Shop package. */
    "tiktok_shop.get_package_handover_time_slots": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        package_id: string;
      };
      output: {
        /** Whether door-to-door pickup is available. */
        can_pickup?: boolean;
        /** Whether drop-off is available. */
        can_drop_off?: boolean;
        /** Whether van collection is available (UK only). */
        can_van_collection?: boolean;
        /** URL for locating drop-off points. */
        drop_off_point_url?: string;
        /** Available pickup time slots. */
        pickup_slots?: Array<{
          /** Slot start timestamp in Unix seconds. */
          start_time?: number;
          /** Slot end timestamp in Unix seconds. */
          end_time?: number;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Get the downloadable shipping label or packing slip URL for a shipped TikTok Shop package. */
    "tiktok_shop.get_package_shipping_document": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        package_id: string;
        /** Shipping document type to generate. */
        document_type: "SHIPPING_LABEL" | "PACKING_SLIP" | "SHIPPING_LABEL_AND_PACKING_SLIP" | "SHIPPING_LABEL_PICTURE" | "HAZMAT_LABEL" | "INVOICE_LABEL";
        /** PDF document size. Defaults to A6. */
        document_size?: "A6" | "A5";
        /** Shipping document format. Defaults to PDF. */
        document_format?: "PDF" | "ZPL";
        /** Shipping stage for cross-border 3PL/4PL labels. Defaults to DEFAULT. */
        shipping_period?: "DEFAULT" | "LAST_MILE";
      };
      output: {
        /** Temporary URL for downloading the shipping document. */
        doc_url?: string;
        /** Carrier tracking number. */
        tracking_number?: string;
        [key: string]: unknown;
      };
    };
    /** Get a TikTok Shop product, including SKU inventory, prices and audit details. Select either the draft or under-review version when needed. */
    "tiktok_shop.get_product": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        product_id: string;
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
        /** Retrieve the version under review instead of the live snapshot. Mutually exclusive with return_draft_version. */
        return_under_review_version?: boolean;
        /** Retrieve the draft version. Mutually exclusive with return_under_review_version; supported for DRAFT, ACTIVATE, SELLER_DEACTIVATED and PLATFORM_DEACTIVATED products. */
        return_draft_version?: boolean;
        /** Additional product information to include. */
        query_options?: Array<"GET_PRODUCT_DETAIL_URL">;
      };
      output: {
        /** TikTok Shop product, including upstream SKU, inventory, pricing and audit fields. */
        product: {
          /** Product ID. */
          id?: string;
          /** Product title. */
          title?: string;
          /** Product status. */
          status?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get full details and included products for a TikTok Shop promotion activity. */
    "tiktok_shop.get_promotion_activity": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        activity_id: string;
      };
      output: {
        /** Activity ID. */
        activity_id?: string;
        /** Activity title. */
        title?: string;
        /** Activity status. */
        status?: string;
        /** Activity type. */
        activity_type?: string;
        [key: string]: unknown;
      };
    };
    /** Get the applicable reject reason keys and localized labels for a TikTok Shop return or cancellation request. */
    "tiktok_shop.get_reject_reasons": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        return_or_cancel_id: string;
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
      };
      output: {
        /** Available reject reasons. */
        reasons?: Array<{
          /** Reject reason key to submit in reject_cancellation or reject_return. */
          name?: string;
          /** Localized reject reason text. */
          text?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the seller's authorized TikTok Shop stores and their shop ciphers for subsequent product and order calls. */
    "tiktok_shop.list_authorized_shops": {
      input: Record<string, never>;
      output: {
        /** Shops authorized for this app. */
        shops: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id?: string;
          /** Shop name. */
          name?: string;
          /**
           * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
           * @minLength 1
           */
          cipher?: string;
          /** Shop market code. */
          region?: string;
          /** Seller type. */
          seller_type?: string;
          /** Shop code. */
          code?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List seller financial withdrawal, settlement and payout transactions by type and creation time. */
    "tiktok_shop.list_financial_withdrawals": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Transaction types to retrieve.
         * @minItems 1
         */
        types: Array<"WITHDRAW" | "SETTLE" | "TRANSFER" | "REVERSE" | "PAYMENT" | "REFUND">;
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Exclusive creation time upper bound, in Unix seconds. */
        create_time_lt?: number;
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
      };
      output: {
        /** Financial transaction records. */
        withdrawals?: Array<{
          /** Transaction ID. */
          id?: string;
          /** Transaction type. */
          type?: string;
          /** Transaction amount. */
          amount?: string;
          /** ISO 4217 currency code. */
          currency?: string;
          /** Transaction status. */
          status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Get SKU-level revenue, fee, shipping, tax and settlement transactions for a TikTok Shop order using API 202501. */
    "tiktok_shop.list_order_transactions": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        order_id: string;
      };
      output: {
        /** Order ID. */
        order_id?: string;
        /** ISO 4217 currency code. */
        currency?: string;
        /** Order revenue amount. */
        revenue_amount?: string;
        /** Order settlement amount. */
        settlement_amount?: string;
        /** SKU-level revenue, fee, shipping and refund breakdown. */
        sku_transactions?: Array<{
          /** SKU ID. */
          sku_id?: string;
          /** SKU settlement amount. */
          settlement_amount?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List supported shipping providers and provider IDs for a warehouse delivery option. */
    "tiktok_shop.list_shipping_providers": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        delivery_option_id: string;
        /**
         * Two-letter warehouse country or region code.
         * @minLength 1
         */
        warehouse_region?: string;
        /**
         * Two-letter buyer destination country or region code.
         * @minLength 1
         */
        buyer_region?: string;
      };
      output: {
        /** Shipping providers supporting the delivery option. */
        shipping_providers?: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id?: string;
          /** Shipping provider name. */
          name?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List order, adjustment and reserve transactions inside a TikTok Shop settlement statement using API 202501. */
    "tiktok_shop.list_statement_transactions": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        statement_id: string;
        /**
         * Sort field. Defaults to order_create_time.
         * @default "order_create_time"
         */
        sort_field?: "order_create_time";
        /** Sort direction. Defaults to ASC. */
        sort_order?: "ASC" | "DESC";
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
      };
      output: {
        /** Statement ID. */
        id?: string;
        /** Statement status. */
        status?: string;
        /** ISO 4217 currency code. */
        currency?: string;
        /** Final payable amount. */
        payable_amount?: string;
        /** Total settlement amount. */
        total_settlement_amount?: string;
        /** Transactions included in this statement. */
        transactions?: Array<{
          /** Transaction ID. */
          id?: string;
          /** Transaction type. */
          type?: string;
          /** Order ID. */
          order_id?: string;
          /** Settlement amount. */
          settlement_amount?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** List daily settlement statements generated for a TikTok Shop store by time range and payment status. */
    "tiktok_shop.list_statements": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Sort field. Defaults to statement_time.
         * @default "statement_time"
         */
        sort_field?: "statement_time";
        /** Sort direction. Defaults to ASC. */
        sort_order?: "ASC" | "DESC";
        /** Filter statements by payment status. */
        payment_status?: "PAID" | "FAILED" | "PROCESSING";
        /** Inclusive statement generation time lower bound, in Unix seconds. */
        statement_time_ge?: number;
        /** Exclusive statement generation time upper bound, in Unix seconds. */
        statement_time_lt?: number;
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
      };
      output: {
        /** Settlement statements. */
        statements?: Array<{
          /** Statement ID. */
          id?: string;
          /** Statement generation timestamp in Unix seconds. */
          statement_time?: number;
          /** Settlement amount. */
          settlement_amount?: string;
          /** ISO 4217 currency code. */
          currency?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        [key: string]: unknown;
      };
    };
    /** List unsettled order and adjustment transactions with estimated settlement amounts using API 202507. */
    "tiktok_shop.list_unsettled_transactions": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Sort field. Defaults to order_create_time.
         * @default "order_create_time"
         */
        sort_field?: "order_create_time";
        /** Sort direction. Defaults to ASC. */
        sort_order?: "ASC" | "DESC";
        /** Inclusive search time lower bound, in Unix seconds. */
        search_time_ge?: number;
        /** Exclusive search time upper bound, in Unix seconds. */
        search_time_lt?: number;
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
      };
      output: {
        /** Unsettled order and adjustment transactions. */
        transactions?: Array<{
          /** Transaction ID. */
          id?: string;
          /** Transaction type. */
          type?: string;
          /** Order ID. */
          order_id?: string;
          /** Estimated settlement amount. */
          est_settlement_amount?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** List delivery options available for a seller warehouse or assignable directly to a product. */
    "tiktok_shop.list_warehouse_delivery_options": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        warehouse_id: string;
        /** Delivery option scope. Defaults to WAREHOUSE. */
        scope?: "WAREHOUSE" | "PRODUCT";
      };
      output: {
        /** Available delivery options. */
        delivery_options?: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id?: string;
          /** Delivery option name. */
          name?: string;
          /** Delivery option type. */
          type?: string;
          /** Supported listing platforms. */
          platform?: Array<string>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List seller warehouses for an authorized shop, including warehouse IDs, types and status. */
    "tiktok_shop.list_warehouses": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
      };
      output: {
        /** Seller warehouses. */
        warehouses?: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id?: string;
          /** Warehouse entity ID. */
          entity_id?: string;
          /** Warehouse name. */
          name?: string;
          /** Warehouse type. */
          type?: string;
          /** Warehouse effective status. */
          effect_status?: string;
          /** Whether this is the default warehouse. */
          is_default?: boolean;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Partially edit a TikTok Shop product using API 202509, updating only provided top-level fields such as title, description, images, attributes, package details or SKUs. */
    "tiktok_shop.partial_edit_product": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        product_id: string;
        /**
         * Product title.
         * @minLength 1
         */
        title?: string;
        /** Product description in HTML format. */
        description?: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        brand_id?: string;
        /** Category tree version; pass v2 for US, EU and SEA markets including SG. */
        category_version?: "v1" | "v2";
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
        /** Save edits as a draft or submit directly for listing review. Defaults to LISTING. */
        save_mode?: "AS_DRAFT" | "LISTING";
        /** Main product gallery images uploaded to TikTok Shop. */
        main_images?: Array<{
          /**
           * TikTok Shop image URI.
           * @minLength 1
           */
          uri: string;
        }>;
        /** Packaged product weight. */
        package_weight?: {
          /**
           * Positive package weight value.
           * @minLength 1
           */
          value: string;
          /**
           * Weight unit such as KILOGRAM, GRAM or POUND.
           * @minLength 1
           */
          unit: string;
        };
        /** Packaged product dimensions. */
        package_dimensions?: {
          /**
           * Package length.
           * @minLength 1
           */
          length: string;
          /**
           * Package width.
           * @minLength 1
           */
          width: string;
          /**
           * Package height.
           * @minLength 1
           */
          height: string;
          /**
           * Dimension unit such as CENTIMETER or INCH.
           * @minLength 1
           */
          unit: string;
        };
        /** Product attributes for the assigned category. */
        product_attributes?: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id: string;
          /** Attribute values. */
          values: Array<{
            /**
             * Built-in or existing value ID.
             * @minLength 1
             */
            id?: string;
            /**
             * Custom attribute value name.
             * @minLength 1
             */
            name?: string;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        }>;
        /** SKUs to update or add. */
        skus?: Array<Record<string, unknown>>;
        /** Up to 5 key selling-point bullets. */
        key_product_features?: Array<string>;
        /** Up to 15 search keywords for product discovery. */
        search_terms?: Array<string>;
        /** Whether Cash on Delivery is enabled in eligible markets. */
        is_cod_allowed?: boolean;
        /**
         * External platform product identifier.
         * @minLength 1
         */
        external_product_id?: string;
        /** Listing platforms for migrated Tokopedia sellers. */
        listing_platforms?: Array<"TOKOPEDIA" | "TIKTOK_SHOP">;
        /** Size chart image URI or template ID configuration. */
        size_chart?: Record<string, unknown>;
        /** Product introduction video. */
        video?: {
          /**
           * Uploaded product video file ID.
           * @minLength 1
           */
          id: string;
        };
        /** Category compliance certifications. */
        certifications?: Array<Record<string, unknown>>;
        /** Whether to auto-translate product content in multi-language markets. */
        auto_translate_enabled?: boolean;
        [key: string]: unknown;
      };
      output: {
        /** Edited product ID. */
        product_id?: string;
        /** Product audit status. */
        audit?: {
          /** Product audit status. */
          status?: string;
          [key: string]: unknown;
        };
        /** Updated SKU summaries. */
        skus?: Array<{
          /** SKU ID. */
          id?: string;
          /** Seller SKU code. */
          seller_sku?: string;
          [key: string]: unknown;
        }>;
        /** Upstream edit warnings. */
        warnings?: Array<{
          /** Warning message. */
          message?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Reject a pending buyer-initiated order cancellation request using a valid reject reason key. */
    "tiktok_shop.reject_cancellation": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        cancel_id: string;
        /**
         * Unique idempotency key (up to 255 characters) for safe retries.
         * @minLength 1
         * @maxLength 255
         */
        idempotency_key?: string;
        /**
         * Reject reason key from get_reject_reasons or decision eligibility.
         * @minLength 1
         */
        reject_reason: string;
        /** Seller explanation for rejecting the cancellation. */
        comment?: string;
        /** Supporting images provided by the seller. */
        images?: Array<{
          /**
           * TikTok Shop image URI.
           * @minLength 1
           */
          image_id: string;
          /**
           * Image MIME type.
           * @minLength 1
           */
          mime_type?: string;
          /** Image height in pixels. */
          height?: number;
          /** Image width in pixels. */
          width?: number;
        }>;
      };
      output: Record<string, unknown>;
    };
    /** Reject a buyer return, refund or replacement request using API 202606, or offer a partial refund after receiving the package. */
    "tiktok_shop.reject_return": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        return_id: string;
        /**
         * Unique idempotency key (up to 255 characters) for safe retries.
         * @minLength 1
         * @maxLength 255
         */
        idempotency_key?: string;
        /** Seller rejection decision matching the return type and status. */
        decision: "REJECT_REFUND" | "REJECT_RETURN" | "REJECT_RECEIVED_PACKAGE" | "REJECT_REPLACEMENT" | "OFFER_PARTIAL_REFUND_AFTER_RECEIVING_PKG";
        /**
         * Reject reason key from get_reject_reasons or Get Review Decisions.
         * @minLength 1
         */
        reject_reason: string;
        /** Seller explanation for the rejection decision. */
        comment?: string;
        /** Supporting images provided by the seller. */
        images?: Array<{
          /**
           * TikTok Shop image URI.
           * @minLength 1
           */
          image_id: string;
          /**
           * Image MIME type.
           * @minLength 1
           */
          mime_type?: string;
          /** Image height in pixels. */
          height?: number;
          /** Image width in pixels. */
          width?: number;
        }>;
        /** Partial refund details required when decision is OFFER_PARTIAL_REFUND_AFTER_RECEIVING_PKG. */
        partial_refund_amount?: {
          /**
           * Partial refund amount greater than 0.
           * @minLength 1
           */
          partial_refund_total: string;
          /**
           * Currency matching the return order currency.
           * @minLength 1
           */
          currency: string;
        };
      };
      output: Record<string, unknown>;
    };
    /** Search TikTok Shop order cancellations using API 202602 by status, order, buyer or time window. */
    "tiktok_shop.search_cancellations": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Number of cancellations per page. Defaults to 10.
         * @minimum 1
         * @maximum 50
         * @default 10
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
        /** Sort field. Defaults to create_time. */
        sort_field?: "create_time" | "update_time";
        /** Sort direction. Defaults to ASC. */
        sort_order?: "ASC" | "DESC";
        /** Filter by cancellation IDs. */
        cancel_ids?: Array<string>;
        /** Filter by TikTok Shop order IDs. */
        order_ids?: Array<string>;
        /** Filter by buyer user IDs. */
        buyer_user_ids?: Array<string>;
        /** Filter by cancellation types. */
        cancel_types?: Array<"CANCEL" | "BUYER_CANCEL">;
        /** Filter by cancellation statuses. */
        cancel_status?: Array<"CANCELLATION_REQUEST_PENDING" | "CANCELLATION_REQUEST_SUCCESS" | "CANCELLATION_REQUEST_CANCEL" | "CANCELLATION_REQUEST_COMPLETE">;
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Exclusive creation time upper bound, in Unix seconds. */
        create_time_lt?: number;
        /** Inclusive update time lower bound, in Unix seconds. */
        update_time_ge?: number;
        /** Exclusive update time upper bound, in Unix seconds. */
        update_time_lt?: number;
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
      };
      output: {
        /** Matching order cancellations. */
        cancellations?: Array<{
          /** Cancellation request ID. */
          cancel_id?: string;
          /** Order ID. */
          order_id?: string;
          /** Cancellation status. */
          cancel_status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Search TikTok Shop orders by creation or update time, status, buyer and warehouse, with cursor pagination. */
    "tiktok_shop.search_orders": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
        /** Sort direction. Defaults to DESC. */
        sort_order?: "ASC" | "DESC";
        /** Sort field. Defaults to create_time. */
        sort_field?: "create_time" | "update_time";
        /** Filter by order status. */
        order_status?: "UNPAID" | "ON_HOLD" | "AWAITING_SHIPMENT" | "PARTIALLY_SHIPPING" | "AWAITING_COLLECTION" | "IN_TRANSIT" | "DELIVERED" | "COMPLETED" | "CANCELLED";
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Exclusive creation time upper bound, in Unix seconds. */
        create_time_lt?: number;
        /** Inclusive update time lower bound, in Unix seconds. Ongoing refreshes may return newer updates. */
        update_time_ge?: number;
        /** Exclusive update time upper bound, in Unix seconds. Ongoing refreshes may return newer updates. */
        update_time_lt?: number;
        /** Delivery method; in-store pickup is available only in SEA markets. */
        shipping_type?: "TIKTOK" | "SELLER" | "TIKTOK_DIGITAL" | "IN-STORE PICKUP";
        /**
         * Filter by buyer user ID.
         * @minLength 1
         */
        buyer_user_id?: string;
        /** Filter by whether the buyer requested cancellation. */
        is_buyer_request_cancel?: boolean;
        /**
         * Pickup or sales warehouse IDs; requires multi-warehouse support.
         * @maxItems 100
         */
        warehouse_ids?: Array<string>;
      };
      output: {
        /** Matching orders. */
        orders: Array<{
          /** Order ID. */
          id?: string;
          /** Order status. */
          status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Search TikTok Shop fulfillment packages by status and creation or update time, with cursor pagination. */
    "tiktok_shop.search_packages": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Number of packages per page. Defaults to 20.
         * @minimum 1
         * @maximum 50
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
        /** Sort field. Defaults to create_time. */
        sort_field?: "create_time" | "update_time" | "order_pay_time";
        /** Sort direction. Defaults to DESC. */
        sort_order?: "ASC" | "DESC";
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Exclusive creation time upper bound, in Unix seconds. */
        create_time_lt?: number;
        /** Inclusive update time lower bound, in Unix seconds. */
        update_time_ge?: number;
        /** Exclusive update time upper bound, in Unix seconds. */
        update_time_lt?: number;
        /** Filter by package status. */
        package_status?: "TO_FULFILL" | "PROCESSING" | "FULFILLING" | "COMPLETED" | "CANCELLED";
      };
      output: {
        /** Matching packages. */
        packages?: Array<{
          /** Package ID. */
          id?: string;
          /** Package status. */
          status?: string;
          /** Carrier tracking number. */
          tracking_number?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Search TikTok Shop products using API 202502, with status, SKU, time, audit and listing filters. Use get_product for complete details. */
    "tiktok_shop.search_products": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
        /** Product base-version status; does not select post-live drafts. Defaults to ALL. */
        status?: "ALL" | "DRAFT" | "PENDING" | "FAILED" | "ACTIVATE" | "SELLER_DEACTIVATED" | "PLATFORM_DEACTIVATED" | "FREEZE" | "DELETED";
        /** Filter by seller SKU codes. */
        seller_skus?: Array<string>;
        /**
         * Filter by up to 10 SKU IDs.
         * @maxItems 10
         */
        sku_ids?: Array<string>;
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Inclusive creation time upper bound, in Unix seconds. */
        create_time_le?: number;
        /** Inclusive update time lower bound, in Unix seconds. */
        update_time_ge?: number;
        /** Inclusive update time upper bound, in Unix seconds. */
        update_time_le?: number;
        /** Category tree version: v2 for US, v1 for other markets. Omit to include both. */
        category_version?: "v1" | "v2";
        /** Listing quality tiers; available for the US market. */
        listing_quality_tiers?: Array<"POOR" | "FAIR" | "GOOD" | "EXCELLENT">;
        /** Listing platforms for migrated Tokopedia sellers. Requires a status other than ALL; both values select products listed on both platforms. */
        listing_platforms?: Array<"TOKOPEDIA" | "TIKTOK_SHOP">;
        /** TikTok Shop audit statuses of base versions or post-live edits. */
        audit_status?: Array<"AUDITING" | "FAILED" | "APPROVED">;
        /** Subscribe and Save eligibility or configuration filter. */
        sns_filter?: "CONFIGURED" | "ELIGIBLE";
        /** Return only draft versions. Supported with ALL, DRAFT, ACTIVATE, SELLER_DEACTIVATED or PLATFORM_DEACTIVATED status. */
        return_draft_version?: boolean;
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
        /** Include LIVE_QUICK products alongside normal products. Defaults to false. */
        include_live_quick_products?: boolean;
      };
      output: {
        /** Matching products. */
        products: Array<{
          /** Product ID. */
          id?: string;
          /** Product title. */
          title?: string;
          /** Product status. */
          status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Search TikTok Shop promotion activities such as discounts, flash sales, shipping discounts and bundle deals. */
    "tiktok_shop.search_promotion_activities": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /** Filter activities by status. */
        status?: "NOT_START" | "ONGOING" | "EXPIRED" | "DEACTIVATED";
        /**
         * Exact activity title filter.
         * @minLength 1
         */
        activity_title?: string;
        /** Filter by promotion activity type. */
        activity_type?: "FIXED_PRICE" | "DIRECT_DISCOUNT" | "FLASHSALE" | "SHIPPING_DISCOUNT" | "BUY_MORE_SAVE_MORE" | "GIFT_WITH_PURCHASE" | "BUY_X_GET_Y";
        /**
         * Number of results per page. Defaults to 20.
         * @minimum 1
         * @maximum 100
         * @default 20
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
      };
      output: {
        /** Matching promotion activities. */
        activities?: Array<{
          /** Activity ID. */
          id?: string;
          /** Activity title. */
          title?: string;
          /** Activity type. */
          activity_type?: string;
          /** Activity status. */
          status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Search TikTok Shop return, refund and replacement requests using API 202602. */
    "tiktok_shop.search_returns": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * Number of returns per page. Defaults to 10.
         * @minimum 10
         * @maximum 50
         * @default 10
         */
        page_size?: number;
        /** Opaque next_page_token from the previous response. Omit for the first page. */
        page_token?: string;
        /** Sort field. Defaults to create_time. */
        sort_field?: "create_time" | "update_time";
        /** Sort direction. Defaults to ASC. */
        sort_order?: "ASC" | "DESC";
        /** Filter by return IDs. */
        return_ids?: Array<string>;
        /** Filter by TikTok Shop order IDs. */
        order_ids?: Array<string>;
        /** Filter by buyer user IDs. */
        buyer_user_ids?: Array<string>;
        /** Filter by return types. */
        return_types?: Array<"REFUND" | "RETURN_AND_REFUND" | "REPLACEMENT" | "EXCHANGE">;
        /** Filter by return statuses. */
        return_status?: Array<"RETURN_OR_REFUND_REQUEST_PENDING" | "REFUND_OR_RETURN_REQUEST_REJECT" | "AWAITING_BUYER_SHIP" | "BUYER_SHIPPED_ITEM" | "REJECT_RECEIVE_PACKAGE" | "RETURN_OR_REFUND_REQUEST_SUCCESS" | "RETURN_OR_REFUND_REQUEST_CANCEL" | "RETURN_OR_REFUND_REQUEST_COMPLETE" | "REPLACEMENT_REQUEST_PENDING" | "REPLACEMENT_REQUEST_REJECT" | "REPLACEMENT_REQUEST_REFUND_SUCCESS" | "REPLACEMENT_REQUEST_CANCEL" | "REPLACEMENT_REQUEST_COMPLETE" | "AWAITING_BUYER_RESPONSE" | "EXCHANGE_REQUEST_PENDING" | "EXCHANGE_REQUEST_REFUND_SUCCESS" | "EXCHANGE_REQUEST_CANCEL" | "EXCHANGE_REQUEST_COMPLETE">;
        /** Filter by seller-proposed return types. */
        seller_proposed_return_type?: Array<"PARTIAL_REFUND">;
        /** Filter by platform arbitration statuses. */
        arbitration_status?: Array<"IN_PROGRESS" | "SUPPORT_BUYER" | "SUPPORT_SELLER" | "CLOSED">;
        /** Inclusive creation time lower bound, in Unix seconds. */
        create_time_ge?: number;
        /** Exclusive creation time upper bound, in Unix seconds. */
        create_time_lt?: number;
        /** Inclusive update time lower bound, in Unix seconds. */
        update_time_ge?: number;
        /** Exclusive update time upper bound, in Unix seconds. */
        update_time_lt?: number;
        /** BCP-47 locale for category information. Defaults to the shop locale. */
        locale?: string;
      };
      output: {
        /** Matching return and refund requests. */
        return_orders?: Array<{
          /** Return request ID. */
          return_id?: string;
          /** Order ID. */
          order_id?: string;
          /** Return type. */
          return_type?: string;
          /** Return status. */
          return_status?: string;
          [key: string]: unknown;
        }>;
        /** Cursor for the next page; absent or empty when no further page is available. */
        next_page_token?: string;
        /** Total number of matching records reported by TikTok Shop. */
        total_count?: number;
        [key: string]: unknown;
      };
    };
    /** Arrange shipment for a TikTok Shop package using TikTok Shipping, Seller Shipping or In-store Pickup. */
    "tiktok_shop.ship_package": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        package_id: string;
        /** Handover method for TikTok Shipping. */
        handover_method?: "PICKUP" | "DROP_OFF";
        /** Door-to-door pickup time slot. */
        pickup_slot?: {
          /** Pickup slot start timestamp in Unix seconds. */
          start_time?: number;
          /** Pickup slot end timestamp in Unix seconds. */
          end_time?: number;
        };
        /** Tracking details required for merchant self-shipping (SEND_BY_SELLER). */
        self_shipment?: {
          /**
           * Carrier tracking number.
           * @minLength 1
           */
          tracking_number: string;
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          shipping_provider_id: string;
        };
      };
      output: Record<string, unknown>;
    };
    /** Update SKU warehouse inventory quantities for a TikTok Shop product, supporting INCREMENTAL and FULL warehouse modes. */
    "tiktok_shop.update_product_inventory": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        product_id: string;
        /**
         * SKU inventory updates belonging to this product.
         * @minItems 1
         */
        skus: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id: string;
          /** Warehouse inventory entries for this SKU. */
          inventory?: Array<{
            /**
             * TikTok Shop resource ID.
             * @minLength 1
             */
            warehouse_id?: string;
            /**
             * In-stock SKU quantity available for immediate shipping.
             * @minimum 0
             */
            quantity: number;
            /**
             * Backorder quantity converted to in-stock inventory when sold out.
             * @minimum 0
             */
            backorder_quantity?: number;
            /**
             * Estimated working days needed to ship a backorder.
             * @minimum 1
             */
            handling_time?: number;
          }>;
          /** Warehouse IDs to unlink from this SKU in INCREMENTAL mode. */
          unlink_warehouse_ids?: Array<string>;
        }>;
        /** Warehouse stock update mode: INCREMENTAL updates specified warehouses only; FULL replaces the warehouse list. */
        sku_warehouse_stock_update_mode?: "INCREMENTAL" | "FULL";
      };
      output: {
        /** Per-SKU or per-warehouse errors when partial updates fail. */
        errors?: Array<{
          /** Upstream error code. */
          code?: number;
          /** Upstream error message. */
          message?: string;
          /** Structured error detail. */
          detail?: Record<string, unknown>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Update SKU prices for an active TikTok Shop product that is not locked in ongoing promotions. */
    "tiktok_shop.update_product_price": {
      input: {
        /**
         * Shop cipher returned by list_authorized_shops. Select the intended shop explicitly.
         * @minLength 1
         */
        shop_cipher: string;
        /**
         * TikTok Shop resource ID.
         * @minLength 1
         */
        product_id: string;
        /**
         * SKU price updates belonging to the same active product.
         * @minItems 1
         */
        skus: Array<{
          /**
           * TikTok Shop resource ID.
           * @minLength 1
           */
          id: string;
          /** SKU pricing information. */
          price: {
            /**
             * ISO 4217 currency code for the shop market, such as SGD or USD.
             * @minLength 1
             */
            currency: string;
            /**
             * Local display price for local sellers, or local pre-tax price for global sellers.
             * @minLength 1
             */
            amount?: string;
            /**
             * Local display price shown on the product page for global sellers.
             * @minLength 1
             */
            sale_price?: string;
          };
          /** Manufacturer suggested retail price (MSRP) for US listings. */
          list_price?: {
            /**
             * List price amount.
             * @minLength 1
             */
            amount: string;
            /**
             * ISO 4217 currency code.
             * @minLength 1
             */
            currency: string;
          };
          /** External ecommerce platform reference list prices. */
          external_list_prices?: Array<{
            /**
             * External price source identifier, such as SHOPIFY_COMPARE_AT_PRICE.
             * @minLength 1
             */
            source: string;
            /**
             * External list price amount.
             * @minLength 1
             */
            amount: string;
            /**
             * ISO 4217 currency code.
             * @minLength 1
             */
            currency: string;
          }>;
        }>;
      };
      output: Record<string, unknown>;
    };
  }
}
