import { config } from 'dotenv';

config({ quiet: true });

export class Helper {
  static getWebsiteUrl(): string {
    const websiteUrl = process.env.WEB_APP_URL;
    if (!websiteUrl) {
      throw new Error('WEB_APP_URL must be set.');
    }
    return websiteUrl;
  }

  static getSearchDetails() {
    return {
      validSearch: process.env.SEARCH_QUERY,
      invalidSearch: process.env.SEARCH_QUERY_INVALID,
    };
  }
}
