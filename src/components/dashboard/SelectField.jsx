// This component renders a select dropdown field with a label, allowing users to choose from a list of options.
function SelectField({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select Language Update",
  disabled = false,
}) {
  return (
    <div className="w-full">
      <label className="theme-label">{label}</label>
      <select
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="theme-select disabled:bg-[#f7f7f7]"
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectField;
