import "@oomol-lab/connector";

declare module "@oomol-lab/connector" {
  interface ActionRegistry {
    /** Create a LinkedIn article or link post with explicit source URL metadata using the Posts API. */
    "linkedin.create_article_post": {
      input: {
        /**
         * The member author URN, such as urn:li:person:{personId}.
         * @minLength 1
         */
        authorUrn: string;
        /**
         * The plain text commentary for the post.
         * @minLength 1
         * @maxLength 3000
         */
        commentary: string;
        /**
         * The article or link URL to attach to the post.
         * @format uri
         */
        sourceUrl: string;
        /**
         * The article title to send to LinkedIn.
         * @minLength 1
         */
        title?: string;
        /**
         * The article description to send to LinkedIn.
         * @minLength 1
         */
        description?: string;
        /**
         * The LinkedIn image URN to use as the article thumbnail.
         * @minLength 1
         */
        thumbnailUrn?: string;
        /** Who can see the LinkedIn post. */
        visibility?: "PUBLIC" | "CONNECTIONS" | "LOGGED_IN" | "CONTAINER";
        /** Whether resharing should be disabled for the post. */
        disableReshare?: boolean;
      };
      output: {
        /** The URN of the created LinkedIn post. */
        postUrn: string;
        /** The raw object returned by the LinkedIn API. */
        raw: Record<string, unknown>;
      };
    };
    /** Publish a single-image LinkedIn post for the authenticated member using an uploaded image URN. The image must have finished processing. This action does not upload or poll image status. */
    "linkedin.create_image_post": {
      input: {
        /**
         * The authenticated member URN, such as urn:li:person:{personId}.
         * @minLength 1
         * @pattern ^urn:li:person:.+
         */
        authorUrn: string;
        /**
         * The uploaded LinkedIn image URN owned by this member.
         * @minLength 1
         * @pattern ^urn:li:image:.+
         */
        imageUrn: string;
        /**
         * The plain text commentary for the post.
         * @minLength 1
         * @maxLength 3000
         */
        commentary: string;
        /**
         * An optional title for the image.
         * @minLength 1
         */
        title?: string;
        /** Who can see the member image post. */
        visibility?: "PUBLIC" | "CONNECTIONS";
        /** Whether resharing should be disabled for the post. */
        disableReshare?: boolean;
      };
      output: {
        /** The URN of the created LinkedIn post. */
        postUrn: string;
        /** The raw object returned by the LinkedIn API. */
        raw: Record<string, unknown>;
      };
    };
    /** Create a LinkedIn reshare of an existing post using the Posts API. */
    "linkedin.create_reshare": {
      input: {
        /**
         * The member author URN, such as urn:li:person:{personId}.
         * @minLength 1
         */
        authorUrn: string;
        /**
         * The raw LinkedIn post URN to reshare.
         * @minLength 1
         */
        parentPostUrn: string;
        /**
         * Optional commentary to add to the reshare.
         * @minLength 1
         * @maxLength 3000
         */
        commentary?: string;
        /** Who can see the LinkedIn post. */
        visibility?: "PUBLIC" | "CONNECTIONS" | "LOGGED_IN" | "CONTAINER";
        /** Whether resharing should be disabled for the new post. */
        disableReshare?: boolean;
      };
      output: {
        /** The URN of the created LinkedIn reshare. */
        postUrn: string;
        /** The raw object returned by the LinkedIn API. */
        raw: Record<string, unknown>;
      };
    };
    /** Create a text-only organic LinkedIn post for a member author. */
    "linkedin.create_text_post": {
      input: {
        /**
         * The member author URN, such as urn:li:person:{personId}.
         * @minLength 1
         */
        authorUrn: string;
        /**
         * The plain text commentary for the post.
         * @minLength 1
         * @maxLength 3000
         */
        commentary: string;
        /** Who can see the LinkedIn post. */
        visibility?: "PUBLIC" | "CONNECTIONS" | "LOGGED_IN" | "CONTAINER";
        /** Whether resharing should be disabled for the post. */
        disableReshare?: boolean;
      };
      output: {
        /** The URN of the created LinkedIn post. */
        postUrn: string;
        /** The raw object returned by the LinkedIn API. */
        raw: Record<string, unknown>;
      };
    };
    /** Delete a LinkedIn post by raw post URN using the Posts API. */
    "linkedin.delete_post": {
      input: {
        /**
         * The raw LinkedIn post URN, such as urn:li:share:{id}.
         * @minLength 1
         */
        postUrn: string;
      };
      output: {
        /** The URN of the deleted LinkedIn post. */
        postUrn: string;
        /** Whether the delete request completed successfully. */
        deleted: boolean;
        /** The raw object returned by the LinkedIn API. */
        raw: Record<string, unknown>;
      };
    };
    /** Retrieve the authenticated LinkedIn member's OpenID Connect profile. */
    "linkedin.get_current_member": {
      input: Record<string, never>;
      output: {
        /** A normalized LinkedIn OpenID Connect member profile. */
        member: {
          /** The LinkedIn subject identifier for the authenticated member. */
          sub: string;
          /** The member's full display name. */
          name?: string;
          /** The member's given name. */
          givenName?: string;
          /** The member's family name. */
          familyName?: string;
          /**
           * The member's primary email address.
           * @format email
           */
          email?: string;
          /** Whether LinkedIn reports the email address as verified. */
          emailVerified?: boolean;
          /** The member's locale. */
          locale?: string;
          /**
           * The member's profile picture URL.
           * @format uri
           */
          picture?: string;
          /** The raw object returned by the LinkedIn API. */
          raw: Record<string, unknown>;
        };
      };
    };
    /** Upload a JPG, PNG, or GIF from a public URL for the authenticated member (20 MiB connector limit). Returns an image URN without publishing. Upload completion does not confirm processing readiness; w_member_social cannot read image status. */
    "linkedin.upload_image": {
      input: {
        /**
         * The authenticated member URN, such as urn:li:person:{personId}.
         * @minLength 1
         * @pattern ^urn:li:person:.+
         */
        authorUrn: string;
        /**
         * Public JPG, PNG, or GIF download URL, up to 20 MiB. LinkedIn supports fewer than 36,152,320 pixels and at most 250 GIF frames.
         * @format uri
         */
        imageUrl: string;
      };
      output: {
        /** The image URN for create_image_post or an article thumbnail. */
        imageUrn: string;
        /** Whether the binary upload succeeded; this does not indicate processing readiness. */
        uploaded: boolean;
      };
    };
  }
}
