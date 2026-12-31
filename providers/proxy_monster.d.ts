import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get the connected proxy.monster account with its balance and the scopes of the API token. */
    "proxy_monster.get_account": {
      input: Record<string, never>;
      output: {
        /** The account ID. */
        id: string;
        /** The account email address. */
        email: string;
        /** The account holder's name. */
        name: string | null;
        /** The balance available for orders. */
        balance: {
          /** The amount in cents. */
          amount_cents: number;
          /** The currency code, USD. */
          currency: string;
          [key: string]: unknown;
        };
        /** The API token in use. */
        token: {
          /** The token ID. */
          id: string;
          /** The scopes granted to the token. */
          scopes: Array<string>;
          /**
           * When the token expires, or null when it does not.
           * @format date-time
           */
          expires_at: string | null;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
    /** Get ready-to-use proxy lines for a service, with optional country targeting and sticky sessions on gateway products. The lines contain credentials unless format is host_port. */
    "proxy_monster.get_proxy_list": {
      input: {
        /**
         * The service ID returned by list_services.
         * @minLength 1
         * @maxLength 64
         */
        service_id: string;
        /** The line format. Defaults to host_port_user_pass. */
        format?: "host_port_user_pass" | "user_pass_at_host_port" | "url" | "host_port";
        /** The proxy protocol. Defaults to http. */
        protocol?: "http" | "https" | "socks5";
        /**
         * Number of lines, for gateway products. Defaults to 1.
         * @minimum 1
         * @maximum 10000
         */
        quantity?: number;
        /**
         * ISO 3166-1 alpha-2 country code, such as US or GB.
         * @pattern ^[A-Za-z]{2}$
         */
        country?: string;
        /** Whether each request changes IP or a line keeps the same IP. */
        session?: "rotating" | "sticky";
        /**
         * How long a sticky session keeps its IP, in minutes.
         * @minimum 1
         * @maximum 1440
         */
        session_minutes?: number;
      };
      output: {
        /** The service ID. */
        service_id: string;
        /** The proxy product. */
        product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
        /** The line format used. */
        format: string;
        /** The proxy protocol used. */
        protocol: string;
        /** The number of lines. */
        count: number;
        /** The proxy lines. */
        lines: Array<string>;
        /** Remarks about options that were adjusted or ignored. */
        warnings: Array<string>;
      };
    };
    /** Price a proxy order without buying anything. residential needs gb; isp and datacenter need quantity and country; unlimited needs mbps and days; rotating_datacenter needs days; ipv6 needs threads. */
    "proxy_monster.get_quote": {
      input: {
        /** The product to price. */
        product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6";
        /**
         * Traffic in GB, for residential.
         * @exclusiveMinimum 0
         */
        gb?: number;
        /**
         * Number of IP addresses, for isp and datacenter.
         * @exclusiveMinimum 0
         */
        quantity?: number;
        /**
         * ISO 3166-1 alpha-2 country code, such as US or GB.
         * @pattern ^[A-Za-z]{2}$
         */
        country?: string;
        /** Term in months: 1, 3 or 6 for isp, 1 for datacenter and ipv6. Defaults to 1. */
        months?: 1 | 3 | 6;
        /**
         * Speed in Mbps, for unlimited.
         * @exclusiveMinimum 0
         */
        mbps?: number;
        /**
         * Term in days: 1, 7, 30 or 60 for unlimited (0 is one hour at 200 Mbps), and 1, 7 or 30 for rotating_datacenter.
         * @minimum 0
         */
        days?: number;
        /**
         * Number of threads, for ipv6.
         * @exclusiveMinimum 0
         */
        threads?: number;
        /**
         * A promo code to try.
         * @minLength 1
         * @maxLength 40
         */
        promo_code?: string;
      };
      output: {
        /** The proxy product. */
        product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
        /** The quantity priced. */
        quantity: number;
        /** The unit of quantity. */
        unit: string;
        /** The price of one unit. */
        unit_price: {
          /** The amount in cents. */
          amount_cents: number;
          /** The currency code, USD. */
          currency: string;
          [key: string]: unknown;
        };
        /** The price before discounts. */
        subtotal: {
          /** The amount in cents. */
          amount_cents: number;
          /** The currency code, USD. */
          currency: string;
          [key: string]: unknown;
        };
        /** All discounts together. */
        discount: {
          /** The amount in cents. */
          amount_cents: number;
          /** The currency code, USD. */
          currency: string;
          [key: string]: unknown;
        };
        /** The price to pay. */
        total: {
          /** The amount in cents. */
          amount_cents: number;
          /** The currency code, USD. */
          currency: string;
          [key: string]: unknown;
        };
        /** A readable summary of the order. */
        description: string;
        /** Why the promo code was not applied, or null. */
        promo_error: string | null;
        [key: string]: unknown;
      };
    };
    /** Get one proxy service with its connection details, including the proxy username and password. */
    "proxy_monster.get_service": {
      input: {
        /**
         * The service ID returned by list_services.
         * @minLength 1
         * @maxLength 64
         */
        service_id: string;
      };
      output: {
        /** The service ID. */
        id: string;
        /** The proxy product. */
        product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
        /** The service status. preparing means paid, with access details not published yet. */
        status: "pending" | "provisioning" | "preparing" | "active" | "suspended" | "expired" | "cancelled" | "failed";
        /** The label set by the customer. */
        label: string | null;
        /** The customer's own reference. */
        external_ref: string | null;
        /** The quantity bought, counted in unit. */
        quantity: number;
        /** The unit of quantity, such as gb or ip. */
        unit: string;
        /** The country of the service, when it has one. */
        country: string | null;
        /** Whether the service renews automatically. */
        auto_renew: boolean;
        /**
         * When the service ends, or null when it does not expire.
         * @format date-time
         */
        expires_at: string | null;
        /**
         * When the service was created.
         * @format date-time
         */
        created_at: string;
        /** Residential traffic counters in bytes. 1 GB is 1,000 MB of 1,048,576 bytes. */
        traffic: {
          /** Traffic bought. */
          purchased_bytes: number;
          /** Traffic used. */
          used_bytes: number;
          /** Traffic left. */
          remaining_bytes: number;
          [key: string]: unknown;
        } | null;
        /** Connection details of the service. */
        access: {
          /** The gateway host, or null for dedicated IPs. Use get_proxy_list for those. */
          host: string | null;
          /** The gateway ports. */
          ports: {
            /** The HTTP port. */
            http: number | null;
            /** The SOCKS5 port. */
            socks5: number | null;
            [key: string]: unknown;
          };
          /** The proxy username. */
          username: string | null;
          /** The proxy password. Treat it as a secret. */
          password: string | null;
          /** IP addresses allowed to connect without a password. */
          ip_allowlist: Array<string>;
          [key: string]: unknown;
        } | null;
        [key: string]: unknown;
      };
    };
    /** Get daily traffic and request counts for the whole account or for one service. */
    "proxy_monster.get_usage": {
      input: {
        /**
         * First day to include, YYYY-MM-DD in UTC. Defaults to 30 days ago.
         * @format date
         */
        from?: string;
        /**
         * Last day to include, YYYY-MM-DD in UTC. Defaults to today.
         * @format date
         */
        to?: string;
        /**
         * The service ID returned by list_services.
         * @minLength 1
         * @maxLength 64
         */
        service_id?: string;
      };
      output: {
        /** The first day covered. */
        from: string;
        /** The last day covered. */
        to: string;
        /** One entry per service and day. */
        data: Array<{
          /** The service ID. */
          service_id: string;
          /** The proxy product. */
          product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
          /**
           * The day, in UTC.
           * @format date
           */
          day: string;
          /** Traffic used, in bytes. */
          bytes: number;
          /** Number of requests. */
          requests: number;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the proxy products with their prices, billing terms, countries and stock. */
    "proxy_monster.list_products": {
      input: Record<string, never>;
      output: {
        /** The products. */
        data: Array<{
          /** The proxy product. */
          id: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
          /** The product name. */
          name: string;
          /** The unit the product is sold in. */
          unit: string;
          /** Whether the product can be ordered now. */
          orderable: boolean;
          /** How the product is billed. Prepaid traffic never expires. */
          billing: "prepaid_traffic" | "monthly" | "fixed_term";
          /** Country codes on offer. */
          countries: Array<string> | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the proxy services of the account, with their status, expiry and traffic. */
    "proxy_monster.list_services": {
      input: {
        /** The proxy product. */
        product?: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
        /** Keep only services in this status. */
        status?: "pending" | "provisioning" | "preparing" | "active" | "suspended" | "expired" | "cancelled" | "failed";
        /**
         * Page size. Defaults to 25.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * The next_cursor of the previous page.
         * @minLength 1
         * @maxLength 200
         */
        cursor?: string;
      };
      output: {
        /** The services. */
        data: Array<{
          /** The service ID. */
          id: string;
          /** The proxy product. */
          product: "residential" | "unlimited" | "isp" | "datacenter" | "rotating_datacenter" | "ipv6" | "mobile";
          /** The service status. preparing means paid, with access details not published yet. */
          status: "pending" | "provisioning" | "preparing" | "active" | "suspended" | "expired" | "cancelled" | "failed";
          /** The label set by the customer. */
          label: string | null;
          /** The customer's own reference. */
          external_ref: string | null;
          /** The quantity bought, counted in unit. */
          quantity: number;
          /** The unit of quantity, such as gb or ip. */
          unit: string;
          /** The country of the service, when it has one. */
          country: string | null;
          /** Whether the service renews automatically. */
          auto_renew: boolean;
          /**
           * When the service ends, or null when it does not expire.
           * @format date-time
           */
          expires_at: string | null;
          /**
           * When the service was created.
           * @format date-time
           */
          created_at: string;
          /** Residential traffic counters in bytes. 1 GB is 1,000 MB of 1,048,576 bytes. */
          traffic: {
            /** Traffic bought. */
            purchased_bytes: number;
            /** Traffic used. */
            used_bytes: number;
            /** Traffic left. */
            remaining_bytes: number;
            [key: string]: unknown;
          } | null;
          [key: string]: unknown;
        }>;
        /** Whether another page exists. */
        has_more: boolean;
        /** The cursor of the next page, or null on the last one. */
        next_cursor: string | null;
      };
    };
  }
}
