import { ContactCard } from "../ContactCard";

export default function ContactCardExample() {
  return (
    <div className="max-w-md mx-auto p-8 space-y-4">
      <ContactCard contact="john.doe@example.com" type="email" />
      <ContactCard contact="+1 (555) 123-4567" type="phone" />
    </div>
  );
}
