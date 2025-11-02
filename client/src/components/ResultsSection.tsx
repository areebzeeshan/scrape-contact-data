import { ContactCard } from "./ContactCard";
import { Mail, Phone, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface ResultsSectionProps {
  emails: string[];
  phones: string[];
  error?: string;
}

export function ResultsSection({ emails, phones, error }: ResultsSectionProps) {
  if (error) {
    return (
      <Alert variant="destructive" data-testid="alert-error">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const hasResults = emails.length > 0 || phones.length > 0;

  if (!hasResults) {
    return (
      <Alert data-testid="alert-no-results">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No contact information found. Try a different URL or check if the page contains contact details.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b">
          <Mail className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold" data-testid="text-email-count">
            Emails Found ({emails.length})
          </h2>
        </div>
        {emails.length > 0 ? (
          <div className="space-y-2">
            {emails.map((email, index) => (
              <ContactCard key={`${email}-${index}`} contact={email} type="email" />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No emails found</p>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b">
          <Phone className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold" data-testid="text-phone-count">
            Phone Numbers Found ({phones.length})
          </h2>
        </div>
        {phones.length > 0 ? (
          <div className="space-y-2">
            {phones.map((phone, index) => (
              <ContactCard key={`${phone}-${index}`} contact={phone} type="phone" />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No phone numbers found</p>
        )}
      </div>
    </div>
  );
}
