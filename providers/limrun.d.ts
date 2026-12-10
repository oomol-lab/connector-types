import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Mint a short-lived access token limited to the given permissions, for handing narrow access to another client, such as control of one instance. The token is returned once and cannot be read again. */
    "limrun.create_access_token": {
      input: {
        /**
         * Permissions to grant, in resource:target:action form, such as ios:<instance-id>:control or asset:name/releases/app.zip:read. Each must be covered by the API key's own permissions.
         * @minItems 1
         */
        permissions: Array<string>;
        /**
         * Lifetime of the token in seconds. The longest an API key can grant is four hours.
         * @exclusiveMinimum 0
         */
        ttlSeconds?: number;
      };
      output: {
        /** The minted token. */
        accessToken: {
          /** Token ID, used to revoke it. */
          id: string;
          /** The bearer token. Treat it as a secret. */
          token: string;
          /** Permissions the token holds. */
          permissions: Array<string>;
          /** When the token stops working. */
          expiresAt: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a cloud Android emulator. Pre-install APKs through spec.initialAssets. The instance is billed to the organization until it terminates, so set an inactivity or hard timeout, or delete it when done. */
    "limrun.create_android_instance": {
      input: {
        /** Name and labels for the new instance. */
        metadata?: {
          /**
           * Human-readable name shown in the console.
           * @minLength 1
           */
          displayName?: string;
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration of the new instance. Every field is optional. */
        spec?: {
          /**
           * Terminate after this long without activity, as a duration such as 3m, 10m or 1h. The timer starts once the instance is ready. "0" uses the organization default, which may be never.
           * @minLength 1
           */
          inactivityTimeout?: string;
          /**
           * Terminate this long after creation no matter what, as a duration such as 30m or 3h. Defaults to "0", meaning no hard limit.
           * @minLength 1
           */
          hardTimeout?: string;
          /** Hard residency constraint: only regions in this jurisdiction are used, and creation fails when none has capacity. */
          jurisdiction?: "us" | "eu" | "as";
          /**
           * Preferred region, region group, or pipe-separated ordered list such as us-east1|us-west1. A preference only: creation overflows to other regions when these are full.
           * @minLength 1
           */
          region?: string;
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Emulator form factor. Defaults to phone. */
          model?: "phone" | "tablet";
          /** Scheduling hints that place the instance near its user or pick a platform version. */
          clues?: Array<{
            /** Which hint this entry carries. */
            kind: "ClientIP" | "ClientLocation" | "OSVersion";
            /**
             * IP address of the end user, for the ClientIP hint.
             * @minLength 1
             */
            clientIp?: string;
            /** Coordinates of the end user, for the ClientLocation hint. Takes precedence over ClientIP. */
            clientLocation?: {
              /**
               * Latitude in decimal degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude?: number;
              /**
               * Longitude in decimal degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude?: number;
            };
            /**
             * Android version for the OSVersion hint, such as "14" or "15".
             * @minLength 1
             */
            osVersion?: string;
            [key: string]: unknown;
          }>;
          /** Apps and configuration to apply before the emulator becomes ready. */
          initialAssets?: Array<{
            /** What the entry is. */
            kind: "App" | "Configuration";
            /** Which field locates the app. Use a plural source to install split APKs together. */
            source?: "URL" | "URLs" | "AssetName" | "AssetNames" | "AssetIDs";
            /**
             * Public URL of an APK, when source is URL.
             * @format uri
             */
            url?: string;
            /** Public URLs of split APKs, when source is URLs. */
            urls?: Array<string>;
            /**
             * Name of an uploaded asset, when source is AssetName.
             * @minLength 1
             */
            assetName?: string;
            /** Names of uploaded assets, when source is AssetNames. */
            assetNames?: Array<string>;
            /** IDs of uploaded assets, when source is AssetIDs. */
            assetIds?: Array<string>;
            /** Device configuration to apply, when kind is Configuration. */
            configuration?: Record<string, unknown>;
            [key: string]: unknown;
          }>;
          /** Optional tooling to run beside the emulator. */
          sandbox?: {
            /** Playwright for Android server reachable from status.sandbox.playwrightAndroid.url. */
            playwrightAndroid?: {
              /** Whether to start the Playwright server. */
              enabled?: boolean;
              /**
               * Playwright build to run, such as 1.60.0-lim.1.
               * @minLength 1
               */
              version?: string;
              [key: string]: unknown;
            };
            [key: string]: unknown;
          };
          /** Domain names the device cannot resolve. Each entry is an exact name or a *. wildcard that covers subdomains but not the name itself. */
          blockedDomains?: Array<string>;
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /**
           * Name of a private tunnel the organization runs, so the instance can reach services in a private network. Creation fails while no connector holds the tunnel, and the instance becomes ready only after it attaches.
           * @minLength 1
           */
          tunnel?: string;
          /** HTTP headers the instance adds to every request it sends through the tunnel, so a shared backend can tell instances apart. They appear in network captures, so do not put secrets here. */
          tunnelHeaders?: Record<string, string>;
          [key: string]: unknown;
        };
        /** Block until the Android emulator is ready instead of returning it in the creating state. Without it, poll the get action until status.state is ready. */
        wait?: boolean;
        /** Return a running instance that already carries the same labels and region instead of creating another one. */
        reuseIfExists?: boolean;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Android emulator. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Create a cloud Gradle build sandbox. The sandbox only provisions the remote builder; syncing sources and running Gradle is done with the lim CLI or SDK. The instance is billed to the organization until it terminates, so set an inactivity or hard timeout, or delete it when done. */
    "limrun.create_gradle_instance": {
      input: {
        /** Name and labels for the new instance. */
        metadata?: {
          /**
           * Human-readable name shown in the console.
           * @minLength 1
           */
          displayName?: string;
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration of the new instance. Every field is optional. */
        spec?: {
          /**
           * Terminate after this long without activity, as a duration such as 3m, 10m or 1h. The timer starts once the instance is ready. "0" uses the organization default, which may be never.
           * @minLength 1
           */
          inactivityTimeout?: string;
          /**
           * Terminate this long after creation no matter what, as a duration such as 30m or 3h. Defaults to "0", meaning no hard limit.
           * @minLength 1
           */
          hardTimeout?: string;
          /** Hard residency constraint: only regions in this jurisdiction are used, and creation fails when none has capacity. */
          jurisdiction?: "us" | "eu" | "as";
          /**
           * Preferred region, region group, or pipe-separated ordered list such as us-east1|us-west1. A preference only: creation overflows to other regions when these are full.
           * @minLength 1
           */
          region?: string;
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Scheduling hints that place the instance near its user or pick a platform version. */
          clues?: Array<{
            /** Which hint this entry carries. */
            kind: "ClientIP" | "ClientLocation";
            /**
             * IP address of the end user, for the ClientIP hint.
             * @minLength 1
             */
            clientIp?: string;
            /** Coordinates of the end user, for the ClientLocation hint. Takes precedence over ClientIP. */
            clientLocation?: {
              /**
               * Latitude in decimal degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude?: number;
              /**
               * Longitude in decimal degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude?: number;
            };
            [key: string]: unknown;
          }>;
          /** Workspace snapshot to restore at start and save at termination, so later sandboxes skip repeated setup. */
          snapshot?: {
            /**
             * Organization-wide key to save under at termination. It is also restored unless restoreKeys says otherwise.
             * @minLength 1
             */
            key?: string;
            /** Keys to try restoring in order; each matches exactly first, then the newest key with that prefix. */
            restoreKeys?: Array<string>;
            /**
             * Maximum age of the saved snapshot in seconds. Defaults to 30 days.
             * @exclusiveMinimum 0
             */
            ttlSeconds?: number;
            [key: string]: unknown;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /** File paths inside the sandbox mapped to the secret written to each one, given as a secret ID or name/<exact name>. */
          fileFromSecret?: Record<string, string>;
          /**
           * Name of a private tunnel the organization runs, so the instance can reach services in a private network. Creation fails while no connector holds the tunnel, and the instance becomes ready only after it attaches.
           * @minLength 1
           */
          tunnel?: string;
          [key: string]: unknown;
        };
        /** Block until the Gradle build sandbox is ready instead of returning it in the creating state. Without it, poll the get action until status.state is ready. */
        wait?: boolean;
        /** Return a running instance that already carries the same labels and region instead of creating another one. */
        reuseIfExists?: boolean;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Gradle build sandbox. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Create a cloud iOS simulator. Pre-install simulator builds through spec.initialAssets. The instance is billed to the organization until it terminates, so set an inactivity or hard timeout, or delete it when done. */
    "limrun.create_ios_instance": {
      input: {
        /** Name and labels for the new instance. */
        metadata?: {
          /**
           * Human-readable name shown in the console.
           * @minLength 1
           */
          displayName?: string;
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration of the new instance. Every field is optional. */
        spec?: {
          /**
           * Terminate after this long without activity, as a duration such as 3m, 10m or 1h. The timer starts once the instance is ready. "0" uses the organization default, which may be never.
           * @minLength 1
           */
          inactivityTimeout?: string;
          /**
           * Terminate this long after creation no matter what, as a duration such as 30m or 3h. Defaults to "0", meaning no hard limit.
           * @minLength 1
           */
          hardTimeout?: string;
          /** Hard residency constraint: only regions in this jurisdiction are used, and creation fails when none has capacity. */
          jurisdiction?: "us" | "eu" | "as";
          /**
           * Preferred region, region group, or pipe-separated ordered list such as us-east1|us-west1. A preference only: creation overflows to other regions when these are full.
           * @minLength 1
           */
          region?: string;
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /**
           * Simulator model: iphone (default), iphone-se, iphone-17e, iphone-16-pro-max, iphone-duo, ipad, ipad-pro-13 or watch.
           * @minLength 1
           */
          model?: string;
          /** Scheduling hints that place the instance near its user or pick a platform version. */
          clues?: Array<{
            /** Which hint this entry carries. */
            kind: "ClientIP" | "ClientLocation" | "OSVersion";
            /**
             * IP address of the end user, for the ClientIP hint.
             * @minLength 1
             */
            clientIp?: string;
            /** Coordinates of the end user, for the ClientLocation hint. Takes precedence over ClientIP. */
            clientLocation?: {
              /**
               * Latitude in decimal degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude?: number;
              /**
               * Longitude in decimal degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude?: number;
            };
            /**
             * Major iOS version for the OSVersion hint, such as "26" or "27".
             * @minLength 1
             */
            osVersion?: string;
            [key: string]: unknown;
          }>;
          /** Apps and keychains to install before the simulator becomes ready. */
          initialAssets?: Array<{
            /** What the asset is. */
            kind: "App" | "Keychain";
            /** Which field locates the asset. */
            source: "URL" | "AssetName" | "AssetID";
            /**
             * Public URL of a zip or tar.gz archive of a simulator .app, when source is URL.
             * @format uri
             */
            url?: string;
            /**
             * Name of an uploaded asset, when source is AssetName.
             * @minLength 1
             */
            assetName?: string;
            /**
             * ID of an uploaded asset, when source is AssetID.
             * @minLength 1
             */
            assetId?: string;
            /** Whether to bring a running app forward or relaunch it after install. */
            launchMode?: "ForegroundIfRunning" | "RelaunchIfRunning";
            [key: string]: unknown;
          }>;
          /** Simulator snapshot to restore at start and save back when the instance is deleted. It holds installed apps, their data, the keychain and privacy permissions. */
          deviceState?: {
            /**
             * Organization-wide snapshot key. A new key starts clean and the first save creates it.
             * @minLength 1
             * @maxLength 128
             */
            key?: string;
            [key: string]: unknown;
          };
          /**
           * Bundle ID of an app to keep in the foreground once it is first seen there. It does not launch the app.
           * @minLength 1
           */
          forceBundleId?: string;
          /** Domain names the device cannot resolve. Each entry is an exact name or a *. wildcard that covers subdomains but not the name itself. */
          blockedDomains?: Array<string>;
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /**
           * Name of a private tunnel the organization runs, so the instance can reach services in a private network. Creation fails while no connector holds the tunnel, and the instance becomes ready only after it attaches.
           * @minLength 1
           */
          tunnel?: string;
          /** HTTP headers the instance adds to every request it sends through the tunnel, so a shared backend can tell instances apart. They appear in network captures, so do not put secrets here. */
          tunnelHeaders?: Record<string, string>;
          [key: string]: unknown;
        };
        /** Block until the iOS simulator is ready instead of returning it in the creating state. Without it, poll the get action until status.state is ready. */
        wait?: boolean;
        /** Return a running instance that already carries the same labels and region instead of creating another one. */
        reuseIfExists?: boolean;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The iOS simulator. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Create a cloud macOS virtual machine. macOS is enabled per organization, and creation fails with a message where it is not. The instance is billed to the organization until it terminates, so set an inactivity or hard timeout, or delete it when done. */
    "limrun.create_macos_instance": {
      input: {
        /** Name and labels for the new instance. */
        metadata?: {
          /**
           * Human-readable name shown in the console.
           * @minLength 1
           */
          displayName?: string;
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
          /**
           * Grouping name, such as ci/checkout, that named-instance permissions match.
           * @minLength 1
           */
          name?: string;
        };
        /** Configuration of the new instance. Every field is optional. */
        spec?: {
          /**
           * Terminate after this long without activity, as a duration such as 3m, 10m or 1h. The timer starts once the instance is ready. "0" uses the organization default, which may be never.
           * @minLength 1
           */
          inactivityTimeout?: string;
          /**
           * Terminate this long after creation no matter what, as a duration such as 30m or 3h. Defaults to "0", meaning no hard limit.
           * @minLength 1
           */
          hardTimeout?: string;
          /** Hard residency constraint: only regions in this jurisdiction are used, and creation fails when none has capacity. */
          jurisdiction?: "us" | "eu" | "as";
          /**
           * Preferred region, region group, or pipe-separated ordered list such as us-east1|us-west1. A preference only: creation overflows to other regions when these are full.
           * @minLength 1
           */
          region?: string;
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Scheduling hints that place the instance near its user or pick a platform version. */
          clues?: Array<{
            /** Which hint this entry carries. */
            kind: "ClientIP" | "ClientLocation";
            /**
             * IP address of the end user, for the ClientIP hint.
             * @minLength 1
             */
            clientIp?: string;
            /** Coordinates of the end user, for the ClientLocation hint. Takes precedence over ClientIP. */
            clientLocation?: {
              /**
               * Latitude in decimal degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude?: number;
              /**
               * Longitude in decimal degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude?: number;
            };
            [key: string]: unknown;
          }>;
          /** HTTP headers the virtual machine adds to its outgoing requests for the listed domains. */
          egressHeaders?: {
            /** Domains the headers apply to. */
            domains?: Array<string>;
            /** Headers to add. */
            headers?: Record<string, string>;
            [key: string]: unknown;
          };
          /**
           * Name of a private tunnel the organization runs, so the instance can reach services in a private network. Creation fails while no connector holds the tunnel, and the instance becomes ready only after it attaches.
           * @minLength 1
           */
          tunnel?: string;
          /** HTTP headers the instance adds to every request it sends through the tunnel, so a shared backend can tell instances apart. They appear in network captures, so do not put secrets here. */
          tunnelHeaders?: Record<string, string>;
          [key: string]: unknown;
        };
        /** Block until the macOS virtual machine is ready instead of returning it in the creating state. Without it, poll the get action until status.state is ready. */
        wait?: boolean;
        /** Return a running instance that already carries the same labels and region instead of creating another one. */
        reuseIfExists?: boolean;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The macOS virtual machine. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Create an empty secret container. Write its value afterwards with set_secret_value, then reference it from an instance's envFromSecret or fileFromSecret. A name already in use is refused. */
    "limrun.create_secret": {
      input: {
        /**
         * Name for the secret, unique in the organization.
         * @minLength 1
         */
        name: string;
        /**
         * Type label describing what the secret holds, such as generic.
         * @minLength 1
         */
        type: string;
        /** Descriptive metadata to store beside the secret. Not secret itself. */
        metadata?: Record<string, unknown>;
      };
      output: {
        /** A secret container. Its value is never returned. */
        secret: {
          /** Secret ID. */
          id: string;
          /** Name, unique in the organization. Instances reference it as name/<name>. */
          name: string;
          /** Caller-defined type label. */
          type: string;
          /** Organization that owns the secret. */
          organizationId: string;
          /** Caller-defined descriptive metadata. */
          metadata: Record<string, unknown>;
          /** Lifecycle state: pending, ready or deleting. */
          state: string;
          /** Jurisdiction the value is stored in. */
          storageLocation: string;
          /** When the secret was created. */
          createdAt: string;
          [key: string]: unknown;
        };
      };
    };
    /** Create a cloud Xcode build sandbox. The sandbox only provisions the remote Mac; syncing sources and running xcodebuild is done with the lim CLI or SDK. The instance is billed to the organization until it terminates, so set an inactivity or hard timeout, or delete it when done. */
    "limrun.create_xcode_instance": {
      input: {
        /** Name and labels for the new instance. */
        metadata?: {
          /**
           * Human-readable name shown in the console.
           * @minLength 1
           */
          displayName?: string;
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration of the new instance. Every field is optional. */
        spec?: {
          /**
           * Terminate after this long without activity, as a duration such as 3m, 10m or 1h. The timer starts once the instance is ready. "0" uses the organization default, which may be never.
           * @minLength 1
           */
          inactivityTimeout?: string;
          /**
           * Terminate this long after creation no matter what, as a duration such as 30m or 3h. Defaults to "0", meaning no hard limit.
           * @minLength 1
           */
          hardTimeout?: string;
          /** Hard residency constraint: only regions in this jurisdiction are used, and creation fails when none has capacity. */
          jurisdiction?: "us" | "eu" | "as";
          /**
           * Preferred region, region group, or pipe-separated ordered list such as us-east1|us-west1. A preference only: creation overflows to other regions when these are full.
           * @minLength 1
           */
          region?: string;
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Scheduling hints that place the instance near its user or pick a platform version. */
          clues?: Array<{
            /** Which hint this entry carries. */
            kind: "ClientIP" | "ClientLocation";
            /**
             * IP address of the end user, for the ClientIP hint.
             * @minLength 1
             */
            clientIp?: string;
            /** Coordinates of the end user, for the ClientLocation hint. Takes precedence over ClientIP. */
            clientLocation?: {
              /**
               * Latitude in decimal degrees.
               * @minimum -90
               * @maximum 90
               */
              latitude?: number;
              /**
               * Longitude in decimal degrees.
               * @minimum -180
               * @maximum 180
               */
              longitude?: number;
            };
            [key: string]: unknown;
          }>;
          /** Workspace snapshot to restore at start and save at termination, so later sandboxes skip repeated setup. */
          snapshot?: {
            /**
             * Organization-wide key to save under at termination. It is also restored unless restoreKeys says otherwise.
             * @minLength 1
             */
            key?: string;
            /** Keys to try restoring in order; each matches exactly first, then the newest key with that prefix. */
            restoreKeys?: Array<string>;
            /**
             * Maximum age of the saved snapshot in seconds. Defaults to 30 days.
             * @exclusiveMinimum 0
             */
            ttlSeconds?: number;
            /** Paths to save. Omit to keep the whole workspace. */
            paths?: Array<string>;
            [key: string]: unknown;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /** File paths inside the sandbox mapped to the secret written to each one, given as a secret ID or name/<exact name>. */
          fileFromSecret?: Record<string, string>;
          [key: string]: unknown;
        };
        /** Block until the Xcode build sandbox is ready instead of returning it in the creating state. Without it, poll the get action until status.state is ready. */
        wait?: boolean;
        /** Return a running instance that already carries the same labels and region instead of creating another one. */
        reuseIfExists?: boolean;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Xcode build sandbox. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
      };
    };
    /** Terminate a Android emulator and stop its billing. Unsaved state on it is lost. Deleting an instance that already ended succeeds. */
    "limrun.delete_android_instance": {
      input: {
        /**
         * ID of the Android emulator.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the terminated instance. */
        id: string;
        /** Always true when the request was accepted. */
        deleted: boolean;
      };
    };
    /** Delete an asset and its stored file. Instances can no longer install it by name. */
    "limrun.delete_asset": {
      input: {
        /**
         * ID of the asset, as returned by list_assets.
         * @minLength 1
         */
        assetId: string;
      };
      output: {
        /** ID of the deleted asset. */
        assetId: string;
        /** Always true when the asset was deleted. */
        deleted: boolean;
      };
    };
    /** Terminate a Gradle build sandbox and stop its billing. Unsaved state on it is lost. Deleting an instance that already ended succeeds. */
    "limrun.delete_gradle_instance": {
      input: {
        /**
         * ID of the Gradle build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the terminated instance. */
        id: string;
        /** Always true when the request was accepted. */
        deleted: boolean;
      };
    };
    /** Delete one Gradle workspace snapshot. Instances created with its key afterwards start clean. */
    "limrun.delete_gradle_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Key of the deleted snapshot. */
        key: string;
        /** Always true when the snapshot was deleted. */
        deleted: boolean;
      };
    };
    /** Terminate a iOS simulator and stop its billing. Unsaved state on it is lost. Deleting an instance that already ended succeeds. */
    "limrun.delete_ios_instance": {
      input: {
        /**
         * ID of the iOS simulator.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the terminated instance. */
        id: string;
        /** Always true when the request was accepted. */
        deleted: boolean;
      };
    };
    /** Delete one iOS simulator snapshot. Instances created with its key afterwards start clean. */
    "limrun.delete_ios_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Key of the deleted snapshot. */
        key: string;
        /** Always true when the snapshot was deleted. */
        deleted: boolean;
      };
    };
    /** Terminate a macOS virtual machine and stop its billing. Unsaved state on it is lost. Deleting an instance that already ended succeeds. */
    "limrun.delete_macos_instance": {
      input: {
        /**
         * ID of the macOS virtual machine.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the terminated instance. */
        id: string;
        /** Always true when the request was accepted. */
        deleted: boolean;
      };
    };
    /** Delete a secret and every version of its value. Instances that reference it can no longer start with it. */
    "limrun.delete_secret": {
      input: {
        /**
         * ID of the secret, starting with secret_.
         * @minLength 1
         */
        secretId: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** ID of the deleted secret. */
        secretId: string;
        /** Always true when the secret was deleted. */
        deleted: boolean;
      };
    };
    /** Terminate a Xcode build sandbox and stop its billing. Unsaved state on it is lost. Deleting an instance that already ended succeeds. */
    "limrun.delete_xcode_instance": {
      input: {
        /**
         * ID of the Xcode build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the terminated instance. */
        id: string;
        /** Always true when the request was accepted. */
        deleted: boolean;
      };
    };
    /** Delete one Xcode workspace snapshot. Instances created with its key afterwards start clean. */
    "limrun.delete_xcode_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Key of the deleted snapshot. */
        key: string;
        /** Always true when the snapshot was deleted. */
        deleted: boolean;
      };
    };
    /** Get one Android emulator with its current state, endpoints and version tag. Use it to poll a new instance until it is ready. */
    "limrun.get_android_instance": {
      input: {
        /**
         * ID of the Android emulator.
         * @minLength 1
         */
        id: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Android emulator. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Version of the running instance, to pass as ifMatch when updating it. Null once the instance has terminated. */
        etag: string | null;
      };
    };
    /** Get one asset by ID, optionally with signed URLs to download or replace its file. */
    "limrun.get_asset": {
      input: {
        /**
         * ID of the asset, as returned by list_assets.
         * @minLength 1
         */
        assetId: string;
        /** Add a short-lived signed download URL. */
        includeDownloadUrl?: boolean;
        /** Add a short-lived signed upload URL. */
        includeUploadUrl?: boolean;
      };
      output: {
        /** An app archive, keychain or machine image held in the organization's asset storage. */
        asset: {
          /** Asset ID. */
          id: string;
          /** Lookup name, unique in the organization. Instances reference assets by this name. */
          name: string;
          /** Asset kind: App, Keychain or MacOSSnapshot. */
          kind: string;
          /** Human-readable name. */
          displayName?: string;
          /** Platform the asset targets: ios, android, xcode or macos. */
          platform?: string;
          /** MD5 of the stored file; absent until bytes have been uploaded. */
          md5?: string;
          /** Stored file size in bytes. */
          sizeBytes?: number;
          /** When the asset is deleted, if it has a time to live. */
          expiresAt?: string;
          /** Short-lived signed URL to download the file, when requested. */
          signedDownloadUrl?: string;
          /** Short-lived signed URL that accepts the file with an HTTP PUT, when requested. */
          signedUploadUrl?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get fresh signed URLs for replacing an asset's file and its icon, plus the MD5 of the file currently stored. */
    "limrun.get_asset_upload_urls": {
      input: {
        /**
         * ID of the asset, as returned by list_assets.
         * @minLength 1
         */
        assetId: string;
      };
      output: {
        /** Signed URLs for the asset. */
        uploadUrls: {
          /** URL that accepts the file with an HTTP PUT. */
          signedUploadUrl: string;
          /** URL that accepts a PNG icon with an HTTP PUT and Content-Type image/png. */
          signedIconUploadUrl: string;
          /** MD5 of the stored file; absent when nothing has been uploaded. */
          md5?: string;
          /** Signed URL of the current icon, when the key may read the asset. */
          iconUrl?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get one Gradle build sandbox with its current state, endpoints and version tag. Use it to poll a new instance until it is ready. */
    "limrun.get_gradle_instance": {
      input: {
        /**
         * ID of the Gradle build sandbox.
         * @minLength 1
         */
        id: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Gradle build sandbox. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Version of the running instance, to pass as ifMatch when updating it. Null once the instance has terminated. */
        etag: string | null;
      };
    };
    /** Read how a Gradle build sandbox's workspace snapshot is doing: which key was restored at start and whether the save at termination has been requested or published. */
    "limrun.get_gradle_instance_snapshot": {
      input: {
        /**
         * ID of the Gradle build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Snapshot restore and save state of the sandbox, including the key it will save under. */
        snapshot: Record<string, unknown>;
      };
    };
    /** Get one Gradle workspace snapshot by key, with its size and when it was saved. */
    "limrun.get_gradle_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** One Gradle workspace snapshot. */
        snapshot: {
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Show which organization the API key belongs to, the permissions it holds and when it expires. Use it to confirm the account before creating billable instances. */
    "limrun.get_identity": {
      input: Record<string, never>;
      output: {
        /** The caller's identity. */
        identity: {
          /** Kind of principal the key represents, such as organization. */
          type: string;
          /** ID of the API key in use. */
          credentialId?: string;
          /** Organization the key belongs to. */
          organization?: {
            /** Organization ID. */
            id?: string;
            /** Organization name. */
            displayName?: string;
            [key: string]: unknown;
          };
          /** Permissions the key holds. */
          permissions?: Array<string>;
          /** When the key expires. */
          expiresAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get one iOS simulator with its current state, endpoints and version tag. Use it to poll a new instance until it is ready. */
    "limrun.get_ios_instance": {
      input: {
        /**
         * ID of the iOS simulator.
         * @minLength 1
         */
        id: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The iOS simulator. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Version of the running instance, to pass as ifMatch when updating it. Null once the instance has terminated. */
        etag: string | null;
      };
    };
    /** Get one iOS simulator snapshot by key, with its size and when it was saved. */
    "limrun.get_ios_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** One iOS simulator snapshot. */
        snapshot: {
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get one macOS virtual machine with its current state, endpoints and version tag. Use it to poll a new instance until it is ready. */
    "limrun.get_macos_instance": {
      input: {
        /**
         * ID of the macOS virtual machine.
         * @minLength 1
         */
        id: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The macOS virtual machine. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Version of the running instance, to pass as ifMatch when updating it. Null once the instance has terminated. */
        etag: string | null;
      };
    };
    /** Register an asset name, or return the asset already registered under it, together with signed URLs. Send the file to signedUploadUrl with an HTTP PUT and Content-Type application/octet-stream; compare md5 first to skip an unchanged file. Use upload_asset instead to upload a file from a public URL. */
    "limrun.get_or_create_asset": {
      input: {
        /**
         * Lookup name for the asset, such as releases/app.tar.gz.
         * @minLength 1
         */
        name: string;
        /** What the asset is. Defaults to App. */
        kind?: "App" | "Keychain";
        /** Platform the asset targets. */
        platform?: "ios" | "android" | "xcode" | "macos";
        /**
         * Human-readable name shown in the console.
         * @minLength 1
         */
        displayName?: string;
        /**
         * Bundle or package identifier of the app, such as com.example.app.
         * @minLength 1
         */
        bundleIdentifier?: string;
        /**
         * Marketing version of the app, such as 2.4.0.
         * @minLength 1
         */
        shortVersion?: string;
        /**
         * Build number of the app.
         * @minLength 1
         */
        buildVersion?: string;
        /**
         * Deeplink to open after the app is installed.
         * @minLength 1
         */
        deeplink?: string;
        /**
         * How long to keep the asset, as a duration such as 24h. Omit to keep it until deleted.
         * @minLength 1
         */
        ttl?: string;
      };
      output: {
        /** An app archive, keychain or machine image held in the organization's asset storage. */
        asset: {
          /** Asset ID. */
          id: string;
          /** Lookup name, unique in the organization. Instances reference assets by this name. */
          name: string;
          /** Asset kind: App, Keychain or MacOSSnapshot. */
          kind: string;
          /** Human-readable name. */
          displayName?: string;
          /** Platform the asset targets: ios, android, xcode or macos. */
          platform?: string;
          /** MD5 of the stored file; absent until bytes have been uploaded. */
          md5?: string;
          /** Stored file size in bytes. */
          sizeBytes?: number;
          /** When the asset is deleted, if it has a time to live. */
          expiresAt?: string;
          /** Short-lived signed URL to download the file, when requested. */
          signedDownloadUrl?: string;
          /** Short-lived signed URL that accepts the file with an HTTP PUT, when requested. */
          signedUploadUrl?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get one secret's name, type, metadata and state by ID. The value is never returned. */
    "limrun.get_secret": {
      input: {
        /**
         * ID of the secret, starting with secret_.
         * @minLength 1
         */
        secretId: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** A secret container. Its value is never returned. */
        secret: {
          /** Secret ID. */
          id: string;
          /** Name, unique in the organization. Instances reference it as name/<name>. */
          name: string;
          /** Caller-defined type label. */
          type: string;
          /** Organization that owns the secret. */
          organizationId: string;
          /** Caller-defined descriptive metadata. */
          metadata: Record<string, unknown>;
          /** Lifecycle state: pending, ready or deleting. */
          state: string;
          /** Jurisdiction the value is stored in. */
          storageLocation: string;
          /** When the secret was created. */
          createdAt: string;
          [key: string]: unknown;
        };
      };
    };
    /** Report the organization's usage over a period: instance counts, runtime and billed minutes, credits and cost, per platform and region, as a time series with totals. At least one time bound is required. */
    "limrun.get_usage_analytics": {
      input: {
        /**
         * Include instances started at or after this RFC 3339 time.
         * @format date-time
         */
        from?: string;
        /**
         * Include instances started before this RFC 3339 time.
         * @format date-time
         */
        to?: string;
        /** Bounds on when instances started, as RFC 3339 timestamps. Both bounds are inclusive. */
        startedAt?: {
          /**
           * Earliest time to include.
           * @format date-time
           */
          gte?: string;
          /**
           * Latest time to include.
           * @format date-time
           */
          lte?: string;
        };
        /** Bounds on when instances terminated, as RFC 3339 timestamps. Both bounds are inclusive. */
        stoppedAt?: {
          /**
           * Earliest time to include.
           * @format date-time
           */
          gte?: string;
          /**
           * Latest time to include.
           * @format date-time
           */
          lte?: string;
        };
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labels?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * IANA timezone used to group time buckets. Defaults to America/Los_Angeles.
         * @minLength 1
         */
        timezone?: string;
        /** Width of each time bucket in the series. */
        bucket?: "minute" | "hour" | "day" | "week";
      };
      output: {
        /** Usage for the period. */
        analytics: {
          /** When the figures were computed. */
          asOf: string;
          /** One entry per time bucket, with usage keyed by platform and then by region. */
          series: Array<{
            /** Start of the bucket. */
            timestamp?: string;
            [key: string]: unknown;
          }>;
          /** Totals for the whole period, keyed by platform and then by region. */
          summary?: Record<string, unknown>;
          [key: string]: unknown;
        };
      };
    };
    /** Get one Xcode build sandbox with its current state, endpoints and version tag. Use it to poll a new instance until it is ready. */
    "limrun.get_xcode_instance": {
      input: {
        /**
         * ID of the Xcode build sandbox.
         * @minLength 1
         */
        id: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** The Xcode build sandbox. */
        instance: {
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        };
        /** Version of the running instance, to pass as ifMatch when updating it. Null once the instance has terminated. */
        etag: string | null;
      };
    };
    /** Get one Xcode workspace snapshot by key, with its size and when it was saved. */
    "limrun.get_xcode_snapshot": {
      input: {
        /**
         * Snapshot key.
         * @minLength 1
         */
        key: string;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** One Xcode workspace snapshot. */
        snapshot: {
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        };
      };
    };
    /** List the organization's Android emulators, including terminated ones unless a state filter excludes them. */
    "limrun.list_android_instances": {
      input: {
        /**
         * Only instances in this lifecycle state, such as ready or terminated. Separate several states with commas.
         * @minLength 1
         */
        state?: string;
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labelSelector?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * Maximum number of instances to return. Defaults to 50.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Instance ID to continue after: pass the last ID of the previous page.
         * @minLength 1
         */
        startingAfter?: string;
        /**
         * Instance ID to page backwards from: pass the first ID of the current page.
         * @minLength 1
         */
        endingBefore?: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** Matching Android emulators. */
        instances: Array<{
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List what an Android emulator session recorded: screen recordings, app logs, input event logs and similar captures, each with a download link. Artifacts remain available after the instance terminates. */
    "limrun.list_android_session_artifacts": {
      input: {
        /**
         * ID of the Android emulator.
         * @minLength 1
         */
        id: string;
        /** Only artifacts of this kind. */
        kind?: "recording" | "appLog" | "eventLog" | "networkLog" | "performance";
      };
      output: {
        /** Recorded artifacts. */
        artifacts: Array<{
          /** Artifact ID. */
          id: string;
          /** Artifact kind: recording, appLog, eventLog, networkLog or performance. */
          kind: string;
          /** Short-lived signed URL to download the artifact. */
          downloadUrl: string;
          /** App the artifact belongs to, for app logs and performance captures. */
          bundleId?: string;
          /** When capture started. */
          startedAt?: string;
          /** When capture stopped. */
          stoppedAt?: string;
          /** When the artifact is deleted. */
          expiresAt?: string;
          /** Artifact size in bytes. */
          sizeBytes?: number;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the app archives, keychains and machine images in the organization's asset storage. Asset names are what instances take in spec.initialAssets. */
    "limrun.list_assets": {
      input: {
        /**
         * Only the asset with exactly this name.
         * @minLength 1
         */
        nameFilter?: string;
        /**
         * Only assets whose name starts with this prefix.
         * @minLength 1
         */
        namePrefixFilter?: string;
        /** Only assets of this kind. */
        kindFilter?: "App" | "Keychain" | "MacOSSnapshot";
        /** Also list the shared apps Limrun publishes, such as Expo Go builds under appstore/. */
        includeAppStore?: boolean;
        /** Add a short-lived signed download URL to every asset. */
        includeDownloadUrl?: boolean;
        /** Add a short-lived signed upload URL to every asset. */
        includeUploadUrl?: boolean;
        /**
         * Maximum number of assets to return. Defaults to 50.
         * @exclusiveMinimum 0
         */
        limit?: number;
      };
      output: {
        /** Matching assets. */
        assets: Array<{
          /** Asset ID. */
          id: string;
          /** Lookup name, unique in the organization. Instances reference assets by this name. */
          name: string;
          /** Asset kind: App, Keychain or MacOSSnapshot. */
          kind: string;
          /** Human-readable name. */
          displayName?: string;
          /** Platform the asset targets: ios, android, xcode or macos. */
          platform?: string;
          /** MD5 of the stored file; absent until bytes have been uploaded. */
          md5?: string;
          /** Stored file size in bytes. */
          sizeBytes?: number;
          /** When the asset is deleted, if it has a time to live. */
          expiresAt?: string;
          /** Short-lived signed URL to download the file, when requested. */
          signedDownloadUrl?: string;
          /** Short-lived signed URL that accepts the file with an HTTP PUT, when requested. */
          signedUploadUrl?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the Gradle builds a Gradle build sandbox recorded, with status, timing and a download link for each log. Records remain after the sandbox terminates. */
    "limrun.list_gradle_build_logs": {
      input: {
        /**
         * ID of the Gradle build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Build records, each with a log download link. */
        buildLogs: Array<{
          /** Build ID. */
          id: string;
          /** Build outcome, such as succeeded or failed. */
          status: string;
          /** Short-lived signed URL to download the full log. */
          downloadUrl: string;
          /** Exit code of the build command. */
          exitCode?: number;
          /** When the build started. */
          startedAt?: string;
          /** When the build finished. */
          finishedAt?: string;
          /** Build duration in milliseconds. */
          buildDurationMs?: number;
          /** Failure summary, when the build failed. */
          error?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's Gradle build sandboxes, including terminated ones unless a state filter excludes them. */
    "limrun.list_gradle_instances": {
      input: {
        /**
         * Only instances in this lifecycle state, such as ready or terminated. Separate several states with commas.
         * @minLength 1
         */
        state?: string;
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labelSelector?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * Maximum number of instances to return. Defaults to 50.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Instance ID to continue after: pass the last ID of the previous page.
         * @minLength 1
         */
        startingAfter?: string;
        /**
         * Instance ID to page backwards from: pass the first ID of the current page.
         * @minLength 1
         */
        endingBefore?: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** Matching Gradle build sandboxes. */
        instances: Array<{
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's Gradle workspace snapshots. Each holds the saved workspace of a Gradle build sandbox and is restored by passing its key when creating an instance. */
    "limrun.list_gradle_snapshots": {
      input: {
        /**
         * Only snapshots whose key starts with this prefix.
         * @minLength 1
         */
        prefix?: string;
        /**
         * Maximum number of snapshots to return. Defaults to 25.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Number of snapshots to skip: pass nextOffset from the previous page.
         * @minimum 0
         */
        offset?: number;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Matching snapshots. */
        snapshots: Array<{
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        }>;
        /** Offset of the next page; absent on the last page. */
        nextOffset?: number;
        [key: string]: unknown;
      };
    };
    /** Report usage instance by instance over a period: the runtime, billed minutes, credits, cost, platform, region and labels of every billed instance. At least one time bound is required. */
    "limrun.list_instance_usage": {
      input: {
        /**
         * Include instances started at or after this RFC 3339 time.
         * @format date-time
         */
        from?: string;
        /**
         * Include instances started before this RFC 3339 time.
         * @format date-time
         */
        to?: string;
        /** Bounds on when instances started, as RFC 3339 timestamps. Both bounds are inclusive. */
        startedAt?: {
          /**
           * Earliest time to include.
           * @format date-time
           */
          gte?: string;
          /**
           * Latest time to include.
           * @format date-time
           */
          lte?: string;
        };
        /** Bounds on when instances terminated, as RFC 3339 timestamps. Both bounds are inclusive. */
        stoppedAt?: {
          /**
           * Earliest time to include.
           * @format date-time
           */
          gte?: string;
          /**
           * Latest time to include.
           * @format date-time
           */
          lte?: string;
        };
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labels?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * IANA timezone used to group time buckets. Defaults to America/Los_Angeles.
         * @minLength 1
         */
        timezone?: string;
      };
      output: {
        /** Per-instance usage for the period. */
        analytics: {
          /** When the figures were computed. */
          asOf: string;
          /** One entry per minute in which instances were billed. */
          series: Array<{
            /** Start of the bucket. */
            timestamp?: string;
            /** Usage of each instance. */
            instances?: Array<Record<string, unknown>>;
            [key: string]: unknown;
          }>;
          [key: string]: unknown;
        };
      };
    };
    /** List the organization's iOS simulators, including terminated ones unless a state filter excludes them. */
    "limrun.list_ios_instances": {
      input: {
        /**
         * Only instances in this lifecycle state, such as ready or terminated. Separate several states with commas.
         * @minLength 1
         */
        state?: string;
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labelSelector?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * Maximum number of instances to return. Defaults to 50.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Instance ID to continue after: pass the last ID of the previous page.
         * @minLength 1
         */
        startingAfter?: string;
        /**
         * Instance ID to page backwards from: pass the first ID of the current page.
         * @minLength 1
         */
        endingBefore?: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** Matching iOS simulators. */
        instances: Array<{
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List what an iOS simulator session recorded: screen recordings, app logs, input event logs and similar captures, each with a download link. Artifacts remain available after the instance terminates. */
    "limrun.list_ios_session_artifacts": {
      input: {
        /**
         * ID of the iOS simulator.
         * @minLength 1
         */
        id: string;
        /** Only artifacts of this kind. */
        kind?: "recording" | "appLog" | "eventLog" | "networkLog" | "performance";
      };
      output: {
        /** Recorded artifacts. */
        artifacts: Array<{
          /** Artifact ID. */
          id: string;
          /** Artifact kind: recording, appLog, eventLog, networkLog or performance. */
          kind: string;
          /** Short-lived signed URL to download the artifact. */
          downloadUrl: string;
          /** App the artifact belongs to, for app logs and performance captures. */
          bundleId?: string;
          /** When capture started. */
          startedAt?: string;
          /** When capture stopped. */
          stoppedAt?: string;
          /** When the artifact is deleted. */
          expiresAt?: string;
          /** Artifact size in bytes. */
          sizeBytes?: number;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's iOS simulator snapshots. Each holds installed apps, their data, the keychain and privacy permissions of a simulator and is restored by passing its key when creating an instance. */
    "limrun.list_ios_snapshots": {
      input: {
        /**
         * Only snapshots whose key starts with this prefix.
         * @minLength 1
         */
        prefix?: string;
        /**
         * Maximum number of snapshots to return. Defaults to 25.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Number of snapshots to skip: pass nextOffset from the previous page.
         * @minimum 0
         */
        offset?: number;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Matching snapshots. */
        snapshots: Array<{
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        }>;
        /** Offset of the next page; absent on the last page. */
        nextOffset?: number;
        [key: string]: unknown;
      };
    };
    /** List the organization's macOS virtual machines, including terminated ones unless a state filter excludes them. */
    "limrun.list_macos_instances": {
      input: {
        /**
         * Only instances in this lifecycle state, such as ready or terminated. Separate several states with commas.
         * @minLength 1
         */
        state?: string;
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labelSelector?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * Maximum number of instances to return. Defaults to 50.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Instance ID to continue after: pass the last ID of the previous page.
         * @minLength 1
         */
        startingAfter?: string;
        /**
         * Instance ID to page backwards from: pass the first ID of the current page.
         * @minLength 1
         */
        endingBefore?: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** Matching macOS virtual machines. */
        instances: Array<{
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's secrets with their names, types and metadata. Values are never included. */
    "limrun.list_secrets": {
      input: {
        /**
         * Only the secret with exactly this name.
         * @minLength 1
         */
        nameFilter?: string;
        /**
         * Maximum number of secrets to return.
         * @exclusiveMinimum 0
         */
        limit?: number;
        /**
         * Number of secrets to skip.
         * @minimum 0
         */
        offset?: number;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Matching secrets. */
        secrets: Array<{
          /** Secret ID. */
          id: string;
          /** Name, unique in the organization. Instances reference it as name/<name>. */
          name: string;
          /** Caller-defined type label. */
          type: string;
          /** Organization that owns the secret. */
          organizationId: string;
          /** Caller-defined descriptive metadata. */
          metadata: Record<string, unknown>;
          /** Lifecycle state: pending, ready or deleting. */
          state: string;
          /** Jurisdiction the value is stored in. */
          storageLocation: string;
          /** When the secret was created. */
          createdAt: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List the Bazel invocations an Xcode build sandbox recorded, with status, timing and download links for each log and its metadata. */
    "limrun.list_xcode_bazel_build_logs": {
      input: {
        /**
         * ID of the Xcode build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Build records, each with a log download link. */
        buildLogs: Array<{
          /** Build ID. */
          id: string;
          /** Build outcome, such as succeeded or failed. */
          status: string;
          /** Short-lived signed URL to download the full log. */
          downloadUrl: string;
          /** Exit code of the build command. */
          exitCode?: number;
          /** When the build started. */
          startedAt?: string;
          /** When the build finished. */
          finishedAt?: string;
          /** Build duration in milliseconds. */
          buildDurationMs?: number;
          /** Failure summary, when the build failed. */
          error?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the xcodebuild runs an Xcode build sandbox recorded, with status, timing and a download link for each log. Records remain after the sandbox terminates. */
    "limrun.list_xcode_build_logs": {
      input: {
        /**
         * ID of the Xcode build sandbox.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** Build records, each with a log download link. */
        buildLogs: Array<{
          /** Build ID. */
          id: string;
          /** Build outcome, such as succeeded or failed. */
          status: string;
          /** Short-lived signed URL to download the full log. */
          downloadUrl: string;
          /** Exit code of the build command. */
          exitCode?: number;
          /** When the build started. */
          startedAt?: string;
          /** When the build finished. */
          finishedAt?: string;
          /** Build duration in milliseconds. */
          buildDurationMs?: number;
          /** Failure summary, when the build failed. */
          error?: string;
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's Xcode build sandboxes, including terminated ones unless a state filter excludes them. */
    "limrun.list_xcode_instances": {
      input: {
        /**
         * Only instances in this lifecycle state, such as ready or terminated. Separate several states with commas.
         * @minLength 1
         */
        state?: string;
        /**
         * Only instances whose labels match, such as env=prod,team=mobile.
         * @minLength 1
         */
        labelSelector?: string;
        /**
         * Only instances in this region.
         * @minLength 1
         */
        region?: string;
        /**
         * Maximum number of instances to return. Defaults to 50.
         * @minimum 1
         * @maximum 500
         */
        limit?: number;
        /**
         * Instance ID to continue after: pass the last ID of the previous page.
         * @minLength 1
         */
        startingAfter?: string;
        /**
         * Instance ID to page backwards from: pass the first ID of the current page.
         * @minLength 1
         */
        endingBefore?: string;
        /** Return the instance's own bearer credentials (status.token, status.streamToken and status.signedStreamUrl). They grant control of the instance to whoever holds them, so they are left out unless this is true. */
        includeCredentials?: boolean;
      };
      output: {
        /** Matching Xcode build sandboxes. */
        instances: Array<{
          /** Identity and bookkeeping. */
          metadata: {
            /** Instance ID. */
            id?: string;
            /** Grouping name that named-instance permissions match. */
            name?: string;
            /** Human-readable name. */
            displayName?: string;
            /** Organization that owns and is billed for the instance. */
            organizationId?: string;
            /** Labels on the instance. */
            labels?: Record<string, string> | null;
            /** When the instance was created, as an RFC 3339 timestamp. */
            createdAt?: string;
            /** When the instance terminated; present only once it has. */
            terminatedAt?: string;
            [key: string]: unknown;
          };
          /** Requested configuration, with the timeouts and region the scheduler settled on. */
          spec: {
            /** Region the instance runs in. */
            region?: string;
            /** Idle period after which the instance terminates. */
            inactivityTimeout?: string;
            /** Lifetime after which the instance terminates regardless of activity. */
            hardTimeout?: string;
            [key: string]: unknown;
          };
          /** Observed state and the endpoints of the running instance. */
          status: {
            /** Lifecycle state: unknown, creating, assigned, ready, terminating or terminated. */
            state?: string;
            /** Why the instance failed, when it did. */
            errorMessage?: string;
            /** Why the instance ended: UserRequested, InactivityTimeout, HardTimeout or Unknown. */
            terminationReason?: string;
            /** Base URL of the instance's own control endpoint, usable with the instance token. */
            apiUrl?: string;
            /** URL of the instance's own MCP server, usable with the instance token. */
            mcpUrl?: string;
            [key: string]: unknown;
          };
          [key: string]: unknown;
        }>;
      };
    };
    /** List the organization's Xcode workspace snapshots. Each holds the saved workspace of an Xcode build sandbox and is restored by passing its key when creating an instance. */
    "limrun.list_xcode_snapshots": {
      input: {
        /**
         * Only snapshots whose key starts with this prefix.
         * @minLength 1
         */
        prefix?: string;
        /**
         * Maximum number of snapshots to return. Defaults to 25.
         * @minimum 1
         * @maximum 100
         */
        limit?: number;
        /**
         * Number of snapshots to skip: pass nextOffset from the previous page.
         * @minimum 0
         */
        offset?: number;
        /**
         * Organization to act in. Defaults to the organization the API key belongs to.
         * @minLength 1
         * @pattern \S
         */
        organizationId?: string;
      };
      output: {
        /** Matching snapshots. */
        snapshots: Array<{
          /** Organization-wide key the snapshot is saved under. */
          key: string;
          /** When the snapshot was last saved. */
          publishedAt?: string;
          /** Size of the stored archive in bytes. */
          archiveSizeBytes?: number;
          /** When the snapshot is deleted. */
          expiresAt?: string;
          [key: string]: unknown;
        }>;
        /** Offset of the next page; absent on the last page. */
        nextOffset?: number;
        [key: string]: unknown;
      };
    };
    /** Revoke an access token before it expires, by the ID returned when it was minted. */
    "limrun.revoke_access_token": {
      input: {
        /**
         * ID of the token to revoke.
         * @minLength 1
         */
        id: string;
      };
      output: {
        /** ID of the revoked token. */
        id: string;
        /** Always true when the token was revoked. */
        revoked: boolean;
      };
    };
    /** Write a new value to a secret, replacing the current one for instances created afterwards. The value goes straight to secret storage and cannot be read back through this provider. */
    "limrun.set_secret_value": {
      input: {
        /**
         * ID of the secret, starting with secret_.
         * @minLength 1
         */
        secretId: string;
        /**
         * The secret value, up to 64 KiB of UTF-8 text.
         * @minLength 1
         */
        secretValue: string;
      };
      output: {
        /** ID of the secret. */
        secretId: string;
        /** Always true when the value was stored. */
        written: boolean;
      };
    };
    /** Change the labels or delegated permissions of a running Android emulator. Labels are replaced as a whole, so send every label that should remain. */
    "limrun.update_android_instance": {
      input: {
        /**
         * ID of the Android emulator.
         * @minLength 1
         */
        id: string;
        /** Metadata to replace. */
        metadata?: {
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration that can change while the instance runs. */
        spec?: {
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
        };
        /**
         * Version tag from the get action. The update is refused if the instance changed since. Omit it to apply the change to the current version.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /** ID of the updated instance. */
        id: string;
        /** Always true when the update was applied. */
        updated: boolean;
      };
    };
    /** Edit an asset's descriptive details or time to live. The lookup name cannot be changed. */
    "limrun.update_asset": {
      input: {
        /**
         * ID of the asset, as returned by list_assets.
         * @minLength 1
         */
        assetId: string;
        /**
         * Human-readable name shown in the console.
         * @minLength 1
         */
        displayName?: string;
        /**
         * Bundle or package identifier of the app, such as com.example.app.
         * @minLength 1
         */
        bundleIdentifier?: string;
        /**
         * Marketing version of the app, such as 2.4.0.
         * @minLength 1
         */
        shortVersion?: string;
        /**
         * Build number of the app.
         * @minLength 1
         */
        buildVersion?: string;
        /**
         * Deeplink to open after the app is installed.
         * @minLength 1
         */
        deeplink?: string;
        /**
         * How long to keep the asset, as a duration such as 24h. Omit to keep it until deleted.
         * @minLength 1
         */
        ttl?: string;
        /**
         * SDK version the app targets.
         * @minLength 1
         */
        targetSdk?: string;
      };
      output: {
        /** ID of the edited asset. */
        assetId: string;
        /** Always true when the edit was applied. */
        updated: boolean;
      };
    };
    /** Change the labels or delegated permissions of a running Gradle build sandbox. Labels are replaced as a whole, so send every label that should remain. */
    "limrun.update_gradle_instance": {
      input: {
        /**
         * ID of the Gradle build sandbox.
         * @minLength 1
         */
        id: string;
        /** Metadata to replace. */
        metadata?: {
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration that can change while the instance runs. */
        spec?: {
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /** File paths inside the sandbox mapped to the secret written to each one, given as a secret ID or name/<exact name>. */
          fileFromSecret?: Record<string, string>;
        };
        /**
         * Version tag from the get action. The update is refused if the instance changed since. Omit it to apply the change to the current version.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /** ID of the updated instance. */
        id: string;
        /** Always true when the update was applied. */
        updated: boolean;
      };
    };
    /** Change the labels or delegated permissions of a running iOS simulator. Labels are replaced as a whole, so send every label that should remain. */
    "limrun.update_ios_instance": {
      input: {
        /**
         * ID of the iOS simulator.
         * @minLength 1
         */
        id: string;
        /** Metadata to replace. */
        metadata?: {
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration that can change while the instance runs. */
        spec?: {
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
        };
        /**
         * Version tag from the get action. The update is refused if the instance changed since. Omit it to apply the change to the current version.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /** ID of the updated instance. */
        id: string;
        /** Always true when the update was applied. */
        updated: boolean;
      };
    };
    /** Change the labels or delegated permissions of a running macOS virtual machine. Labels are replaced as a whole, so send every label that should remain. */
    "limrun.update_macos_instance": {
      input: {
        /**
         * ID of the macOS virtual machine.
         * @minLength 1
         */
        id: string;
        /** Metadata to replace. */
        metadata?: {
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration that can change while the instance runs. */
        spec?: {
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
        };
        /**
         * Version tag from the get action. The update is refused if the instance changed since. Omit it to apply the change to the current version.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /** ID of the updated instance. */
        id: string;
        /** Always true when the update was applied. */
        updated: boolean;
      };
    };
    /** Replace a secret's descriptive metadata. The value is not touched. */
    "limrun.update_secret": {
      input: {
        /**
         * ID of the secret, starting with secret_.
         * @minLength 1
         */
        secretId: string;
        /** Metadata to store, replacing what is there. */
        metadata: Record<string, unknown>;
      };
      output: {
        /** A secret container. Its value is never returned. */
        secret: {
          /** Secret ID. */
          id: string;
          /** Name, unique in the organization. Instances reference it as name/<name>. */
          name: string;
          /** Caller-defined type label. */
          type: string;
          /** Organization that owns the secret. */
          organizationId: string;
          /** Caller-defined descriptive metadata. */
          metadata: Record<string, unknown>;
          /** Lifecycle state: pending, ready or deleting. */
          state: string;
          /** Jurisdiction the value is stored in. */
          storageLocation: string;
          /** When the secret was created. */
          createdAt: string;
          [key: string]: unknown;
        };
      };
    };
    /** Change the labels or delegated permissions of a running Xcode build sandbox. Labels are replaced as a whole, so send every label that should remain. */
    "limrun.update_xcode_instance": {
      input: {
        /**
         * ID of the Xcode build sandbox.
         * @minLength 1
         */
        id: string;
        /** Metadata to replace. */
        metadata?: {
          /** Labels as string key-value pairs, used to group instances and to filter lists and usage reports. */
          labels?: Record<string, string>;
        };
        /** Configuration that can change while the instance runs. */
        spec?: {
          /** Permissions delegated to code running inside the instance, such as reading an asset or a secret. */
          role?: {
            /**
             * Permissions in resource:target:action form, for example asset:name/releases/app.zip:read. An empty list grants nothing.
             * @maxItems 100
             */
            permissions?: Array<string>;
          };
          /** Environment variable names mapped to the secret that fills each one, given as a secret ID or name/<exact name>. */
          envFromSecret?: Record<string, string>;
          /** File paths inside the sandbox mapped to the secret written to each one, given as a secret ID or name/<exact name>. */
          fileFromSecret?: Record<string, string>;
        };
        /**
         * Version tag from the get action. The update is refused if the instance changed since. Omit it to apply the change to the current version.
         * @minLength 1
         */
        ifMatch?: string;
      };
      output: {
        /** ID of the updated instance. */
        id: string;
        /** Always true when the update was applied. */
        updated: boolean;
      };
    };
    /** Upload a file from a public URL as an asset, registering the name when it is new and replacing the stored file when it exists. iOS apps must be a zip or tar.gz of a simulator .app folder; Android apps are APKs. */
    "limrun.upload_asset": {
      input: {
        /**
         * Public HTTPS URL of the file to upload.
         * @format uri
         */
        fileUrl: string;
        /**
         * Lookup name for the asset. Defaults to the file name.
         * @minLength 1
         */
        name?: string;
        /** What the asset is. Defaults to App. */
        kind?: "App" | "Keychain";
        /** Platform the asset targets. */
        platform?: "ios" | "android" | "xcode" | "macos";
        /**
         * Human-readable name shown in the console.
         * @minLength 1
         */
        displayName?: string;
        /**
         * Bundle or package identifier of the app, such as com.example.app.
         * @minLength 1
         */
        bundleIdentifier?: string;
        /**
         * Marketing version of the app, such as 2.4.0.
         * @minLength 1
         */
        shortVersion?: string;
        /**
         * Build number of the app.
         * @minLength 1
         */
        buildVersion?: string;
        /**
         * Deeplink to open after the app is installed.
         * @minLength 1
         */
        deeplink?: string;
        /**
         * How long to keep the asset, as a duration such as 24h. Omit to keep it until deleted.
         * @minLength 1
         */
        ttl?: string;
      };
      output: {
        /** The asset the file was stored under. */
        asset: {
          /** Asset ID. */
          id: string;
          /** Lookup name to pass to instances. */
          name: string;
          /** Asset kind. */
          kind: string;
          /** Platform the asset targets. */
          platform?: string;
          /** When the asset is deleted, if it has a time to live. */
          expiresAt?: string;
          [key: string]: unknown;
        };
        /** Number of bytes uploaded. */
        sizeBytes: number;
        /** Always true when the storage accepted the file. */
        uploaded: boolean;
      };
    };
  }
}
