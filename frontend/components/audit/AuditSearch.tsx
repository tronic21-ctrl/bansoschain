type AuditSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
};

export function AuditSearch({ value, onChange, placeholder }: AuditSearchProps) {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
        <svg className="h-4 w-4 text-foreground/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full bg-plane-paper dark:inset-ring dark:inset-ring-border py-3 pl-11 pr-5 font-sans text-sm placeholder:text-foreground/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
      />
    </div>
  );
}
