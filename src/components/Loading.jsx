export default function Loading({ text = "Loading movies..." }) {
  return (
    <div className="flex min-h-[260px] flex-col items-center justify-center gap-4">
      <div className="spinner" />
      <p className="text-sm text-zinc-400">{text}</p>
    </div>
  );
}