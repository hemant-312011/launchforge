export default function GlowOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="
          absolute left-[10%] top-[-15%]
          h-80 w-80 rounded-full
          bg-violet-400/15
          blur-[120px]
          transition-all duration-700
          dark:bg-violet-500/20
        "
      />

      <div
        className="
          absolute right-[5%] top-[10%]
          h-72 w-72 rounded-full
          bg-sky-400/10
          blur-[120px]
          transition-all duration-700
          dark:bg-cyan-400/15
        "
      />

      <div
        className="
          absolute bottom-[-10%] left-[40%]
          h-72 w-72 rounded-full
          bg-fuchsia-400/10
          blur-[120px]
          transition-all duration-700
          dark:bg-pink-500/10
        "
      />
    </div>
  );
}
