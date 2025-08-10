export default function Loading() {
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-900 relative">
        <div className="relative flex flex-wrap justify-center items-center max-w-[60px]">
          <div className="absolute inset-[-10px] rounded-full border border-white opacity-20"></div>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 m-0.5 bg-white shadow-[0_0_20px_white] animate-loader"
              style={{ animationDelay: `${0.1 * (i + 1)}s` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
