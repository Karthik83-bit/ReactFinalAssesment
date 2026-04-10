import { useState } from "react";
import RaiseTicketModal from "../components/support/RaiseTicketModal";
import SupportTable from "../components/support/SupportTable";

function Support() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tickets, setTickets] = useState([]);

  const handleSubmitTicket = (formData) => {
    const newTicket = {
      id: Date.now().toString(),
      ...formData,
    };

    setTickets((prev) => [newTicket, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h1 className="theme-page-title">Help &amp; Support</h1>
          <p className="theme-page-subtitle mt-2">
            Raise service requests and track merchant support tickets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="theme-primary-btn"
        >
          Raise a ticket
        </button>
      </div>

      <SupportTable rows={tickets} />

      <RaiseTicketModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitTicket}
      />
    </div>
  );
}

export default Support;
