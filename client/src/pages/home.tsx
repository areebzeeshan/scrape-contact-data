import { useState } from "react";
import { UrlInputForm } from "@/components/UrlInputForm";
import { ResultsSection } from "@/components/ResultsSection";
import { Globe } from "lucide-react";

export default function Home() {
  const [results, setResults] = useState<{
    emails: string[];
    phones: string[];
    error?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleScrape = async (url: string) => {
    setIsLoading(true);
    setResults(null);

    try {
      const response = await fetch("/api/scrape", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        setResults({
          emails: [],
          phones: [],
          error: data.error || "Failed to scrape website",
        });
      } else {
        setResults({
          emails: data.emails || [],
          phones: data.phones || [],
        });
      }
    } catch (error) {
      setResults({
        emails: [],
        phones: [],
        error: error instanceof Error ? error.message : "Network error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Globe className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-3" data-testid="text-title">
            Contact Scraper
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Extract email addresses and phone numbers from any website instantly
          </p>
        </div>

        <div className="space-y-8">
          <div className="bg-card border border-card-border rounded-lg p-6">
            <UrlInputForm onSubmit={handleScrape} isLoading={isLoading} />
          </div>

          {results && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Results</h2>
                <button
                  onClick={handleClear}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="button-clear"
                >
                  Clear Results
                </button>
              </div>
              <ResultsSection
                emails={results.emails}
                phones={results.phones}
                error={results.error}
              />
            </div>
          )}

          {isLoading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="text-muted-foreground mt-4">Scraping website...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
