import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Record body measurements for a date. Fails when that date already has an entry. */
    "hevy.create_body_measurement": {
      input: {
        /**
         * The calendar date of the body measurement entry, such as 2024-01-15.
         * @format date
         */
        date: string;
        /** Body weight in kilograms. */
        weight_kg?: number | null;
        /** Lean body mass in kilograms. */
        lean_mass_kg?: number | null;
        /** Body fat percentage. */
        fat_percent?: number | null;
        /** Neck circumference in centimeters. */
        neck_cm?: number | null;
        /** Shoulder circumference in centimeters. */
        shoulder_cm?: number | null;
        /** Chest circumference in centimeters. */
        chest_cm?: number | null;
        /** Left bicep circumference in centimeters. */
        left_bicep_cm?: number | null;
        /** Right bicep circumference in centimeters. */
        right_bicep_cm?: number | null;
        /** Left forearm circumference in centimeters. */
        left_forearm_cm?: number | null;
        /** Right forearm circumference in centimeters. */
        right_forearm_cm?: number | null;
        /** Abdomen circumference in centimeters. */
        abdomen?: number | null;
        /** Waist circumference in centimeters. */
        waist?: number | null;
        /** Hip circumference in centimeters. */
        hips?: number | null;
        /** Left thigh circumference in centimeters. */
        left_thigh?: number | null;
        /** Right thigh circumference in centimeters. */
        right_thigh?: number | null;
        /** Left calf circumference in centimeters. */
        left_calf?: number | null;
        /** Right calf circumference in centimeters. */
        right_calf?: number | null;
      };
      output: {
        /** The date of the created entry. */
        date: string;
      };
    };
    /** Create a custom exercise. Hevy limits the number of custom exercises per account. */
    "hevy.create_exercise_template": {
      input: {
        /** The custom exercise to create. */
        exercise: {
          /**
           * The exercise title.
           * @minLength 1
           */
          title: string;
          /** How sets of this exercise are measured. */
          exercise_type: "weight_reps" | "reps_only" | "bodyweight_reps" | "bodyweight_assisted_reps" | "duration" | "weight_duration" | "distance_duration" | "short_distance_weight";
          /** The equipment the exercise uses. */
          equipment_category: "none" | "barbell" | "dumbbell" | "kettlebell" | "machine" | "plate" | "resistance_band" | "suspension" | "other";
          /** The primary muscle group. */
          muscle_group: "abdominals" | "shoulders" | "biceps" | "triceps" | "forearms" | "quadriceps" | "hamstrings" | "calves" | "glutes" | "abductors" | "adductors" | "lats" | "upper_back" | "traps" | "lower_back" | "chest" | "cardio" | "neck" | "full_body" | "other";
          /** Secondary muscle groups. */
          other_muscles?: Array<"abdominals" | "shoulders" | "biceps" | "triceps" | "forearms" | "quadriceps" | "hamstrings" | "calves" | "glutes" | "abductors" | "adductors" | "lats" | "upper_back" | "traps" | "lower_back" | "chest" | "cardio" | "neck" | "full_body" | "other">;
        };
      };
      output: {
        /** The new exercise template ID. */
        id: string;
      };
    };
    /** Create a workout routine. Hevy limits the number of routines on free accounts. */
    "hevy.create_routine": {
      input: {
        /** The routine to save. Updating a routine replaces its exercises with the given list. */
        routine: {
          /**
           * The routine title.
           * @minLength 1
           */
          title: string;
          /** Routine folder ID, or null for the default My Routines folder. */
          folder_id?: number | null;
          /** Notes for the routine. */
          notes?: string | null;
          /** Planned exercises, in order. */
          exercises: Array<{
            /**
             * The exercise template ID, such as D04AC939.
             * @minLength 1
             */
            exercise_template_id: string;
            /** Superset number shared by exercises performed together, or null. */
            superset_id?: number | null;
            /** Rest time between sets in seconds. */
            rest_seconds?: number | null;
            /** Notes for the exercise. */
            notes?: string | null;
            /** Planned sets, in order. */
            sets: Array<{
              /** The set type. */
              type: "warmup" | "normal" | "failure" | "dropset";
              /** Weight in kilograms. */
              weight_kg?: number | null;
              /** Number of repetitions. */
              reps?: number | null;
              /** Distance in meters. */
              distance_meters?: number | null;
              /** Duration in seconds. */
              duration_seconds?: number | null;
              /** Custom metric, currently steps or floors for stair machine exercises. */
              custom_metric?: number | null;
              /** Target repetition range. */
              rep_range?: {
                /** Lowest target repetition count. */
                start?: number | null;
                /** Highest target repetition count. */
                end?: number | null;
              } | null;
            }>;
          }>;
        };
      };
      output: {
        /** A Hevy routine. */
        routine: {
          /** The routine ID. */
          id: string;
          /** The routine title. */
          title?: string;
          /** The routine folder ID. */
          folder_id?: number | null;
          /** When the routine was last updated. */
          updated_at?: string;
          /** When the routine was created. */
          created_at?: string;
          /** Planned exercises and their sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Create a routine folder. The new folder is placed first and existing folders shift down. */
    "hevy.create_routine_folder": {
      input: {
        /**
         * The folder title.
         * @minLength 1
         */
        title: string;
      };
      output: {
        /** A Hevy routine folder. */
        routine_folder: {
          /** The routine folder ID. */
          id: number;
          /** The folder's position in the folder list. */
          index?: number;
          /** The folder title. */
          title?: string;
          /** When the folder was last updated. */
          updated_at?: string;
          /** When the folder was created. */
          created_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Log a completed workout with its exercises and sets. Weights are always in kilograms. */
    "hevy.create_workout": {
      input: {
        /** The workout to save. */
        workout: {
          /**
           * The workout title.
           * @minLength 1
           */
          title: string;
          /** The workout description. */
          description?: string | null;
          /**
           * When the workout started, as an ISO 8601 timestamp.
           * @format date-time
           */
          start_time: string;
          /**
           * When the workout ended, as an ISO 8601 timestamp.
           * @format date-time
           */
          end_time: string;
          /** Whether the workout is hidden from followers; defaults to false. */
          is_private?: boolean;
          /** Exercises performed, in order. */
          exercises: Array<{
            /**
             * The exercise template ID, such as D04AC939.
             * @minLength 1
             */
            exercise_template_id: string;
            /** Superset number shared by exercises performed together, or null. */
            superset_id?: number | null;
            /** Notes for the exercise. */
            notes?: string | null;
            /** Sets performed, in order. */
            sets: Array<{
              /** The set type. */
              type: "warmup" | "normal" | "failure" | "dropset";
              /** Weight in kilograms. */
              weight_kg?: number | null;
              /** Number of repetitions. */
              reps?: number | null;
              /** Distance in meters. */
              distance_meters?: number | null;
              /** Duration in seconds. */
              duration_seconds?: number | null;
              /** Custom metric, currently steps or floors for stair machine exercises. */
              custom_metric?: number | null;
              /** Rating of perceived exertion: 6, 7, 7.5, 8, 8.5, 9, 9.5, or 10. */
              rpe?: null | 6 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10;
            }>;
          }>;
        };
      };
      output: {
        /** A Hevy workout. */
        workout: {
          /** The workout ID. */
          id: string;
          /** The workout title. */
          title?: string;
          /** The routine this workout was started from. */
          routine_id?: string | null;
          /** The workout description. */
          description?: string | null;
          /** When the workout started. */
          start_time?: string;
          /** When the workout ended. */
          end_time?: string;
          /** When the workout was last updated. */
          updated_at?: string;
          /** When the workout was created. */
          created_at?: string;
          /** Images and videos attached to the workout. */
          media?: Array<Record<string, unknown>>;
          /** Exercises and their logged sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Get the body measurement entry for one date. */
    "hevy.get_body_measurement": {
      input: {
        /**
         * The calendar date of the body measurement entry, such as 2024-01-15.
         * @format date
         */
        date: string;
      };
      output: {
        /** A Hevy body measurement entry. */
        body_measurement: {
          /** The calendar date of the entry. */
          date?: string;
          /** Body weight in kilograms. */
          weight_kg?: number | null;
          /** Lean body mass in kilograms. */
          lean_mass_kg?: number | null;
          /** Body fat percentage. */
          fat_percent?: number | null;
          /** Neck circumference in centimeters. */
          neck_cm?: number | null;
          /** Shoulder circumference in centimeters. */
          shoulder_cm?: number | null;
          /** Chest circumference in centimeters. */
          chest_cm?: number | null;
          /** Left bicep circumference in centimeters. */
          left_bicep_cm?: number | null;
          /** Right bicep circumference in centimeters. */
          right_bicep_cm?: number | null;
          /** Left forearm circumference in centimeters. */
          left_forearm_cm?: number | null;
          /** Right forearm circumference in centimeters. */
          right_forearm_cm?: number | null;
          /** Abdomen circumference in centimeters. */
          abdomen?: number | null;
          /** Waist circumference in centimeters. */
          waist?: number | null;
          /** Hip circumference in centimeters. */
          hips?: number | null;
          /** Left thigh circumference in centimeters. */
          left_thigh?: number | null;
          /** Right thigh circumference in centimeters. */
          right_thigh?: number | null;
          /** Left calf circumference in centimeters. */
          left_calf?: number | null;
          /** Right calf circumference in centimeters. */
          right_calf?: number | null;
          /** Progress picture URL. */
          picture_url?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** List every logged set of one exercise across workouts, optionally within a date range. */
    "hevy.get_exercise_history": {
      input: {
        /**
         * The exercise template ID, such as D04AC939.
         * @minLength 1
         */
        exerciseTemplateId: string;
        /**
         * Only include workouts that started at or after this ISO 8601 timestamp.
         * @format date-time
         */
        startDate?: string;
        /**
         * Only include workouts that started at or before this ISO 8601 timestamp.
         * @format date-time
         */
        endDate?: string;
      };
      output: {
        /** Logged sets of the exercise. */
        exercise_history: Array<{
          /** The workout ID. */
          workout_id?: string;
          /** The workout title. */
          workout_title?: string;
          /** When the workout started. */
          workout_start_time?: string;
          /** When the workout ended. */
          workout_end_time?: string;
          /** The exercise template ID. */
          exercise_template_id?: string;
          /** The set type. */
          set_type?: string;
          /** Weight in kilograms. */
          weight_kg?: number | null;
          /** Number of repetitions. */
          reps?: number | null;
          /** Distance in meters. */
          distance_meters?: number | null;
          /** Duration in seconds. */
          duration_seconds?: number | null;
          /** Rating of perceived exertion. */
          rpe?: number | null;
          /** Custom metric. */
          custom_metric?: number | null;
          [key: string]: unknown;
        }>;
      };
    };
    /** Get one exercise template by ID. */
    "hevy.get_exercise_template": {
      input: {
        /**
         * The exercise template ID, such as D04AC939.
         * @minLength 1
         */
        exerciseTemplateId: string;
      };
      output: {
        /** A Hevy exercise template. */
        exercise_template: {
          /** The exercise template ID. */
          id: string;
          /** The exercise title. */
          title?: string;
          /** How sets of this exercise are measured, such as weight_reps. */
          type?: string;
          /** The primary muscle group. */
          primary_muscle_group?: string;
          /** Secondary muscle groups. */
          secondary_muscle_groups?: Array<string>;
          /** The equipment category. */
          equipment?: string;
          /** Whether the user created this exercise. */
          is_custom?: boolean;
          /** Thumbnail image URL. */
          thumbnail_url?: string | null;
          [key: string]: unknown;
        };
      };
    };
    /** Get one routine with its planned exercises and sets. */
    "hevy.get_routine": {
      input: {
        /**
         * The Hevy routine ID.
         * @minLength 1
         */
        routineId: string;
      };
      output: {
        /** A Hevy routine. */
        routine: {
          /** The routine ID. */
          id: string;
          /** The routine title. */
          title?: string;
          /** The routine folder ID. */
          folder_id?: number | null;
          /** When the routine was last updated. */
          updated_at?: string;
          /** When the routine was created. */
          created_at?: string;
          /** Planned exercises and their sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Get one routine folder by ID. */
    "hevy.get_routine_folder": {
      input: {
        /**
         * The routine folder ID.
         * @exclusiveMinimum 0
         */
        folderId: number;
      };
      output: {
        /** A Hevy routine folder. */
        routine_folder: {
          /** The routine folder ID. */
          id: number;
          /** The folder's position in the folder list. */
          index?: number;
          /** The folder title. */
          title?: string;
          /** When the folder was last updated. */
          updated_at?: string;
          /** When the folder was created. */
          created_at?: string;
          [key: string]: unknown;
        };
      };
    };
    /** Get the Hevy account's profile, preferred units, and Pro subscription status. */
    "hevy.get_user_info": {
      input: Record<string, never>;
      output: {
        /** The authenticated Hevy user. */
        user: {
          /** The user ID. */
          id?: string;
          /** The username. */
          username?: string;
          /** The display name. */
          name?: string;
          /** The public profile URL. */
          url?: string;
          /** Preferred weight unit: kg or lbs. */
          weight_unit?: string;
          /** Preferred distance unit: kilometers or miles. */
          distance_unit?: string;
          /** Whether the user has an active Hevy Pro subscription. */
          is_pro?: boolean;
          [key: string]: unknown;
        };
      };
    };
    /** Get one workout with its exercises, sets, and media. */
    "hevy.get_workout": {
      input: {
        /**
         * The Hevy workout ID.
         * @minLength 1
         */
        workoutId: string;
      };
      output: {
        /** A Hevy workout. */
        workout: {
          /** The workout ID. */
          id: string;
          /** The workout title. */
          title?: string;
          /** The routine this workout was started from. */
          routine_id?: string | null;
          /** The workout description. */
          description?: string | null;
          /** When the workout started. */
          start_time?: string;
          /** When the workout ended. */
          end_time?: string;
          /** When the workout was last updated. */
          updated_at?: string;
          /** When the workout was created. */
          created_at?: string;
          /** Images and videos attached to the workout. */
          media?: Array<Record<string, unknown>>;
          /** Exercises and their logged sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Get the total number of workouts logged on the account. */
    "hevy.get_workout_count": {
      input: Record<string, never>;
      output: {
        /**
         * Total workouts on the account.
         * @minimum 0
         */
        workout_count: number;
      };
    };
    /** List body measurement entries such as weight, body fat, and circumferences. */
    "hevy.list_body_measurements": {
      input: {
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 10, maximum 10.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The body measurements on this page. */
        body_measurements?: Array<{
          /** The calendar date of the entry. */
          date?: string;
          /** Body weight in kilograms. */
          weight_kg?: number | null;
          /** Lean body mass in kilograms. */
          lean_mass_kg?: number | null;
          /** Body fat percentage. */
          fat_percent?: number | null;
          /** Neck circumference in centimeters. */
          neck_cm?: number | null;
          /** Shoulder circumference in centimeters. */
          shoulder_cm?: number | null;
          /** Chest circumference in centimeters. */
          chest_cm?: number | null;
          /** Left bicep circumference in centimeters. */
          left_bicep_cm?: number | null;
          /** Right bicep circumference in centimeters. */
          right_bicep_cm?: number | null;
          /** Left forearm circumference in centimeters. */
          left_forearm_cm?: number | null;
          /** Right forearm circumference in centimeters. */
          right_forearm_cm?: number | null;
          /** Abdomen circumference in centimeters. */
          abdomen?: number | null;
          /** Waist circumference in centimeters. */
          waist?: number | null;
          /** Hip circumference in centimeters. */
          hips?: number | null;
          /** Left thigh circumference in centimeters. */
          left_thigh?: number | null;
          /** Right thigh circumference in centimeters. */
          right_thigh?: number | null;
          /** Left calf circumference in centimeters. */
          left_calf?: number | null;
          /** Right calf circumference in centimeters. */
          right_calf?: number | null;
          /** Progress picture URL. */
          picture_url?: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List built-in and custom exercises available on the account, to find the exercise template IDs workouts and routines need. */
    "hevy.list_exercise_templates": {
      input: {
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 100, maximum 100.
         * @minimum 1
         * @maximum 100
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The exercise templates on this page. */
        exercise_templates?: Array<{
          /** The exercise template ID. */
          id: string;
          /** The exercise title. */
          title?: string;
          /** How sets of this exercise are measured, such as weight_reps. */
          type?: string;
          /** The primary muscle group. */
          primary_muscle_group?: string;
          /** Secondary muscle groups. */
          secondary_muscle_groups?: Array<string>;
          /** The equipment category. */
          equipment?: string;
          /** Whether the user created this exercise. */
          is_custom?: boolean;
          /** Thumbnail image URL. */
          thumbnail_url?: string | null;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List routine folders in display order. */
    "hevy.list_routine_folders": {
      input: {
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 10, maximum 10.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The routine folders on this page. */
        routine_folders?: Array<{
          /** The routine folder ID. */
          id: number;
          /** The folder's position in the folder list. */
          index?: number;
          /** The folder title. */
          title?: string;
          /** When the folder was last updated. */
          updated_at?: string;
          /** When the folder was created. */
          created_at?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List saved workout routines with their planned exercises and sets. */
    "hevy.list_routines": {
      input: {
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 10, maximum 10.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The routines on this page. */
        routines?: Array<{
          /** The routine ID. */
          id: string;
          /** The routine title. */
          title?: string;
          /** The routine folder ID. */
          folder_id?: number | null;
          /** When the routine was last updated. */
          updated_at?: string;
          /** When the routine was created. */
          created_at?: string;
          /** Planned exercises and their sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List workouts updated or deleted since a timestamp, newest first, to keep a local copy of the workout log in sync. */
    "hevy.list_workout_events": {
      input: {
        /**
         * Only return events after this ISO 8601 timestamp; defaults to 1970-01-01T00:00:00Z.
         * @format date-time
         */
        since?: string;
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 10, maximum 10.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The events on this page. */
        events?: Array<{
          /** The event type. */
          type?: "updated" | "deleted";
          /** A Hevy workout. */
          workout?: {
            /** The workout ID. */
            id: string;
            /** The workout title. */
            title?: string;
            /** The routine this workout was started from. */
            routine_id?: string | null;
            /** The workout description. */
            description?: string | null;
            /** When the workout started. */
            start_time?: string;
            /** When the workout ended. */
            end_time?: string;
            /** When the workout was last updated. */
            updated_at?: string;
            /** When the workout was created. */
            created_at?: string;
            /** Images and videos attached to the workout. */
            media?: Array<Record<string, unknown>>;
            /** Exercises and their logged sets. */
            exercises?: Array<Record<string, unknown>>;
            [key: string]: unknown;
          };
          /** The deleted workout ID. */
          id?: string;
          /** When the workout was deleted. */
          deleted_at?: string;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** List logged workouts, newest first, with their exercises and sets. */
    "hevy.list_workouts": {
      input: {
        /**
         * 1-based page number; defaults to 1.
         * @minimum 1
         */
        page?: number;
        /**
         * Items per page; defaults to 10, maximum 10.
         * @minimum 1
         * @maximum 10
         */
        pageSize?: number;
      };
      output: {
        /** The current page number. */
        page?: number;
        /** The total number of pages. */
        page_count?: number;
        /** The workouts on this page. */
        workouts?: Array<{
          /** The workout ID. */
          id: string;
          /** The workout title. */
          title?: string;
          /** The routine this workout was started from. */
          routine_id?: string | null;
          /** The workout description. */
          description?: string | null;
          /** When the workout started. */
          start_time?: string;
          /** When the workout ended. */
          end_time?: string;
          /** When the workout was last updated. */
          updated_at?: string;
          /** When the workout was created. */
          created_at?: string;
          /** Images and videos attached to the workout. */
          media?: Array<Record<string, unknown>>;
          /** Exercises and their logged sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        }>;
        [key: string]: unknown;
      };
    };
    /** Replace the body measurement entry for a date. Omitted measurements are cleared. */
    "hevy.update_body_measurement": {
      input: {
        /**
         * The calendar date of the body measurement entry, such as 2024-01-15.
         * @format date
         */
        date: string;
        /** Body weight in kilograms. */
        weight_kg?: number | null;
        /** Lean body mass in kilograms. */
        lean_mass_kg?: number | null;
        /** Body fat percentage. */
        fat_percent?: number | null;
        /** Neck circumference in centimeters. */
        neck_cm?: number | null;
        /** Shoulder circumference in centimeters. */
        shoulder_cm?: number | null;
        /** Chest circumference in centimeters. */
        chest_cm?: number | null;
        /** Left bicep circumference in centimeters. */
        left_bicep_cm?: number | null;
        /** Right bicep circumference in centimeters. */
        right_bicep_cm?: number | null;
        /** Left forearm circumference in centimeters. */
        left_forearm_cm?: number | null;
        /** Right forearm circumference in centimeters. */
        right_forearm_cm?: number | null;
        /** Abdomen circumference in centimeters. */
        abdomen?: number | null;
        /** Waist circumference in centimeters. */
        waist?: number | null;
        /** Hip circumference in centimeters. */
        hips?: number | null;
        /** Left thigh circumference in centimeters. */
        left_thigh?: number | null;
        /** Right thigh circumference in centimeters. */
        right_thigh?: number | null;
        /** Left calf circumference in centimeters. */
        left_calf?: number | null;
        /** Right calf circumference in centimeters. */
        right_calf?: number | null;
      };
      output: {
        /** The date of the updated entry. */
        date: string;
      };
    };
    /** Replace a routine's title, notes, folder, and planned exercises. */
    "hevy.update_routine": {
      input: {
        /**
         * The Hevy routine ID.
         * @minLength 1
         */
        routineId: string;
        /** The routine to save. Updating a routine replaces its exercises with the given list. */
        routine: {
          /**
           * The routine title.
           * @minLength 1
           */
          title: string;
          /** Routine folder ID, or null for the default My Routines folder. */
          folder_id?: number | null;
          /** Notes for the routine. */
          notes?: string | null;
          /** Planned exercises, in order. */
          exercises: Array<{
            /**
             * The exercise template ID, such as D04AC939.
             * @minLength 1
             */
            exercise_template_id: string;
            /** Superset number shared by exercises performed together, or null. */
            superset_id?: number | null;
            /** Rest time between sets in seconds. */
            rest_seconds?: number | null;
            /** Notes for the exercise. */
            notes?: string | null;
            /** Planned sets, in order. */
            sets: Array<{
              /** The set type. */
              type: "warmup" | "normal" | "failure" | "dropset";
              /** Weight in kilograms. */
              weight_kg?: number | null;
              /** Number of repetitions. */
              reps?: number | null;
              /** Distance in meters. */
              distance_meters?: number | null;
              /** Duration in seconds. */
              duration_seconds?: number | null;
              /** Custom metric, currently steps or floors for stair machine exercises. */
              custom_metric?: number | null;
              /** Target repetition range. */
              rep_range?: {
                /** Lowest target repetition count. */
                start?: number | null;
                /** Highest target repetition count. */
                end?: number | null;
              } | null;
            }>;
          }>;
        };
      };
      output: {
        /** A Hevy routine. */
        routine: {
          /** The routine ID. */
          id: string;
          /** The routine title. */
          title?: string;
          /** The routine folder ID. */
          folder_id?: number | null;
          /** When the routine was last updated. */
          updated_at?: string;
          /** When the routine was created. */
          created_at?: string;
          /** Planned exercises and their sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
    /** Replace a logged workout's details, exercises, and sets. */
    "hevy.update_workout": {
      input: {
        /**
         * The Hevy workout ID.
         * @minLength 1
         */
        workoutId: string;
        /** The workout to save. */
        workout: {
          /**
           * The workout title.
           * @minLength 1
           */
          title: string;
          /** The workout description. */
          description?: string | null;
          /**
           * When the workout started, as an ISO 8601 timestamp.
           * @format date-time
           */
          start_time: string;
          /**
           * When the workout ended, as an ISO 8601 timestamp.
           * @format date-time
           */
          end_time: string;
          /** Whether the workout is hidden from followers; defaults to false. */
          is_private?: boolean;
          /** Exercises performed, in order. */
          exercises: Array<{
            /**
             * The exercise template ID, such as D04AC939.
             * @minLength 1
             */
            exercise_template_id: string;
            /** Superset number shared by exercises performed together, or null. */
            superset_id?: number | null;
            /** Notes for the exercise. */
            notes?: string | null;
            /** Sets performed, in order. */
            sets: Array<{
              /** The set type. */
              type: "warmup" | "normal" | "failure" | "dropset";
              /** Weight in kilograms. */
              weight_kg?: number | null;
              /** Number of repetitions. */
              reps?: number | null;
              /** Distance in meters. */
              distance_meters?: number | null;
              /** Duration in seconds. */
              duration_seconds?: number | null;
              /** Custom metric, currently steps or floors for stair machine exercises. */
              custom_metric?: number | null;
              /** Rating of perceived exertion: 6, 7, 7.5, 8, 8.5, 9, 9.5, or 10. */
              rpe?: null | 6 | 7 | 7.5 | 8 | 8.5 | 9 | 9.5 | 10;
            }>;
          }>;
        };
      };
      output: {
        /** A Hevy workout. */
        workout: {
          /** The workout ID. */
          id: string;
          /** The workout title. */
          title?: string;
          /** The routine this workout was started from. */
          routine_id?: string | null;
          /** The workout description. */
          description?: string | null;
          /** When the workout started. */
          start_time?: string;
          /** When the workout ended. */
          end_time?: string;
          /** When the workout was last updated. */
          updated_at?: string;
          /** When the workout was created. */
          created_at?: string;
          /** Images and videos attached to the workout. */
          media?: Array<Record<string, unknown>>;
          /** Exercises and their logged sets. */
          exercises?: Array<Record<string, unknown>>;
          [key: string]: unknown;
        };
      };
    };
  }
}
