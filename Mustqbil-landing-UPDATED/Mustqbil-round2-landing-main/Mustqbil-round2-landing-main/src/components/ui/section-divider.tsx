export function SectionDivider() {
  return (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent my-8" />
  );
}

export function AnimatedSectionDivider() {
  return (
    <div className="relative w-full h-12 flex items-center justify-center my-12">
      <style>{`
        @keyframes pulse-flow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        .divider-line {
          animation: pulse-flow 3s ease-in-out infinite;
        }
      `}</style>
      <div className="divider-line absolute w-96 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      <div className="relative z-10 w-2 h-2 bg-blue-500 rounded-full" />
    </div>
  );
}
