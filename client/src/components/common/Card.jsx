function Card({ children, className = "" }) {
  return (
    <div
      className={`
        bg-white
        rounded-3xl
        border
        border-line
        shadow-[0_8px_30px_rgba(40,45,30,.05)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;