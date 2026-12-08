const AboutInfoGrid = ({ items }) => {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2 sm:gap-x-16 lg:gap-x-20">
      {items.map(({ label, value }, index) => {
        const isRightCol = index % 2 === 1;

        return (
          <div
            key={label}
            className={`min-w-96 space-y-1 ${
              isRightCol ? "sm:pl-4 " : ""
            }`}
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {label}
            </p>
            <p className="break-all text-sm font-semibold text-foreground">
              {value}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default AboutInfoGrid;
