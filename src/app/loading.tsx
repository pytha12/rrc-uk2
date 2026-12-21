export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4">
      <div className="flex items-center gap-3 text-sm font-medium text-navy">
        <span className="size-4 animate-spin rounded-full border-2 border-gold border-t-navy" />
        <span>Loading Dr. Beulah &amp; RRC UK...</span>
      </div>
    </div>
  );
}
