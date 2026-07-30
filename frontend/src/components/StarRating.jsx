const StarRating = ({ value = 0, count }) => {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex items-center gap-1">
      <div className="flex text-biscuit-dark">
        {stars.map((s) => (
          <span key={s}>{s <= Math.round(value) ? "★" : "☆"}</span>
        ))}
      </div>
      {typeof count === "number" && <span className="text-xs text-ink/50">({count})</span>}
    </div>
  );
};

export default StarRating;
