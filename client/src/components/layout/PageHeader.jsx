function PageHeader({ title, children }) {
  return (
    <div
      className="
        flex
        flex-col
        sm:flex-row
        sm:items-center
        sm:justify-between
        gap-3
        mb-6
      "
    >
      <h1
        className="
          font-display
          text-2xl
          sm:text-3xl
          lg:text-[30px]
          font-bold
          tracking-tight
          text-ink
        "
      >
        {title}
      </h1>

      {children && (
        <div className="flex items-center">
          {children}
        </div>
      )}
    </div>
  );
}

export default PageHeader;