import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Adjust stock for one variant or all variants when body.id is omitted. */
    "nuvemshop.adjust_variant_stock": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /** Stock adjustment. Omit id only to target every variant. */
        body: {
          action?: "replace";
          /** @minimum 0 */
          value?: unknown;
          [key: string]: unknown;
        } | {
          action?: "variation";
          value?: number;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Apply a coupon to an abandoned cart. */
    "nuvemshop.apply_checkout_coupon": {
      input: {
        /**
         * Cart ID.
         * @minimum 1
         */
        cart_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /**
           * Coupon ID.
           * @minimum 1
           */
          coupon_id: number;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Cancel an order, notifying the customer and restocking by default. */
    "nuvemshop.cancel_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body?: {
          /** Cancellation reason. */
          reason?: "customer" | "inventory" | "fraud" | "other";
          /** Notify customer on cancellation, defaults to true. */
          email?: boolean;
          /** Restore stock on cancellation, defaults to true. */
          restock?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Close an order. */
    "nuvemshop.close_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Convert a draft into an order, optionally checking stock and emailing the customer. */
    "nuvemshop.confirm_draft_order": {
      input: {
        /**
         * Draft order ID.
         * @minimum 1
         */
        draft_order_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body?: {
          /** Check available stock before confirming. */
          validate_stock?: boolean;
          /** Email the order confirmation to the customer. */
          send_confirmation_email?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new category. */
    "nuvemshop.create_category": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name: string | Record<string, unknown>;
          /** Description or translated descriptions. */
          description?: string | Record<string, unknown>;
          /** Parent category ID or null for root. */
          parent?: number | null;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new coupon. */
    "nuvemshop.create_coupon": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          type?: "shipping";
          [key: string]: unknown;
        } | Record<string, unknown>;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new customer. */
    "nuvemshop.create_customer": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name?: string | Record<string, unknown>;
          /** Customer email. */
          email?: string;
          /** Customer phone. */
          phone?: string;
          /** Customer address records. */
          addresses?: Array<Record<string, unknown>>;
          /** Customer account password. */
          password?: string;
          /** Send a registration notification. */
          send_email_invite?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new draft order. */
    "nuvemshop.create_draft_order": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Contact first name. */
          contact_name: string;
          /** Contact surname. */
          contact_lastname: string;
          /** Contact email. */
          contact_email: string;
          /** Order items with variant_id and quantity or custom product details. */
          products: Array<Record<string, unknown>>;
          /** Payment status. */
          payment_status: string;
          /** Email the order confirmation to the customer. */
          send_confirmation_email?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new location. */
    "nuvemshop.create_location": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name: string | Record<string, unknown>;
          /** Location address including street, city and postal code. */
          address: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create an order with line items, customer, billing and delivery details. */
    "nuvemshop.create_order": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Order items with variant_id and quantity or custom product details. */
          products: Array<Record<string, unknown>>;
          /** Order customer details. */
          customer: Record<string, unknown>;
          /** Payment gateway. */
          gateway?: string;
          /** Resource status. */
          status?: string;
          /** Payment status. */
          payment_status?: string;
          /** Billing address. */
          billing_address: Record<string, unknown>;
          /** Delivery address. */
          shipping_address: Record<string, unknown>;
          /** Pickup or delivery type. */
          shipping_pickup_type?: string;
          /** Shipping method. */
          shipping?: string | number;
          /** Shipping option label. */
          shipping_option?: string;
          /** Shipping cost paid by the customer. */
          shipping_cost_customer?: string | number;
          /** Email the order confirmation to the customer. */
          send_confirmation_email?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new product. */
    "nuvemshop.create_product": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name: string | Record<string, unknown>;
          /** Description or translated descriptions. */
          description?: string | Record<string, unknown>;
          /** Product variants with price, stock, SKU and attribute values. */
          variants?: Array<Record<string, unknown>>;
          /** Product images with src URL or store_media_uuid. */
          images?: Array<Record<string, unknown>>;
          /** Product visibility. */
          visibility?: "visible" | "unlisted" | "hidden";
          /** Publish the product. */
          published?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Add a product image by URL or existing store media UUID. */
    "nuvemshop.create_product_image": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: Record<string, unknown>;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new product variant. */
    "nuvemshop.create_product_variant": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Regular price. */
          price?: string | number;
          /** Promotional price, or null to clear. */
          promotional_price?: string | number | null;
          /** Quantity in stock. Use an empty string for unlimited stock. */
          stock?: number | "";
          /** Stock keeping unit. */
          sku?: string;
          /** Localized attribute values in product attribute order. */
          values?: Array<Record<string, unknown>>;
          /** Stock per location using location_id and stock. */
          inventory_levels?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new tracking event. */
    "nuvemshop.create_tracking_event": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
        /** Tracking event for a dispatched fulfillment order. */
        body: {
          /** Resource status. */
          status: string;
          /**
           * Tracking event description.
           * @minLength 1
           */
          description: string;
          /** Single-line address or null. */
          address?: string | null;
          /** Latitude and longitude or null. */
          geolocation?: Record<string, unknown> | null;
          /** ISO 8601 event time or null for now. */
          happened_at?: string | null;
          /** Estimated ISO 8601 delivery time or null. */
          estimated_delivery_at?: string | null;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Create a new webhook. */
    "nuvemshop.create_webhook": {
      input: {
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** HTTPS callback URL. */
          url: string;
          /** Subscription event such as order/created. */
          event: string;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a category by ID. */
    "nuvemshop.delete_category": {
      input: {
        /**
         * Category ID.
         * @minimum 1
         */
        category_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a coupon by ID. */
    "nuvemshop.delete_coupon": {
      input: {
        /**
         * Coupon ID.
         * @minimum 1
         */
        coupon_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a customer by ID. */
    "nuvemshop.delete_customer": {
      input: {
        /**
         * Customer ID.
         * @minimum 1
         */
        customer_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a draft order by ID. */
    "nuvemshop.delete_draft_order": {
      input: {
        /**
         * Draft order ID.
         * @minimum 1
         */
        draft_order_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a fulfillment order by ID. */
    "nuvemshop.delete_fulfillment_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a location by ID. */
    "nuvemshop.delete_location": {
      input: {
        /** Location ID. */
        location_id: string;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a product by ID. */
    "nuvemshop.delete_product": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a product image by ID. */
    "nuvemshop.delete_product_image": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Image ID.
         * @minimum 1
         */
        image_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a product variant by ID. */
    "nuvemshop.delete_product_variant": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Variant ID.
         * @minimum 1
         */
        variant_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a tracking event by ID. */
    "nuvemshop.delete_tracking_event": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
        /** Tracking event ID. */
        tracking_event_id: string;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Delete a webhook by ID. */
    "nuvemshop.delete_webhook": {
      input: {
        /**
         * Webhook ID.
         * @minimum 1
         */
        webhook_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Get a single abandoned checkout by ID. */
    "nuvemshop.get_abandoned_checkout": {
      input: {
        /**
         * Checkout ID.
         * @minimum 1
         */
        checkout_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single category by ID. */
    "nuvemshop.get_category": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Category ID.
         * @minimum 1
         */
        category_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single coupon by ID. */
    "nuvemshop.get_coupon": {
      input: {
        /**
         * Coupon ID.
         * @minimum 1
         */
        coupon_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single customer by ID. */
    "nuvemshop.get_customer": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /** Additional related resources to include. */
        aggregates?: string;
        /**
         * Customer ID.
         * @minimum 1
         */
        customer_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single draft order by ID. */
    "nuvemshop.get_draft_order": {
      input: {
        /**
         * Draft order ID.
         * @minimum 1
         */
        draft_order_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single fulfillment order by ID. */
    "nuvemshop.get_fulfillment_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single location by ID. */
    "nuvemshop.get_location": {
      input: {
        /** Location ID. */
        location_id: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single order by ID. */
    "nuvemshop.get_order": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /** Additional related resources to include. */
        aggregates?: string;
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get one order transaction. */
    "nuvemshop.get_order_transaction": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Transaction ID. */
        transaction_id: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single product by ID. */
    "nuvemshop.get_product": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Find the first product with a variant matching the SKU. */
    "nuvemshop.get_product_by_sku": {
      input: {
        /**
         * SKU to match.
         * @minLength 1
         */
        sku: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single product image by ID. */
    "nuvemshop.get_product_image": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Image ID.
         * @minimum 1
         */
        image_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single product variant by ID. */
    "nuvemshop.get_product_variant": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Variant ID.
         * @minimum 1
         */
        variant_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get the connected store settings. */
    "nuvemshop.get_store": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single tracking event by ID. */
    "nuvemshop.get_tracking_event": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
        /** Tracking event ID. */
        tracking_event_id: string;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** Get a single webhook by ID. */
    "nuvemshop.get_webhook": {
      input: {
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Webhook ID.
         * @minimum 1
         */
        webhook_id: number;
      };
      output: {
        /** Requested record. */
        data: Record<string, unknown>;
      };
    };
    /** List abandoned checkouts. */
    "nuvemshop.list_abandoned_checkouts": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Checkout contact email. */
        contact_email?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List categories. */
    "nuvemshop.list_categories": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Language for text search. */
        language?: string;
        /** URL handle. */
        handle?: string;
        /** Parent category ID. */
        parent_id?: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List coupons. */
    "nuvemshop.list_coupons": {
      input: {
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Search term. */
        q?: string;
        /** Earliest coupon start date. */
        min_start_date?: string;
        /** Earliest coupon end date. */
        min_end_date?: string;
        /** Latest coupon start date. */
        max_start_date?: string;
        /** Latest coupon end date. */
        max_end_date?: string;
        /** Filter by validity. */
        valid?: boolean;
        /** Status filter. */
        status?: string;
        /** Coupon restriction type. */
        limitation_type?: string;
        /** Coupon duration type. */
        term_type?: string;
        /** Discount type. */
        discount_type?: string;
        /** Apply discount to shipping. */
        includes_shipping?: boolean;
        /** Sort order such as created-at-descending. */
        sort_by?: string;
        /** Additional related resources to include. */
        aggregates?: string;
        /** Time zone for date filters. */
        tz?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List customers. */
    "nuvemshop.list_customers": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Search term. */
        q?: string;
        /** Customer email. */
        email?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List draft orders. */
    "nuvemshop.list_draft_orders": {
      input: Record<string, never>;
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List fulfillment orders. */
    "nuvemshop.list_fulfillment_orders": {
      input: {
        /** Additional related resources to include. */
        aggregates?: string;
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List inventory levels at a location. */
    "nuvemshop.list_inventory_levels": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /**
         * Product variant ID.
         * @minimum 1
         */
        variant_id?: number;
        /** Location ID. */
        location_id: string;
      };
      output: {
        /** Inventory page. */
        data: {
          /** Matching inventory levels. */
          total?: number;
          /**
           * Page number starting at 1.
           * @minimum 1
           */
          page?: number;
          /**
           * Records per page.
           * @minimum 1
           * @maximum 200
           */
          per_page?: number;
          /** Inventory levels at this location. */
          results?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List locations. */
    "nuvemshop.list_locations": {
      input: Record<string, never>;
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List edits to an order. */
    "nuvemshop.list_order_edits": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List transactions created by this app. For all transactions use get_order with aggregates=transactions. */
    "nuvemshop.list_order_transactions": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List changes to an order total. */
    "nuvemshop.list_order_value_changes": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List orders. */
    "nuvemshop.list_orders": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Status filter. */
        status?: string;
        /** Sales channel filter. */
        channels?: string;
        /** Payment status filter. */
        payment_status?: string;
        /** Shipping status filter. */
        shipping_status?: string;
        /** Minimum order total. */
        total_min?: number;
        /** Maximum order total. */
        total_max?: number;
        /** Comma-separated customer IDs. */
        customer_ids?: string;
        /** Search term. */
        q?: string;
        /**
         * Application ID.
         * @minimum 1
         */
        app_id?: number;
        /** Payment methods. */
        payment_methods?: string;
        /** Payment provider. */
        payment_provider?: string;
        /** Shipping method. */
        shipping_method?: string;
        /** Next order action. */
        next_action?: string;
        /** Additional related resources to include. */
        aggregates?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List product images. */
    "nuvemshop.list_product_images": {
      input: {
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Image source URL. */
        src?: string;
        /** Image position. */
        position?: number;
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List product variants. */
    "nuvemshop.list_product_variants": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List products. */
    "nuvemshop.list_products": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Comma-separated product IDs, up to 30. */
        ids?: string;
        /** Language for text search. */
        language?: string;
        /** Search term. */
        q?: string;
        /** URL handle. */
        handle?: string;
        /**
         * Category ID.
         * @minimum 1
         */
        category_id?: number;
        /** Filter by publication status. */
        published?: boolean;
        /** Comma-separated visible, unlisted or hidden states. */
        visibility?: string;
        /** Filter by free shipping. */
        free_shipping?: boolean;
        /** Maximum stock. */
        max_stock?: number;
        /** Minimum stock. */
        min_stock?: number;
        /** Filter by promotional price availability. */
        has_promotional_price?: boolean;
        /** Filter by recorded weight. */
        has_weight?: boolean;
        /** Filter by complete dimensions. */
        has_all_dimensions?: boolean;
        /** Filter by complete weight and dimensions. */
        has_weight_and_all_dimensions?: boolean;
        /** Sort order such as created-at-descending. */
        sort_by?: string;
        /** Inventory location ID. */
        location_id?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** List tracking events. */
    "nuvemshop.list_tracking_events": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
      };
    };
    /** List webhooks. */
    "nuvemshop.list_webhooks": {
      input: {
        /**
         * Return records after this ID.
         * @minimum 1
         */
        since_id?: number;
        /** Created after this ISO 8601 timestamp. */
        created_at_min?: string;
        /** Created before this ISO 8601 timestamp. */
        created_at_max?: string;
        /** Updated after this ISO 8601 timestamp. */
        updated_at_min?: string;
        /** Updated before this ISO 8601 timestamp. */
        updated_at_max?: string;
        /**
         * Page number starting at 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Records per page.
         * @minimum 1
         * @maximum 200
         */
        per_page?: number;
        /** Comma-separated response fields. */
        fields?: string;
        /** Webhook event such as order/created. */
        event?: string;
        /** Webhook destination URL. */
        url?: string;
      };
      output: {
        /** Matching records. */
        data: Array<Record<string, unknown>>;
        /** Total matching records when provided. */
        totalCount?: number;
        /** Next page number when available. */
        nextPage?: number;
      };
    };
    /** Reopen a closed order. */
    "nuvemshop.open_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Make a location the default and reorder priorities. */
    "nuvemshop.set_default_location": {
      input: {
        /** Location ID. */
        location_id: string;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing category. */
    "nuvemshop.update_category": {
      input: {
        /**
         * Category ID.
         * @minimum 1
         */
        category_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name?: string | Record<string, unknown>;
          /** Description or translated descriptions. */
          description?: string | Record<string, unknown>;
          /** Parent category ID or null for root. */
          parent?: number | null;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing coupon. */
    "nuvemshop.update_coupon": {
      input: {
        /**
         * Coupon ID.
         * @minimum 1
         */
        coupon_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Unique coupon code. */
          code?: string;
          /** Coupon discount type. */
          type?: "percentage" | "absolute" | "shipping";
          /** Discount amount or percentage. */
          value?: string | number;
          /** Maximum redemptions. */
          max_uses?: number | null;
          /** Start date. */
          start_date?: string | null;
          /** End date. */
          end_date?: string | null;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing customer. */
    "nuvemshop.update_customer": {
      input: {
        /**
         * Customer ID.
         * @minimum 1
         */
        customer_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name?: string | Record<string, unknown>;
          /** Customer email. */
          email?: string;
          /** Customer phone. */
          phone?: string;
          /** Customer address records. */
          addresses?: Array<Record<string, unknown>>;
          /** Customer account password. */
          password?: string;
          /** Send a registration notification. */
          send_email_invite?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing fulfillment order. */
    "nuvemshop.update_fulfillment_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Resource status. */
          status?: string;
          /** Tracking code, URL and notify_customer flag. */
          tracking_info?: Record<string, unknown>;
          /** Delivery destination. */
          destination?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing location. */
    "nuvemshop.update_location": {
      input: {
        /** Location ID. */
        location_id: string;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name?: string | Record<string, unknown>;
          /** Location address including street, city and postal code. */
          address?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing order. */
    "nuvemshop.update_order": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Private merchant note. */
          owner_note?: string | null;
          /** Resource status. */
          status?: string;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing product. */
    "nuvemshop.update_product": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Name or translated names keyed by language. */
          name?: string | Record<string, unknown>;
          /** Description or translated descriptions. */
          description?: string | Record<string, unknown>;
          /** Product variants with price, stock, SKU and attribute values. */
          variants?: Array<Record<string, unknown>>;
          /** Product images with src URL or store_media_uuid. */
          images?: Array<Record<string, unknown>>;
          /** Product visibility. */
          visibility?: "visible" | "unlisted" | "hidden";
          /** Publish the product. */
          published?: boolean;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing product image. */
    "nuvemshop.update_product_image": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Image ID.
         * @minimum 1
         */
        image_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Public image URL fetched by Nuvemshop. */
          src?: string;
          /** Existing store media UUID. */
          store_media_uuid?: string;
          /** Image filename. */
          filename?: string;
          /**
           * Image display position.
           * @minimum 1
           */
          position?: number;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing product variant. */
    "nuvemshop.update_product_variant": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Variant ID.
         * @minimum 1
         */
        variant_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** Regular price. */
          price?: string | number;
          /** Promotional price, or null to clear. */
          promotional_price?: string | number | null;
          /** Quantity in stock. Use an empty string for unlimited stock. */
          stock?: number | "";
          /** Stock keeping unit. */
          sku?: string;
          /** Localized attribute values in product attribute order. */
          values?: Array<Record<string, unknown>>;
          /** Stock per location using location_id and stock. */
          inventory_levels?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Patch multiple existing variants of one product by variant ID. */
    "nuvemshop.update_product_variants": {
      input: {
        /**
         * Product ID.
         * @minimum 1
         */
        product_id: number;
        /**
         * Records to update.
         * @minItems 1
         */
        body: Array<{
          /**
           * Variant ID, omit for all variants in a stock adjustment.
           * @minimum 1
           */
          id: number;
          /** Regular price. */
          price?: string | number;
          /** Promotional price, or null to clear. */
          promotional_price?: string | number | null;
          /** Quantity in stock. Use an empty string for unlimited stock. */
          stock?: number | "";
          /** Stock keeping unit. */
          sku?: string;
          /** Localized attribute values in product attribute order. */
          values?: Array<Record<string, unknown>>;
          /** Stock per location using location_id and stock. */
          inventory_levels?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update stock or prices for up to 50 variants grouped by product ID. */
    "nuvemshop.update_stock_price": {
      input: {
        /**
         * Records to update.
         * @minItems 1
         */
        body: Array<{
          /**
           * Product ID.
           * @minimum 1
           */
          id: number;
          /**
           * Records to update.
           * @minItems 1
           */
          variants: Array<{
            /**
             * Variant ID.
             * @minimum 1
             */
            id: number;
            /** Regular price. */
            price?: string | number;
            /** Promotional price, or null to clear. */
            promotional_price?: string | number | null;
            /**
             * Inventory by location.
             * @minItems 1
             */
            inventory_levels?: Array<{
              /**
               * Location ID. Defaults to the first location.
               * @minLength 1
               */
              location_id?: string;
              /** Quantity in stock. Use an empty string for unlimited stock. */
              stock: number | "";
            }>;
          }>;
        }>;
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Replace a tracking event. Include current values for unchanged fields. */
    "nuvemshop.update_tracking_event": {
      input: {
        /**
         * Order ID.
         * @minimum 1
         */
        order_id: number;
        /** Fulfillment order ID. */
        fulfillment_order_id: string;
        /** Tracking event ID. */
        tracking_event_id: string;
        /** Tracking event for a dispatched fulfillment order. */
        body: {
          /** Resource status. */
          status: string;
          /**
           * Tracking event description.
           * @minLength 1
           */
          description: string;
          /** Single-line address or null. */
          address: string | null;
          /** Latitude and longitude or null. */
          geolocation: Record<string, unknown> | null;
          /** ISO 8601 event time or null for now. */
          happened_at: string | null;
          /** Estimated ISO 8601 delivery time or null. */
          estimated_delivery_at: string | null;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
    /** Update an existing webhook. */
    "nuvemshop.update_webhook": {
      input: {
        /**
         * Webhook ID.
         * @minimum 1
         */
        webhook_id: number;
        /** Nuvemshop request fields, including any other fields supported by this endpoint. */
        body: {
          /** HTTPS callback URL. */
          url?: string;
          /** Subscription event such as order/created. */
          event?: string;
          [key: string]: unknown;
        };
      };
      output: {
        /** Native JSON response or null for an empty response. */
        data: unknown;
      };
    };
  }
}
