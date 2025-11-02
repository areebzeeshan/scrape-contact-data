import { ResultsSection } from "../ResultsSection";

export default function ResultsSectionExample() {
  const emails = [
    "contact@example.com",
    "info@example.com",
    "support@example.com"
  ];
  
  const phones = [
    "+1 (555) 123-4567",
    "+1 (555) 987-6543"
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <ResultsSection emails={emails} phones={phones} />
    </div>
  );
}
