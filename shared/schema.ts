import { z } from "zod";

export const scrapeRequestSchema = z.object({
  url: z.string().url("Please enter a valid URL"),
});

export type ScrapeRequest = z.infer<typeof scrapeRequestSchema>;

export interface ScrapeResult {
  emails: string[];
  phones: string[];
  url: string;
}

export interface ScrapeError {
  error: string;
}
