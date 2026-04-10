import { formatDisplayDateTime } from "../../utils/transactionDates";
import TransactionPagination from "./TransactionPagination";

// This component renders a table to display transaction data with pagination. It takes in the transaction rows, page size, current page, and functions to update the page size and current page as props. The table displays transaction details such as Transaction ID, Amount, Date, and Status. If there are no transactions to display, it shows a message indicating that no transactions were found. The pagination component is included at the bottom of the table to allow users to navigate through different pages of transactions.
// The component is styled using Tailwind CSS classes for a clean and responsive design.
function TransactionTable({
  rows,
  pageSize,
  setPageSize,
  currentPage,
  setCurrentPage,
}) {
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedRows = rows.slice(startIndex, startIndex + pageSize);

  return (
    <div className="overflow-hidden rounded-[18px] border border-[var(--theme-border)] bg-white font-medium text-[#444]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-[var(--theme-border)] bg-[#fcfaf9] text-[12px] text-[#6a6a6a]">
              <th className="px-4 py-4 font-bold">S. No.</th>
              <th className="px-4 py-4 font-bold">Transaction ID</th>
              <th className="px-4 py-4 font-bold">Amount</th>
              <th className="px-4 py-4 font-bold">Date</th>
              <th className="px-4 py-4 font-bold">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((item, index) => (
                <tr
                  key={`${item.Transaction_Id}-${index}`}
                  className="border-b border-[#f5efef] text-[12px] text-[#444]"
                >
                  <td className="px-4 py-4">{startIndex + index + 1}</td>
                  <td className="px-4 py-4">{item.Transaction_Id || "-"}</td>
                  <td className="px-4 py-4">
                    {item.Transaction_Amount ?? "-"}
                  </td>
                  <td className="px-4 py-4">
                    {formatDisplayDateTime(item["Date_&_Time"])}
                  </td>
                  <td className="px-4 py-4">
                    <span className="theme-badge-success">
                      Received
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-4 py-8 text-center text-[13px] font-bold text-[#888]"
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <TransactionPagination
        pageSize={pageSize}
        setPageSize={setPageSize}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
}

export default TransactionTable;
