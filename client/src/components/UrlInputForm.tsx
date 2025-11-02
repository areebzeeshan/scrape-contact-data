import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Loader2 } from "lucide-react";

interface UrlInputFormProps {
  onSubmit: (url: string) => void;
  isLoading?: boolean;
}

export function UrlInputForm({ onSubmit, isLoading = false }: UrlInputFormProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateUrl = (value: string): boolean => {
    if (!value) {
      setError("Please enter a URL");
      return false;
    }
    try {
      new URL(value);
      setError("");
      return true;
    } catch {
      setError("Please enter a valid URL");
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateUrl(url)) {
      onSubmit(url);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="space-y-2">
        <Label htmlFor="url-input" className="text-base font-medium">
          Website URL
        </Label>
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              id="url-input"
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) validateUrl(e.target.value);
              }}
              disabled={isLoading}
              className="h-11"
              data-testid="input-url"
            />
            {error && (
              <p className="text-sm text-destructive mt-2" data-testid="text-error">
                {error}
              </p>
            )}
          </div>
          <Button
            type="submit"
            disabled={isLoading || !url}
            className="h-11 px-6"
            data-testid="button-scrape"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scraping...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Scrape
              </>
            )}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Enter the full URL including https:// or http://
        </p>
      </div>
    </form>
  );
}
