import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Open a web URL or deeplink on an Android emulator. An exp:// URL opens in Expo Go when it is installed. */
    "limrun_mcp.android_open_url": {
      input: {
        /**
         * ID of the Android emulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Web URL or deeplink to open.
         * @minLength 1
         */
        url: string;
      };
      output: {
        /** Confirmation that the URL was opened. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Capture what an Android emulator shows right now: a screenshot and the UI hierarchy as XML, whose node attributes are what android_use selectors match. Call it before interacting. */
    "limrun_mcp.android_screenshot_and_element_tree": {
      input: {
        /**
         * ID of the Android emulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** JSON with the UI hierarchy XML under xml. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Run a list of UI steps on an Android emulator in order: taps, text entry, key presses, scrolling, element lookup and screen recording. Prefer selectors from the UI hierarchy over coordinates. It returns each step's result and a screenshot taken afterwards, so add a wait step when the screen needs time to settle. */
    "limrun_mcp.android_use": {
      input: {
        /**
         * ID of the Android emulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Steps to perform, in order. Call again for longer flows.
         * @minItems 1
         */
        actions: Array<{
          /** The step to perform. tap and setText target a selector or x and y. scrollElement scrolls inside the node its selector matches. findElement reports whether a selector matches without acting. */
          kind: "tap" | "setText" | "pressKey" | "scrollScreen" | "scrollElement" | "findElement" | "openUrl" | "startRecording" | "stopRecording" | "wait";
          /** UI hierarchy selector. Every field given must match the node. Field names are camelCase forms of the XML attributes. */
          selector?: {
            /** The node's resource-id attribute. */
            resourceId?: string;
            /** The node's text attribute. */
            text?: string;
            /** The node's content-desc attribute. */
            contentDesc?: string;
            /** The node's class attribute. */
            className?: string;
            /** The node's package attribute. */
            packageName?: string;
            /** The node's index attribute. */
            index?: number;
            /** The node's clickable attribute. */
            clickable?: boolean;
            /** The node's enabled attribute. */
            enabled?: boolean;
            /** The node's focused attribute. */
            focused?: boolean;
            /** Match any node whose bounds contain this point. */
            boundsContains?: {
              /** X coordinate in pixels. */
              x?: number;
              /** Y coordinate in pixels. */
              y?: number;
            };
          };
          /** X coordinate in pixels, as an alternative target for tap and setText. */
          x?: number;
          /** Y coordinate in pixels, as an alternative target for tap and setText. */
          y?: number;
          /** Text to set, for setText. */
          text?: string;
          /** Key name such as enter, backspace, an arrow key or a letter, for pressKey. */
          key?: string;
          /** Modifier keys to hold, for pressKey. */
          modifiers?: Array<string>;
          /** Direction to scroll, for scrollScreen and scrollElement. */
          direction?: "up" | "down" | "left" | "right";
          /** Distance to scroll. The device picks a default when omitted. */
          amount?: number;
          /**
           * Maximum number of matches to report, for findElement.
           * @exclusiveMinimum 0
           */
          limit?: number;
          /** Web URL or deeplink to open, for openUrl. */
          url?: string;
          /**
           * Recording quality from 5 to 10, for startRecording. Higher is larger.
           * @minimum 5
           * @maximum 10
           */
          quality?: number;
          /**
           * URL to upload the finished recording to with an HTTP PUT, for stopRecording. Without it the recording stays on the device.
           * @format uri
           */
          presignedUrl?: string;
          /**
           * How long to pause in milliseconds, for wait.
           * @minimum 0
           */
          duration?: number;
        }>;
      };
      output: {
        /** One line per step with its outcome. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Create a cloud Android emulator and wait until it is ready. It is billed until it terminates, so delete it when done. */
    "limrun_mcp.create_android_emulator": {
      input: {
        /** Apps to pre-install: asset names from list_apps, or public https URLs of APKs. */
        apps?: Array<string>;
        /**
         * Terminate after this long without interaction, as a duration such as 3m or 1h. Defaults to the organization setting.
         * @minLength 1
         */
        inactivityTimeout?: string;
        /**
         * Unique key for this create. Retrying with the same key returns the same instance instead of creating another, which matters when a create may have timed out.
         * @minLength 1
         */
        idempotencyKey?: string;
        /**
         * Name of a private tunnel the organization runs, so the device can reach services in a private network. Creation fails when the tunnel does not exist or its connector is not running.
         * @minLength 1
         */
        tunnel?: string;
      };
      output: {
        /** ID of the ready instance, to pass to the device actions. */
        instanceId: string;
      };
    };
    /** Create a cloud iOS simulator and wait until it is ready. It is billed until it terminates, so delete it when done. Apps to pre-install must be simulator builds: a zip or tar.gz of the .app folder. */
    "limrun_mcp.create_ios_simulator": {
      input: {
        /** Apps to pre-install: asset names from list_apps, or public https URLs of app archives. */
        apps?: Array<string>;
        /**
         * Terminate after this long without interaction, as a duration such as 3m or 1h. Defaults to the organization setting.
         * @minLength 1
         */
        inactivityTimeout?: string;
        /**
         * Unique key for this create. Retrying with the same key returns the same instance instead of creating another, which matters when a create may have timed out.
         * @minLength 1
         */
        idempotencyKey?: string;
        /**
         * Name of a private tunnel the organization runs, so the device can reach services in a private network. Creation fails when the tunnel does not exist or its connector is not running.
         * @minLength 1
         */
        tunnel?: string;
      };
      output: {
        /** ID of the ready instance, to pass to the device actions. */
        instanceId: string;
      };
    };
    /** Create a cloud macOS virtual machine and wait until it is ready. It is billed until it terminates, so delete it when done. macOS is enabled per organization, and creation fails with a message where it is not. */
    "limrun_mcp.create_macos_instance": {
      input: {
        /**
         * Terminate after this long without interaction, as a duration such as 3m or 1h. Defaults to the organization setting.
         * @minLength 1
         */
        inactivityTimeout?: string;
        /**
         * Unique key for this create. Retrying with the same key returns the same instance instead of creating another, which matters when a create may have timed out.
         * @minLength 1
         */
        idempotencyKey?: string;
        /**
         * Name of a private tunnel the organization runs, so the device can reach services in a private network. Creation fails when the tunnel does not exist or its connector is not running.
         * @minLength 1
         */
        tunnel?: string;
      };
      output: {
        /** ID of the ready instance, to pass to the device actions. */
        instanceId: string;
      };
    };
    /** Terminate an iOS simulator, Android emulator or macOS virtual machine and stop its billing. Anything unsaved on it is lost. */
    "limrun_mcp.delete_instance": {
      input: {
        /**
         * ID of the instance, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** ID of the terminated instance. */
        instanceId: string;
        /** Whether the instance was terminated. */
        deleted: boolean;
      };
    };
    /** Fetch a step-by-step procedure for a task these actions do not cover, such as building an app on a remote Xcode or Gradle sandbox, running Maestro or Detox tests, or minting scoped access tokens. The procedures use the lim CLI or the Limrun SDKs in the caller's own shell. */
    "limrun_mcp.get_agent_skill": {
      input: {
        /** The procedure to fetch. */
        name: "limrun-xcode" | "limrun-gradle" | "limrun-bazel" | "limrun-xcode-bazel" | "limrun-expo-development" | "limrun-maestro-testing" | "limrun-detox-testing" | "limrun-access-tokens";
      };
      output: {
        /** Name of the procedure. */
        name: string;
        /** The procedure as Markdown. */
        content: string;
      };
    };
    /** Get the lifecycle state of one instance, and the error message when it failed. */
    "limrun_mcp.get_instance_status": {
      input: {
        /**
         * ID of the instance, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** Instance ID. */
        instanceId: string;
        /** Lifecycle state, such as creating, ready or terminated. */
        state: string;
        /** Why the instance failed, when it did. */
        errorMessage?: string;
      };
    };
    /** Install an app from the organization's asset storage on a running instance. On iOS and macOS the app is also launched. Upload new builds with the limrun provider's upload_asset first. */
    "limrun_mcp.install_app": {
      input: {
        /**
         * ID of the running instance, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Asset name of the app, as listed by list_apps.
         * @minLength 1
         */
        app: string;
      };
      output: {
        /** Instance the app was installed on. */
        instanceId: string;
        /** Asset name that was installed. */
        app: string;
        /** Bundle or package identifier of the installed app, when known. */
        bundleId?: string;
      };
    };
    /** List the apps installed on an iOS simulator, or launch or terminate one by bundle ID. It does not install apps. */
    "limrun_mcp.ios_app": {
      input: {
        /**
         * ID of the iOS simulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /** The app operation to perform. */
        action: {
          /** listApps needs nothing more; launchApp and terminateApp need a bundleId. */
          kind: "listApps" | "launchApp" | "terminateApp";
          /**
           * Bundle ID of the app, such as com.apple.mobilesafari.
           * @minLength 1
           */
          bundleId?: string;
          /** What to do when the app is already running, for launchApp. */
          mode?: "ForegroundIfRunning" | "RelaunchIfRunning";
        };
      };
      output: {
        /** The installed apps with their bundle IDs, or the outcome of the launch or termination. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Fetch the most recent stdout and stderr lines of an app installed on an iOS simulator. */
    "limrun_mcp.ios_logs": {
      input: {
        /**
         * ID of the iOS simulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Bundle ID of the app.
         * @minLength 1
         */
        bundleId: string;
        /**
         * Number of most recent log lines to return. Defaults to 200.
         * @exclusiveMinimum 0
         */
        lines?: number;
      };
      output: {
        /** The log lines, or a note that the app logged nothing. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Open a URL on an iOS simulator: Safari for web pages, the owning app for deeplinks. The URL must be publicly reachable. An exp:// URL opens in Expo Go, which must have been installed when the simulator was created. */
    "limrun_mcp.ios_open_url": {
      input: {
        /**
         * ID of the iOS simulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Web URL or deeplink to open.
         * @minLength 1
         */
        url: string;
      };
      output: {
        /** Confirmation that the URL was opened. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Capture what an iOS simulator shows right now: a screenshot and the accessibility element tree as JSON, with each element's type, label, frame and tap coordinates. Call it before interacting; the tree may omit some visible elements. */
    "limrun_mcp.ios_screenshot_and_element_tree": {
      input: {
        /**
         * ID of the iOS simulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** The accessibility element tree as a JSON array. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Run a list of UI steps on an iOS simulator in order: taps, typing, key presses, scrolling, orientation, raw touch gestures, screen recording, StoreKit configuration cleanup and app data reset. Prefer selectors from the element tree over coordinates. It returns each step's result but no screenshot, so add a wait step when the screen needs time and then call ios_screenshot_and_element_tree. */
    "limrun_mcp.ios_use": {
      input: {
        /**
         * ID of the iOS simulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Steps to perform, in order. Keep each list short; call again for longer flows.
         * @minItems 1
         */
        actions: Array<(unknown)>;
      };
      output: {
        /** One line per step with its outcome, including data such as device information. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** List the app assets available to install for a platform, including the shared Expo Go builds. The names are what the create actions take in apps and what install_app takes. */
    "limrun_mcp.list_apps": {
      input: {
        /** Platform to list apps for. */
        platform: "ios" | "android";
      };
      output: {
        /** Asset names of installable apps. */
        apps: Array<string>;
      };
    };
    /** List the organization's running iOS simulators, Android emulators and macOS virtual machines with their states. Build sandboxes are not included. */
    "limrun_mcp.list_instances": {
      input: Record<string, never>;
      output: {
        /** Running instances. */
        instances: Array<{
          /** Instance ID; its prefix names the platform. */
          instanceId: string;
          /** Lifecycle state, such as ready. */
          state: string;
        }>;
        /** True when a platform has more than 50 running instances and the list is cut short. */
        truncated: boolean;
      };
    };
    /** List the apps on a macOS virtual machine, or launch or terminate one. It does not install apps. An app launched here has its stdout and stderr available through macos_logs. */
    "limrun_mcp.macos_app": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /** The app operation to perform. */
        action: {
          /** listApps needs nothing more; launchApp needs app; terminateApp needs bundleId. */
          kind: "listApps" | "launchApp" | "terminateApp";
          /**
           * The app to launch, for launchApp: a bundle ID, an app name such as TextEdit, or a path to the .app.
           * @minLength 1
           */
          app?: string;
          /**
           * Bundle ID of the app to terminate, for terminateApp.
           * @minLength 1
           */
          bundleId?: string;
          /** What to do when the app is already running, for launchApp. */
          mode?: "ForegroundIfRunning" | "RelaunchIfRunning";
        };
      };
      output: {
        /** The apps with their bundle IDs, or the outcome of the launch or termination. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Fetch the most recent log lines of an app on a macOS virtual machine: its stdout and stderr when macos_app launched it, and its unified log messages from the past hour. */
    "limrun_mcp.macos_logs": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Bundle ID of the app.
         * @minLength 1
         */
        bundleId: string;
        /**
         * Number of most recent log lines to return. Defaults to 200.
         * @exclusiveMinimum 0
         */
        lines?: number;
      };
      output: {
        /** The log lines. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Open a URL on a macOS virtual machine: Safari for web pages, the owning app for deeplinks. */
    "limrun_mcp.macos_open_url": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Web URL or deeplink to open.
         * @minLength 1
         */
        url: string;
      };
      output: {
        /** Confirmation that the URL was opened. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Run a shell command line on a macOS virtual machine as its logged-in user and return the exit code with stdout and stderr. It can change or delete anything on that machine, but cannot reach beyond it. Each output stream is cut to its last 30000 characters; start long-running servers in the background so the call returns. */
    "limrun_mcp.macos_run": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Shell command line, run with the login shell, such as sw_vers && ls ~/Desktop.
         * @minLength 1
         */
        command: string;
        /**
         * Working directory, relative to the user's home directory. Defaults to the home directory.
         * @minLength 1
         */
        cwd?: string;
        /**
         * Seconds before the command is stopped. Defaults to 300.
         * @minimum 1
         * @maximum 3600
         */
        timeoutSeconds?: number;
      };
      output: {
        /** Exit code of the command. */
        exitCode: number;
        /** Whether the command exited with code 0. */
        succeeded: boolean;
        /** The exit code line followed by the command's stdout and stderr. */
        output: string;
      };
    };
    /** Capture the screen of a macOS virtual machine. macOS exposes no element tree here, so read positions off the screenshot; its pixels are the coordinates macos_use takes. */
    "limrun_mcp.macos_screenshot": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** Empty for this action; the screenshot is in images. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Run a list of mouse and keyboard steps on a macOS virtual machine's screen in order: clicks, typing, shortcuts, scrolling, drags and screen recording. It returns each step's result and a screenshot taken afterwards, so add a wait step when the screen needs time to settle. */
    "limrun_mcp.macos_use": {
      input: {
        /**
         * ID of the macOS virtual machine, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
        /**
         * Steps to perform, in order.
         * @minItems 1
         */
        actions: Array<{
          /** The step to perform. */
          kind: "tap" | "typeText" | "pressKey" | "scroll" | "drag" | "openUrl" | "startRecording" | "stopRecording" | "wait";
          /** X coordinate, for tap, or the point to scroll at. */
          x?: number;
          /** Y coordinate, for tap, or the point to scroll at. */
          y?: number;
          /** Mouse button for tap. Defaults to left. */
          button?: "left" | "right";
          /** Text to type into the focused field, for typeText. */
          text?: string;
          /** Key name such as enter, tab, escape, backspace, up, f5 or a, for pressKey. */
          key?: string;
          /** Modifier keys to hold, for pressKey. Use them for shortcuts, such as command with space. */
          modifiers?: Array<"shift" | "control" | "option" | "command">;
          /** Horizontal scroll in pixels, positive to the right, for scroll. */
          dx?: number;
          /** Vertical scroll in pixels, positive downwards, for scroll. */
          dy?: number;
          /** Start X coordinate, for drag. */
          fromX?: number;
          /** Start Y coordinate, for drag. */
          fromY?: number;
          /** End X coordinate, for drag. */
          toX?: number;
          /** End Y coordinate, for drag. */
          toY?: number;
          /**
           * How long the drag takes in milliseconds.
           * @minimum 0
           */
          durationMs?: number;
          /** URL or deeplink to open, for openUrl. */
          url?: string;
          /**
           * Recording quality from 5 to 10, for startRecording. Higher is larger.
           * @minimum 5
           * @maximum 10
           */
          quality?: number;
          /**
           * URL to upload the finished recording to with an HTTP PUT, for stopRecording. Without it the recording stays on the device.
           * @format uri
           */
          presignedUrl?: string;
          /**
           * How long to pause in milliseconds, for wait.
           * @minimum 0
           */
          duration?: number;
        }>;
      };
      output: {
        /** One line per step with its outcome. */
        text: string;
        /** Screenshots returned by the device, in order. */
        images: Array<{
          /** Image MIME type, image/jpeg or image/png. */
          mimeType: string;
          /** Public URL of the screenshot stored in file transit. */
          transitUrl: string | null;
          /** The image as base64, only when no transit file storage is available to hold it. */
          data: string | null;
        }>;
      };
    };
    /** Get a Limrun console link where a signed-in user can watch and control an iOS simulator or Android emulator live. macOS virtual machines have no live view; use macos_screenshot. */
    "limrun_mcp.stream_device": {
      input: {
        /**
         * ID of the iOS simulator or Android emulator, as returned by its create action or by list_instances.
         * @minLength 1
         */
        instanceId: string;
      };
      output: {
        /** Instance the link opens. */
        instanceId: string;
        /** Console URL of the live view. It requires a Limrun sign-in. */
        consoleUrl: string;
      };
    };
  }
}
