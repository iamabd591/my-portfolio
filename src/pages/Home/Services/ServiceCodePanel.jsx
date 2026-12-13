import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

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

const FULL_CODE = CODE_LINES.join("\n");
const CHAR_MS = 16;

const ServiceCodePanel = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let index = 0;
    let frameId = 0;
    let last = performance.now();

    const tick = (now) => {
      if (now - last >= CHAR_MS) {
        index = Math.min(index + 1, FULL_CODE.length);
        setTyped(FULL_CODE.slice(0, index));
        last = now;
        if (index >= FULL_CODE.length) {
          setDone(true);
          return;
        }
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  const visibleLines = typed.length === 0 ? [""] : typed.split("\n");

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-200/25 bg-[#12081f] p-4 shadow-[0_0_40px_rgba(144,104,239,0.18)] sm:p-5 lg:mx-0 lg:max-w-none lg:p-6"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-200/15 via-transparent to-transparent" />

      <pre className="relative z-10 min-h-[16rem] overflow-x-auto font-mono text-[11px] leading-6 text-200/85 sm:min-h-[18rem] sm:text-xs sm:leading-7">
        {visibleLines.map((line, index) => {
          const isLast = index === visibleLines.length - 1;
          return (
            <div key={index} className="whitespace-pre">
              <span className="mr-3 inline-block w-5 select-none text-secondary/35 sm:mr-4">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={line.startsWith("//") ? "text-muted" : undefined}>
                {line || (isLast && !done ? "" : " ")}
              </span>
              {isLast && !done && (
                <span
                  className="ml-0.5 inline-block h-[1.05em] w-[0.55ch] translate-y-[0.15em] bg-200 align-baseline animate-pulse"
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </pre>
    </div>
  );
};

export default ServiceCodePanel;
