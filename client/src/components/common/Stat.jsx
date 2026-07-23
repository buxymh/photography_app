function Stat({
  value,
  label,
  className = "",
}) {
  return (
    <div className={`text-center ${className}`}>
      <p className="text-3xl font-bold text-ink">
        {value}
      </p>

      <p className="mt-1 text-sm text-muted">
        {label}
      </p>
    </div>
  );
}

export default Stat;