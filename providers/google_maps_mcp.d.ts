import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Compute routes, distance, and duration without turn-by-turn navigation. Pass addresses directly without resolving them first. DRIVE results may include a retrievalToken valid for 10 minutes for search_along_route. Display route attribution. */
    "google_maps_mcp.compute_routes": {
      input: {
        /** A location specified by exactly one address, coordinate pair, or Place ID. */
        origin: Record<string, unknown>;
        /** A location specified by exactly one address, coordinate pair, or Place ID. */
        destination: Record<string, unknown>;
        /**
         * Ordered stops, unsupported for TRANSIT. More than 10 stops use Pro billing.
         * @maxItems 25
         */
        intermediateWaypoints?: Array<Record<string, unknown>>;
        /** Travel mode; defaults to DRIVE. WALK routes are in beta and may lack sidewalks or pedestrian paths; display this warning for walking routes. */
        travelMode?: "ROUTE_TRAVEL_MODE_UNSPECIFIED" | "DRIVE" | "WALK" | "BICYCLE" | "TRANSIT";
        /** How traffic is used; defaults to traffic-unaware. Traffic-aware optimal uses Pro billing and is unsupported for WALK or BICYCLE. */
        routingPreference?: "ROUTING_PREFERENCE_UNSPECIFIED" | "ROUTING_PREFERENCE_TRAFFIC_UNAWARE" | "ROUTING_PREFERENCE_TRAFFIC_AWARE_OPTIMAL";
        /**
         * Departure time in RFC 3339 with timezone offset; mutually exclusive with arrivalTime. TRANSIT supports the past 7 to next 100 days; other modes support now to the next 365 days.
         * @format date-time
         */
        departureTime?: string;
        /**
         * Arrival time in RFC 3339 with timezone offset; mutually exclusive with departureTime. TRANSIT supports the past 7 to next 100 days; other modes support now to the next 365 days.
         * @format date-time
         */
        arrivalTime?: string;
        /** Geographic coordinates in WGS84 degrees. */
        locationBias?: {
          /**
           * Latitude in degrees.
           * @minimum -90
           * @maximum 90
           */
          latitude: number;
          /**
           * Longitude in degrees.
           * @minimum -180
           * @maximum 180
           */
          longitude: number;
        };
        /** Return available alternative routes; defaults to false. */
        computeAlternativeRoutes?: boolean;
        /** Include encoded route geometry; defaults to false. */
        includePolyline?: boolean;
      };
      output: {
        /** Routes ordered by recommendation; an empty array means no route was found. */
        routes?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Look up weather, air quality, and pollen. Explicitly select capabilities. Use the location's local date and hour; omit both for current conditions. Daily air quality returns the day's hourly series. Preserve each domain's attribution. Out-of-range domains may be omitted when other requested domains succeed. */
    "google_maps_mcp.lookup_weather": {
      input: {
        /** A location specified by exactly one address, coordinate pair, or Place ID. */
        location: Record<string, unknown>;
        /**
         * Environmental domains to retrieve. Select all three for broad outdoor conditions; pollen has no historical data and uses Pro billing.
         * @minItems 1
         */
        capabilities: Array<"WEATHER" | "AIR_QUALITY" | "POLLEN">;
        /** Date in the location's local timezone. Weather: past 24 hours with hour, or 10 forecast days; air quality: past 30 days to next 4 days; pollen: today through +4 days. Historical air quality uses Pro billing. */
        date?: {
          /**
           * Local calendar year.
           * @minimum 1
           * @maximum 9999
           */
          year: number;
          /**
           * Local calendar month.
           * @minimum 1
           * @maximum 12
           */
          month: number;
          /**
           * Local calendar day valid for the selected month.
           * @minimum 1
           * @maximum 31
           */
          day: number;
        };
        /**
         * Local hour from 0 to 23; requires date. Omit for daily results. Ignored for pollen.
         * @minimum 0
         * @maximum 23
         */
        hour?: number;
        /**
         * Language for localized results; defaults to English.
         * @minLength 1
         */
        languageCode?: string;
        /** Weather units; defaults to METRIC. Use IMPERIAL for Fahrenheit and miles. */
        unitsSystem?: "UNITS_SYSTEM_UNSPECIFIED" | "IMPERIAL" | "METRIC";
        /** Weather-specific options; ignored unless WEATHER is requested. When WEATHER is requested, units must agree with top-level unitsSystem if both are supplied. */
        weatherOptions?: {
          /** Weather units; defaults to METRIC. Use IMPERIAL for Fahrenheit and miles. */
          unitsSystem?: "UNITS_SYSTEM_UNSPECIFIED" | "IMPERIAL" | "METRIC";
        };
        /** Air quality options; ignored unless AIR_QUALITY is requested. */
        airQualityOptions?: {
          /** Include pollutant concentrations, sources, and effects. */
          includePollutantConcentration?: boolean;
          /**
           * Two-letter country code for the local AQI scale alongside universal AQI.
           * @minLength 1
           */
          indexRegionCode?: string;
        };
      };
      output: {
        /** Weather conditions with source attribution and available forecast or history data. */
        weather?: Record<string, unknown>;
        /** Air quality indices, hourly data, pollutant information, and attribution. */
        airQuality?: Record<string, unknown>;
        /** Daily pollen forecasts, plant species, health recommendations, and attribution. */
        pollen?: Record<string, unknown>;
        /** Resolved IANA timezone for interpreting local dates and displaying weather times. */
        timeZone?: string;
        /** Resolved location for the returned conditions. */
        returnedLocation?: Record<string, unknown>;
        /** Source attribution for top-level weather fields. */
        attribution?: Record<string, unknown>;
        [key: string]: unknown;
      };
    };
    /** Resolve up to 20 Google Maps single-place URLs, including share links, to Place IDs. Check failedRequests for partial failures and use the returned saveToMapsUrl to save or share successful places. */
    "google_maps_mcp.resolve_maps_urls": {
      input: {
        /**
         * Google Maps single-place URLs to resolve.
         * @minItems 1
         * @maxItems 20
         */
        urls: Array<string>;
      };
      output: {
        /** Entities aligned one-to-one with URLs; failed entries are empty objects. */
        entities?: Array<Record<string, unknown>>;
        /** Partial failures keyed by the zero-based input index; successful items remain available. */
        failedRequests?: Record<string, Record<string, unknown>>;
        /** Google-provided link to save or share successfully resolved places; do not construct this link yourself. */
        saveToMapsUrl?: string;
        [key: string]: unknown;
      };
    };
    /** Resolve up to 20 specific place names or addresses to Google Maps Place IDs. Category searches and unspecified chain names are unsupported. Check failedRequests for partial failures and use the returned saveToMapsUrl for sharing. Do not resolve first when the next tool already accepts addresses. */
    "google_maps_mcp.resolve_names": {
      input: {
        /**
         * Specific place names or addresses to resolve.
         * @minItems 1
         * @maxItems 20
         */
        queries: Array<{
          /**
           * Specific place name or address including enough geographic context.
           * @minLength 1
           */
          text: string;
        }>;
        /** Geographic bias; takes precedence over regionCode. */
        locationBias?: {
          /** Nonempty viewport; low.longitude greater than high.longitude crosses the antimeridian. */
          viewport: {
            /** Geographic coordinates in WGS84 degrees. */
            low: {
              /**
               * Latitude in degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude: number;
              /**
               * Longitude in degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude: number;
            };
            /** Geographic coordinates in WGS84 degrees. */
            high: {
              /**
               * Latitude in degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude: number;
              /**
               * Longitude in degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude: number;
            };
          };
        };
        /**
         * Two-letter CLDR country or region code, such as US or CN.
         * @minLength 1
         */
        regionCode?: string;
      };
      output: {
        /** Results aligned one-to-one with queries; failed entries are empty objects. */
        results?: Array<Record<string, unknown>>;
        /** Partial failures keyed by the zero-based input index; successful items remain available. */
        failedRequests?: Record<string, Record<string, unknown>>;
        /** Google-provided link to save or share successfully resolved places; do not construct this link yourself. */
        saveToMapsUrl?: string;
        [key: string]: unknown;
      };
    };
    /** Find places along a route with summaries and detour comparisons. Every request uses Pro billing. Prefer a prior DRIVE route's retrievalToken when available. Display attribution from each result's place. */
    "google_maps_mcp.search_along_route": {
      input: Record<string, unknown>;
      output: {
        /** Natural-language summary; zero-based citations refer to the corresponding result array. */
        summary?: string;
        /** Google token for displaying returned places with supported visualization services. */
        contentToken?: string;
        /** Ranked places along the route referenced by summary citations. */
        results?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
    /** Search Google Maps places with AI summaries and optional extended details. Include a location in textQuery or locationBias. Preserve and display returned place attribution. */
    "google_maps_mcp.search_places": {
      input: {
        /**
         * Specific place search query; include requested attributes when asking for place details.
         * @minLength 1
         */
        textQuery: string;
        /** Bias results toward this circle; an explicit location in textQuery takes precedence. */
        locationBias?: {
          /** Search bias circle; omit radiusMeters to favor its center. */
          circle: {
            /** Geographic coordinates in WGS84 degrees. */
            center: {
              /**
               * Latitude in degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude: number;
              /**
               * Longitude in degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude: number;
            };
            /**
             * Circle radius in meters, at most 50000.
             * @minimum 0
             * @maximum 50000
             */
            radiusMeters?: number;
          };
        };
        /**
         * Maximum places to return; defaults to 5. Values above 5 use Pro billing.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
        /** Include review insights, offerings, atmosphere, visitor tips, or live facility details. Defaults to false; increases search_places billing to Pro and may increase latency. */
        includeExtendedDetails?: boolean;
        /**
         * Language for localized results; defaults to English.
         * @minLength 1
         */
        languageCode?: string;
        /**
         * Two-letter CLDR country or region code, such as US or CN.
         * @minLength 1
         */
        regionCode?: string;
      };
      output: {
        /** Natural-language summary; zero-based citations refer to the corresponding result array. */
        summary?: string;
        /** Google token for displaying returned places with supported visualization services. */
        contentToken?: string;
        /** Places referenced by summary citations. */
        places?: Array<Record<string, unknown>>;
        [key: string]: unknown;
      };
    };
  }
}
