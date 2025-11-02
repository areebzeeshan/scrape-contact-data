import { UrlInputForm } from "../UrlInputForm";

export default function UrlInputFormExample() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <UrlInputForm
        onSubmit={(url) => console.log("Scraping URL:", url)}
        isLoading={false}
      />
    </div>
  );
}
