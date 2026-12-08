const AboutTabs = ({ tabs, activeId, onChange }) => {
  return (
    <div className="border-b border-border">
      <div className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-8">
        {tabs.map(({ id, label }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={`relative pb-3 text-xs font-semibold uppercase tracking-wide transition-colors sm:text-sm ${
                isActive
                  ? "text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {label}
              {isActive && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 bg-200" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AboutTabs;
