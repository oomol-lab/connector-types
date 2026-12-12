import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Get body measurements such as weight, fat ratio, fat free mass, and muscle mass from Withings scales. Returns one normalized row per measurement with its time, type, unit, and real value; paginate with `more` and `nextOffset`. */
    "withings.get_measurements": {
      input: (unknown) & (unknown);
      output: {
        /** Every measurement in the returned measure groups. */
        measurements?: Array<{
          /** The measurement time as an ISO 8601 timestamp, or null when Withings reports no date. */
          measuredAt?: string | null;
          /** The measurement time as a UNIX timestamp in seconds, or null when Withings reports no date. */
          timestamp?: number | null;
          /** The Withings measure group identifier shared by measurements taken together. */
          groupId?: number | null;
          /** Withings' attribution code for the group: 0 device reading for this user, 1 ambiguous: the device reading may belong to another user of the same scale, so it is returned with this code and the caller decides, 2 manual entry, 5 automatic blood-pressure value, 7 user-confirmed, 15 guided-condition measurement. */
          attribution?: number | null;
          /**
           * One Withings measurement type: 1 weight (kg), 4 height (m), 5 fat free mass (kg), 6 fat ratio (%), 8 fat mass weight (kg), 76 muscle mass (kg), 77 hydration (kg), 88 bone mass (kg), 11 heart pulse (bpm), 9/10 diastolic/systolic blood pressure (mmHg), 54 SpO2 (%).
           * @minimum 1
           */
          meastype: number;
          /** The human-readable measurement name reported by Withings, or a generic label for an unmapped type. */
          name: string;
          /** The unit of the returned value, or null for measurement types that carry no unit, such as the atrial fibrillation result. */
          unit?: string | null;
          /** The measured value already scaled by the exponent Withings reports, in the unit named above. For example 72400 with exponent -3 is returned as 72.4. */
          value: number;
        }>;
        /** The account timezone Withings attributes to the returned dates. */
        timezone?: string | null;
        /** The server time Withings generated this answer, usable as the next `lastupdate` cursor. */
        updatetime?: number | null;
        /** Whether Withings holds more rows for this query. */
        more?: boolean;
        /** The offset to pass as `offset` for the next page, or null on the last page. */
        nextOffset?: number | null;
      };
    };
    /** Get the profile of the connected Withings account: name, short name, gender, birthdate, timezone, and the dates of the first recorded weight and activity measurements. */
    "withings.get_user_info": {
      input: Record<string, never>;
      output: {
        /** The Withings user identifier of the connected account. */
        userId: string;
        /** The first name on the Withings account. */
        firstName?: string | null;
        /** The last name on the Withings account. */
        lastName?: string | null;
        /** The three-character short name Withings shows on device screens. */
        shortName?: string | null;
        /** The gender recorded on the account, as reported by Withings. */
        gender?: string | null;
        /** The birthdate as an ISO 8601 timestamp. */
        birthdate?: string | null;
        /** The account's Withings timezone, such as Europe/Paris. */
        timezone?: string | null;
        /** The account creation time as an ISO 8601 timestamp. */
        createdAt?: string | null;
        /** The date of the account's first weight measurement, as YYYY-MM-DD. */
        firstWeightMeasureDate?: string | null;
        /** The date of the account's first activity measurement, as YYYY-MM-DD. */
        firstActivityMeasureDate?: string | null;
      };
    };
    /** List daily aggregated activity from Withings trackers: steps, distance, elevation, active seconds, and burned calories. Requires both startDate and endDate, or an incremental `lastupdate` cursor. */
    "withings.list_activity": {
      input: Record<string, unknown>;
      output: {
        /** Every activity day in the returned page. */
        activities?: Array<{
          /**
           * The day the activity was recorded, as YYYY-MM-DD.
           * @format date
           */
          date: string;
          /** The timezone Withings attributes to that day. */
          timezone?: string | null;
          /** The number of steps recorded that day. */
          steps?: number | null;
          /** The distance travelled that day, in meters. */
          distance?: number | null;
          /** The number of floors climbed that day. */
          elevation?: number | null;
          /** The seconds spent in soft activity that day. */
          soft?: number | null;
          /** The seconds spent in moderate activity that day. */
          moderate?: number | null;
          /** The seconds spent in intense activity that day. */
          intense?: number | null;
          /** The seconds spent in moderate or intense activity that day. */
          active?: number | null;
          /** The active calories burned that day, in kcal. */
          calories?: number | null;
          /** The total calories burned that day, including passive calories, in kcal. */
          totalcalories?: number | null;
          /** The average heart rate that day, in beats per minute. */
          hrAverage?: number | null;
          /** The minimum heart rate that day, in beats per minute. */
          hrMin?: number | null;
          /** The maximum heart rate that day, in beats per minute. */
          hrMax?: number | null;
        }>;
        /** Whether Withings holds more rows for this query. */
        more?: boolean;
        /** The offset to pass as `offset` for the next page, or null on the last page. */
        nextOffset?: number | null;
      };
    };
  }
}
