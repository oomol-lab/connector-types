import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Check whether one IPv4 or IPv6 address is a VPN, Tor node or privacy relay, with its country, ASN and hostname. An API key adds the proxy, hosting and CDN flags and the VPN's provider, as its plan allows. */
    "vpndetection.lookup_ip": {
      input: {
        /** The IPv4 or IPv6 address to check. */
        ip: string;
      };
      output: {
        /** The queried IP address. */
        ip: string;
        /** The reverse DNS hostname of the IP address, or an empty string. */
        hostname?: string;
        /** Whether the IP address is reserved space, such as a private or documentation range. */
        is_bogon?: boolean;
        /** Whether the IP address is VPN infrastructure. Omitted after a free-key organization uses its first 1,000 lookups of the UTC day. */
        is_vpn?: boolean;
        /** Whether the IP address is a Tor node. */
        is_tor?: boolean;
        /** Whether the IP address is privacy relay egress, such as iCloud Private Relay. */
        is_relay?: boolean;
        /** Whether the IP address is anycast. */
        is_anycast?: boolean;
        /** Whether the IP address belongs to a hosting or cloud provider. With an API key. */
        is_hosting?: boolean;
        /** Whether the IP address belongs to a CDN. With an API key. */
        is_cdn?: boolean;
        /** Whether an automated client, such as a search engine's crawler, uses the IP address. Included in full results on paid plans and for the first 1,000 lookups per organization each UTC day with a free key. */
        is_bot?: boolean;
        /** Whether the IP address was seen in a residential proxy pool. With an API key. */
        is_resproxy?: boolean;
        /** Whether the IP address is a datacenter proxy service's. With an API key. */
        is_dcproxy?: boolean;
        /** Whether the IP address was seen in a mobile proxy pool. With an API key. */
        is_mobproxy?: boolean;
        /** Whether a public proxy runs on the IP address. With an API key. */
        is_pubproxy?: boolean;
        /** The VPN provider behind the IP address. With an API key. */
        vpn?: {
          /** The provider's ID, or an empty string where none is known. */
          provider?: string;
          /** The provider's name, or an empty string where none is known. */
          provider_name?: string;
          [key: string]: unknown;
        };
        /** The privacy relay behind the IP address. */
        relay?: {
          /** The provider's ID, or an empty string where none is known. */
          provider?: string;
          /** The provider's name, or an empty string where none is known. */
          provider_name?: string;
          [key: string]: unknown;
        };
        /** The location of the IP address; city-level fields come with an API key. */
        location?: {
          /** The continent code. */
          continent?: string;
          /** The continent name. */
          continent_name?: string;
          /** The ISO 3166-1 alpha-2 country code. */
          country?: string;
          /** The country name. */
          country_name?: string;
          /** The IANA time zone of the address. */
          timezone?: string;
          [key: string]: unknown;
        };
        /** The autonomous system that announces the IP address. */
        asn?: {
          /** The autonomous system number. */
          asn?: number;
          /** The autonomous system name. */
          name?: string;
          /** The autonomous system's domain. */
          domain?: string;
          /** The autonomous system type, such as isp, hosting, business, or education. With an API key. */
          type?: string;
          /** The announced prefix that contains the IP address. */
          prefix?: string;
          /** The country the autonomous system is registered in. */
          country?: string;
          [key: string]: unknown;
        };
        [key: string]: unknown;
      };
    };
  }
}
