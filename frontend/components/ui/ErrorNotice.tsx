type ErrorNoticeProps = {
  title: string;
  message: string;
  /** When given, a close button is shown next to the title. */
  onClose?: () => void;
  closeLabel?: string;
};

export function ErrorNotice({ title, message, onClose, closeLabel }: ErrorNoticeProps) {
  return (
    <div className="space-y-1 rounded-card bg-accent-rejected p-4 font-sans text-xs text-background">
      {onClose ? (
        <div className="flex items-center justify-between font-semibold">
          <span>{title}</span>
          <button type="button" onClick={onClose} className="text-[11px] text-background/75 underline hover:text-background">
            {closeLabel}
          </button>
        </div>
      ) : (
        <div className="font-semibold">{title}</div>
      )}
      <p className="break-words leading-relaxed">{message}</p>
    </div>
  );
}
