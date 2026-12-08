const CODE_LINES = [
  "const build = async (idea) => {",
  "  const ui = design(idea);",
  "  const app = await craft(ui);",
  "  return ship(app);",
  "};",
  "",
  "function craft(stack) {",
  "  return react(flutter(stack));",
  "}",
  "",
  "// scalable · performant · clean",
  "export default build;",
  "",
  "if (user.needsMobile) {",
  "  deliver(nativeFeel);",
  "}",
  "",
  "supabase.auth.onChange(() => {",
  "  syncRealtime();",
  "});",
];

const ServiceCodePanel = () => {
  return (
    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-200/20 bg-[#12081f] p-5 shadow-[0_0_60px_rgba(144,104,239,0.25)] sm:p-6 lg:max-w-none">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-200/20 via-transparent to-secondary/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(16,16,16,0.85)_100%)]" />

      <pre className="relative z-10 overflow-hidden font-mono text-[11px] leading-6 text-200/80 sm:text-xs sm:leading-7">
        {CODE_LINES.map((line, index) => (
          <div key={`${index}-${line}`} className="whitespace-pre">
            <span className="mr-4 inline-block w-5 select-none text-secondary/40">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={line.startsWith("//") ? "text-muted" : undefined}>
              {line || " "}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
};

export default ServiceCodePanel;
