import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Recognize the fields of a business license image with Meituan Vision AI OCR. */
    "meituan_business.business_license_ocr_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Extract named fields from a general image with Meituan Vision AI information extraction. */
    "meituan_business.common_infomation_ocr_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
        /**
         * Comma-separated field names to extract from the image.
         * @minLength 1
         */
        vlm_keys: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Get the current time in a requested time zone and format from Meituan Time Service. */
    "meituan_business.datetime_current_time": {
      input: {
        /**
         * The returned date-time format, such as yyyy-MM-dd HH:mm:ss, iso, or a Unix timestamp in seconds.
         * @minLength 1
         */
        format?: string;
        /**
         * The time zone, such as Asia/Shanghai, UTC, or America/New_York.
         * @minLength 1
         */
        timezone?: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Look up whether a date is a public holiday and return its holiday name with Meituan Time Service. */
    "meituan_business.datetime_holiday_info": {
      input: {
        /**
         * The date to check. Defaults to the current date when omitted.
         * @minLength 1
         */
        date?: string;
        /**
         * The format of date, such as yyyy-MM-dd, yyyy-MM-dd HH:mm:ss, iso, or a Unix timestamp in seconds.
         * @minLength 1
         */
        format?: string;
        /**
         * The holiday region code, such as CN or US. Defaults to CN when omitted.
         * @minLength 1
         */
        region?: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Check whether a year is a leap year with Meituan Time Service. */
    "meituan_business.datetime_is_leap_year": {
      input: {
        /**
         * The four-digit year to check.
         * @exclusiveMinimum 0
         */
        year: number;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Generate a food image from a text prompt with Meituan Vision AI. */
    "meituan_business.dish_generation": {
      input: {
        /**
         * The dish description and style for the generated image.
         * @minLength 1
         */
        prompt: string;
        /**
         * The generated image width in pixels.
         * @minLength 1
         */
        width: string;
        /**
         * The generated image height in pixels.
         * @minLength 1
         */
        height: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Recognize the fields of a food business license image with Meituan Vision AI OCR. */
    "meituan_business.food_business_license_ocr_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Get the fifteen-day weather forecast for a latitude and longitude from Meituan Weather. */
    "meituan_business.get_city_forecast_weather": {
      input: {
        /**
         * The latitude used to query the weather.
         * @minLength 1
         */
        lat: string;
        /**
         * The longitude used to query the weather.
         * @minLength 1
         */
        lng: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Get the current real-time weather for a latitude and longitude from Meituan Weather. */
    "meituan_business.get_city_real_time_weather": {
      input: {
        /**
         * The latitude used to query the weather.
         * @minLength 1
         */
        lat: string;
        /**
         * The longitude used to query the weather.
         * @minLength 1
         */
        lng: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Get the short-term weather forecast for a latitude and longitude from Meituan Weather. */
    "meituan_business.get_short_forecast_weather": {
      input: {
        /**
         * The latitude used to query the weather.
         * @minLength 1
         */
        lat: string;
        /**
         * The longitude used to query the weather.
         * @minLength 1
         */
        lng: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Edit the hairstyle in one or more images with Meituan Vision AI. */
    "meituan_business.hair_dressing": {
      input: {
        /**
         * The image editing instruction for Meituan Vision AI.
         * @minLength 1
         */
        prompt: string;
        /**
         * One or more public image URLs separated by commas, in the order the prompt references.
         * @minLength 1
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Recognize the fields of an identity card image with Meituan Vision AI OCR. */
    "meituan_business.identity_card_ocr_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Beautify an image with Meituan Vision AI. */
    "meituan_business.image_beautify": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Label the content of an image with Meituan Vision AI. */
    "meituan_business.image_label": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Increase the resolution of an image with Meituan Vision AI. */
    "meituan_business.image_super_resolution": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Segment the main subjects in an image with Meituan Vision AI. */
    "meituan_business.intelligent_image_segmentation": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Edit the nail style in one or more images with Meituan Vision AI. */
    "meituan_business.manicure": {
      input: {
        /**
         * The image editing instruction for Meituan Vision AI.
         * @minLength 1
         */
        prompt: string;
        /**
         * One or more public image URLs separated by commas, in the order the prompt references.
         * @minLength 1
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Extract requested text and visual fields from an image with Meituan Vision AI OCR. */
    "meituan_business.ocr_image_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to recognize.
         * @format uri
         */
        imageUrl: string;
        /**
         * Comma-separated text fields to extract, such as name or registration date.
         * @minLength 1
         */
        desireKeys: string;
        /**
         * Comma-separated visual fields to check, such as whether a red seal is present.
         * @minLength 1
         */
        visualKeys: string;
        /**
         * The business scenario identifier. Use 0 for the default scenario.
         * @minLength 1
         */
        businessId: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
    /** Score the visual quality of an image with Meituan Vision AI. */
    "meituan_business.quality_score_recognition": {
      input: {
        /**
         * The public HTTP or HTTPS URL of the image to process.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /**
         * The Meituan AI Hub tool result as text. Structured weather, time, or vision payloads are returned as JSON text.
         * @minLength 1
         */
        content: string;
      };
    };
  }
}
