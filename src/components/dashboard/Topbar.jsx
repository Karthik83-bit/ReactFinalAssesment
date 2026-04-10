import { useMemo, useState } from "react";
import ProfileModal from "./ProfileModal";
import { storage } from "../../utils/storage";
import { logoutUser } from "../../utils/logout";

function getDisplayName(profile) {
  return profile?.merchant_name || "User";
}

function getAvatarInitials(name = "User") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

// This component represents the top navigation bar of the dashboard, which includes a toggle button for the sidebar and a user profile section with options to view the profile and logout.
// It manages the state for the profile modal and handles user interactions related to the profile and logout functionality.
// The profile information is retrieved from local storage, and the component uses utility functions to format the display name and avatar initials.
function Topbar({ onToggleSidebar }) {
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const profile = storage.getSelectedProfile();
  const displayName = useMemo(() => getDisplayName(profile), [profile]);
  const initials = useMemo(() => getAvatarInitials(displayName), [displayName]);

  const handleLogout = () => {
    setOpen(false);
    setShowModal(false);
    logoutUser();
  };

  return (
    <header className="flex h-[60px] items-center justify-between border-b border-[var(--theme-border)] bg-white px-4 md:px-6">
      <button
        type="button"
        onClick={onToggleSidebar}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--theme-border)] text-[22px] leading-none text-[var(--theme-primary)] transition hover:bg-[var(--theme-primary-soft)]"
      >
        ☰
      </button>

      <div className="relative flex items-center gap-3">
        <div className="hidden rounded-full border border-[var(--theme-border)] bg-[#fffaf1] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--theme-primary)] md:block">
          Merchant Portal
        </div>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex items-center gap-3 rounded-full border border-transparent px-1 py-1 transition hover:border-[var(--theme-border)]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--theme-primary)] text-[13px] font-semibold text-white">
            {initials}
          </div>
          <div className="hidden text-left sm:block">
            <span className="block text-[13px] font-semibold text-[#393034]">
              {displayName}
            </span>
            <span className="block text-[11px] text-[var(--theme-muted)]">
              Signed in merchant
            </span>
          </div>
        </button>

        {open ? (
          <div className="absolute right-0 top-[calc(100%+8px)] z-20 w-40 rounded-[14px] border border-[var(--theme-border)] bg-white py-1 shadow-[var(--theme-shadow)]">
            <button
              type="button"
              className="block w-full px-4 py-3 text-left text-[13px] text-[#333333] hover:bg-[var(--theme-primary-soft)]"
              onClick={() => {
                setShowModal(true);
                setOpen(false);
              }}
            >
              View Profile
            </button>

            <button
              type="button"
              className="block w-full px-4 py-3 text-left text-[13px] text-[#d14343] hover:bg-[var(--theme-primary-soft)]"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        ) : null}
      </div>

      {showModal ? (
        <ProfileModal profile={profile} onClose={() => setShowModal(false)} />
      ) : null}
    </header>
  );
}

export default Topbar;
