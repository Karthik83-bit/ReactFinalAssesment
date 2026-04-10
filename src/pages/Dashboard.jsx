import { useMemo, useState } from "react";
import { storage } from "../utils/storage";
import VpaSelectionModal from "../components/dashboard/VpaSelectionModal";

function SummaryCard({ title, value, icon }) {
  const displayIcon = title.includes("Amount") ? "INR" : "TX";

  return (
    <div className="theme-panel relative overflow-hidden px-5 py-5">
      <div className="absolute inset-x-0 top-0 h-1 bg-[var(--theme-primary)]" />
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--theme-primary-soft)] text-[var(--theme-primary)]">
          {displayIcon || icon}
        </div>
        <p className="text-[13px] font-medium text-[var(--theme-muted)]">{title}</p>
      </div>

      <p className="text-[22px] font-bold text-[#2f2328]">{value}</p>
    </div>
  );
}

// This is a placeholder dashboard page. You can replace the summary cards.
// other content with actual data and components as needed.
// The VPA selection modal will appear if there are profiles available but no VPA is selected.
// You can customize the modal and its behavior based on your application's requirements.
function Dashboard() {
  const initialProfileList = storage.getProfileList();
  const initialSelectedProfile = storage.getSelectedProfile();

  const [selected, setSelected] = useState("Today");
  const [open, setOpen] = useState(false);
  const [profileList] = useState(initialProfileList);
  const [selectedProfile, setSelectedProfile] = useState(initialSelectedProfile);
  const [showVpaModal, setShowVpaModal] = useState(
    initialProfileList.length > 0 && !initialSelectedProfile?.vpa_id
  );

  const vpaId = useMemo(
    () => selectedProfile?.vpa_id || "-",
    [selectedProfile]
  );

  const handleProceed = (profile) => {
    storage.setSelectedProfile(profile);
    setSelectedProfile(profile);
    setShowVpaModal(false);
  };

  const handleCancel = () => {
    storage.clearAllSession();
    window.location.href = "/";
  };

  return (
    <>
      <div>
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="theme-page-title">Dashboard</h1>
            <p className="theme-page-subtitle mt-2">Merchant VPA ID: {vpaId}</p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="theme-secondary-btn min-w-[124px] justify-between gap-2 px-4"
            >
              <span>{selected}</span>
              <span className="text-[10px]">⌄</span>
            </button>

            {open ? (
              <div className="absolute right-0 z-10 mt-2 w-[132px] rounded-[14px] border border-[var(--theme-border)] bg-white py-1 shadow-[var(--theme-shadow)]">
                {[
                  { label: "Today", value: "Today" },
                  { label: "Yesterday", value: "Yesterday" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className="flex cursor-pointer items-center gap-2 px-3 py-2 text-[12px] text-[#3a3a3a] hover:bg-[var(--theme-primary-soft)]"
                  >
                    <input
                      type="radio"
                      checked={selected === option.value}
                      onChange={() => {
                        setSelected(option.value);
                        setOpen(false);
                      }}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SummaryCard title="Total No Of Transaction" value="20.7K" icon="⇄" />
          <SummaryCard title="Total Amount" value="76,000 cr" icon="💳" />
        </div>
      </div>

      <VpaSelectionModal
        open={showVpaModal}
        profiles={profileList}
        onCancel={handleCancel}
        onProceed={handleProceed}
      />
    </>
  );
}

export default Dashboard;
