export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Blob 1 - Primary green */}
      <div
        className="aurora-blob-1 absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.12]"
        style={{
          background:
            "radial-gradient(circle, rgba(46,125,50,0.4) 0%, rgba(46,125,50,0.1) 50%, transparent 70%)",
        }}
      />
      {/* Blob 2 - Secondary olive */}
      <div
        className="aurora-blob-2 absolute -top-1/3 -right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.10]"
        style={{
          background:
            "radial-gradient(circle, rgba(85,139,47,0.4) 0%, rgba(85,139,47,0.1) 50%, transparent 70%)",
        }}
      />
      {/* Blob 3 - Accent gold */}
      <div
        className="aurora-blob-3 absolute -bottom-1/4 left-1/3 w-[450px] h-[450px] rounded-full opacity-[0.08]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,160,23,0.35) 0%, rgba(212,160,23,0.1) 50%, transparent 70%)",
        }}
      />
    </div>
  );
}
