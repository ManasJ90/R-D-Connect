export function SoftwareList({ software }: { software: string[] }) {
  if (!software.length) return null;
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-bold text-[#0B2A5B]">Lab software</h3>
      <div className="flex flex-wrap gap-2">
        {software.map(name => (
          <span key={name} className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0B2A5B]">{name}</span>
        ))}
      </div>
    </div>
  );
}
