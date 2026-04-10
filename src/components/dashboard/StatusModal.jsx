import Button from "./Button";

// This component renders a modal that displays a status message, typically used to indicate the success of an operation or to provide feedback to the user.
function StatusModal({ open, title, message, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4">
      <div className="w-full max-w-[360px] rounded-[20px] border border-[var(--theme-border)] bg-white shadow-[var(--theme-shadow)]">
        <div className="px-6 pt-5 text-center">
          <h3 className="text-[18px] font-semibold leading-6 text-[#2f2f2f]">
            {title}
          </h3>

          {message ? (
            <p className="mt-1 text-[14px] text-[var(--theme-muted)]">{message}</p>
          ) : null}

          <div className="mx-auto mt-5 flex h-[82px] w-[82px] items-center justify-center rounded-full border-[5px] border-[#f6e3d4] bg-[var(--theme-accent)]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#6e1833"
              strokeWidth="3"
              className="h-10 w-10"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="p-4">
          <Button onClick={onClose} className="h-[40px] w-full rounded-[12px]">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

export default StatusModal;
