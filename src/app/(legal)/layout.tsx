export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="prose dark:prose-invert max-w-none">
        {children}
      </div>
    </div>
  );
}
