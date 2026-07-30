function PageHeader({ title, children }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h1 className="font-display text-[29px] font-bold tracking-tight text-ink">
        {title}
      </h1>

      {children}
    </div>
  );
}

export default PageHeader;