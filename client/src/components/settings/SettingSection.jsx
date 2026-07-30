export default function SettingSection({
  id,
  title,
  description,
  children,
}) {
  return (
    <section
      id={id}
      data-settings-section
      className="
        scroll-mt-8
        bg-card
        border
        border-line
        rounded-xl
        p-7
        shadow-sm
      "
    >
      <div className="mb-5">
        <h2 className="font-display text-xl font-semibold text-ink">
          {title}
        </h2>

        {description && (
          <p className="mt-2 text-sm text-muted">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}