export default function CategoryChips({
  categories,
  selected,
  onSelect,
}) {
  return (
<div
  className="
    flex
    gap-2
    overflow-x-auto
    pb-2
    scrollbar-hide
    whitespace-nowrap
  "
>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.name)}
          className={`
            px-3
            sm:px-3.5
            py-1.5
            shrink-0
            rounded-full

            text-xs
            sm:text-sm

            font-medium

            border

            whitespace-nowrap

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