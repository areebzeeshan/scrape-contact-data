import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactCardProps {
  contact: string;
  type: "email" | "phone";
}

export function ContactCard({ contact, type }: ContactCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact);
      setCopied(true);
      toast({
        description: "Copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        description: "Failed to copy",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="p-4 flex items-center justify-between gap-4 hover-elevate" data-testid={`card-${type}-${contact}`}>
      <code className="font-mono text-sm flex-1 break-all" data-testid={`text-${type}`}>
        {contact}
      </code>
      <Button
        size="icon"
        variant="ghost"
        onClick={handleCopy}
        className="flex-shrink-0"
        data-testid={`button-copy-${type}`}
      >
        {copied ? (
          <Check className="h-4 w-4 text-primary" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </Card>
  );
}
