import { RefreshCcw } from "lucide-react";

export default function ErrorMessage({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="my-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center">
      <p className="text-zinc-300">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2.5 text-sm font-semibold transition hover:bg-red-400"
        >
          <RefreshCcw size={16} />
          Try again
        </button>
      )}
    </div>
  );
}