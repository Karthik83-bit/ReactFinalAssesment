// This component is a reusable input field that can be used throughout the dashboard.
function InputField({
  label,
  value,
  readOnly = false,
  placeholder = "",
  className = "",
}) {
  return (
    <div className={`w-full ${className}`}>
      <label className="theme-label">
        {label}
      </label>
      <input
        type="text"
        value={value || ""}
        readOnly={readOnly}
        placeholder={placeholder}
        className={`theme-field ${readOnly ? "theme-field-readonly" : ""}`}
      />
    </div>
  );
}

export default InputField;
