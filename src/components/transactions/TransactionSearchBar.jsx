function TransactionSearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-[240px]">
      <input
        type="text"
        placeholder="Search here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="theme-field text-[12px] font-semibold"
      />
    </div>
  );
}

export default TransactionSearchBar;
