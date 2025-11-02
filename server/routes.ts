import type { Express } from "express";
import { createServer, type Server } from "http";
import { execFile } from "child_process";
import { promisify } from "util";
import path from "path";
import { fileURLToPath } from "url";
import { scrapeRequestSchema, type ScrapeResult, type ScrapeError } from "@shared/schema";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const execFileAsync = promisify(execFile);

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/scrape", async (req, res) => {
    try {
      // Validate request body
      const validation = scrapeRequestSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: validation.error.errors[0].message 
        } as ScrapeError);
      }

      const { url } = validation.data;

      // Execute Python scraper script with safe argument passing
      const scriptPath = path.join(__dirname, "scraper.py");
      const { stdout, stderr } = await execFileAsync(
        "python3",
        [scriptPath, url],
        { timeout: 30000 } // 30 second timeout
      );

      if (stderr) {
        console.error("Scraper stderr:", stderr);
      }

      // Parse the JSON output from Python script
      const result = JSON.parse(stdout);

      // Check if there's an error from the Python script
      if (result.error) {
        console.error("Scraper error:", result.error);
        return res.status(500).json({ 
          error: "Failed to scrape the website. Please check the URL and try again." 
        } as ScrapeError);
      }

      // Return successful result
      const scrapeResult: ScrapeResult = {
        emails: result.emails || [],
        phones: result.phones || [],
        url: url
      };

      return res.json(scrapeResult);

    } catch (error) {
      console.error("Scraping error:", error);
      return res.status(500).json({ 
        error: "An error occurred while scraping. Please verify the URL is accessible and try again." 
      } as ScrapeError);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
