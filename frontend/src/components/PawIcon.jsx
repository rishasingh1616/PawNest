const PawIcon = ({ className = "h-5 w-5", filled = true }) => (
  <svg viewBox="0 0 64 64" className={className} fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={filled ? 0 : 3}>
    <ellipse cx="32" cy="40" rx="14" ry="12" />
    <ellipse cx="14" cy="24" rx="7" ry="8.5" />
    <ellipse cx="50" cy="24" rx="7" ry="8.5" />
    <ellipse cx="24" cy="12" rx="6" ry="7.5" />
    <ellipse cx="40" cy="12" rx="6" ry="7.5" />
  </svg>
);

export default PawIcon;
