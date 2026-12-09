/** Route-level loading fallback for /practice/[slug]. */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-4 text-sm text-muted-foreground">
      Loading problem...
    </div>
  );
}
