type ErrorNoticeProps = {
  title: string;
  message: string;
  /** When given, a close button is shown next to the title. */
  onClose?: () => void;
  closeLabel?: string;
};

export function ErrorNotice({ title, message, onClose, closeLabel }: ErrorNoticeProps) {
  return (
    <div className="bg-accent-rejected p-3 text-xs font-sans text-white space-y-1">
      {onClose ? (
        <div className="flex items-center justify-between font-semibold">
          <span>{title}</span>
          <button type="button" onClick={onClose} className="text-white/70 hover:text-white underline text-[11px]">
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
