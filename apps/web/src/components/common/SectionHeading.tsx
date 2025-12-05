export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-6 pb-2 border-b-4 border-primary-600 inline-block">
      {children}
    </h2>
  );
}
