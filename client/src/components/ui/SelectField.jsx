import Select from "react-select";

export default function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}) {
  return (
    <div className="space-y-1">
      <label className="block text-[14.5px] font-semibold text-ink">
        {label}
      </label>

      <Select
        value={value}
        onChange={onChange}
        options={options}
        placeholder={placeholder}
        isSearchable
        menuPlacement="auto"
        styles={customStyles}
      />
    </div>
  );
}

const customStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 42,
    borderRadius: 14,
    borderColor: state.isFocused
      ? "#55684A"
      : "#E3E0D3",
    backgroundColor: "#F0EEE4",
    boxShadow: "none",
    transition: "all .25s",
    "&:hover": {
      borderColor: "#55684A",
    },
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 12px",
  }),

  placeholder: (base) => ({
    ...base,
    color: "#8C8778",
  }),

  singleValue: (base) => ({
    ...base,
    color: "#2A2A26",
  }),

  menu: (base) => ({
    ...base,
    borderRadius: 14,
    overflow: "hidden",
    border: "1px solid #E3E0D3",
    boxShadow: "0 10px 35px rgba(0,0,0,.08)",
  }),

  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused
      ? "#E6E9DA"
      : "#fff",
    color: "#2A2A26",
    cursor: "pointer",
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "#55684A",
  }),
};