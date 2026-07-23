export default function CategoryChips({
  categories,
  selected,
  onSelect,
}) {
  return (
    <div className="flex flex-wrap gap-1">

      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.name)}
          className={`
            px-3.5
            py-1.5
            rounded-full
            text-sm
            font-medium
            border
            transition-all
            duration-300

            ${
              selected === category.name
                ? "bg-primary text-white border-primary shadow-sm"
                : "bg-card border-line text-muted hover:border-primary hover:text-primary hover:bg-primary-light"
            }
          `}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}