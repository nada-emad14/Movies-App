import { Film, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const submit = (e) => {
    e.preventDefault();
    const value = query.trim();
    if (value) navigate(`/search?query=${encodeURIComponent(value)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07070a]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-red-500 shadow-lg shadow-red-950/40">
            <Film size={20} />
          </span>
          <span className="hidden text-lg font-black sm:block">Cine<span className="text-red-500">Verse</span></span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link className="text-sm font-medium text-zinc-300 transition hover:text-white" to="/">Home</Link>
          <a className="text-sm font-medium text-zinc-300 transition hover:text-white" href="/#trending">Trending</a>
          <a className="text-sm font-medium text-zinc-300 transition hover:text-white" href="/#popular">Popular</a>
          <a className="text-sm font-medium text-zinc-300 transition hover:text-white" href="/#top-rated">Top Rated</a>
        </div>

        <form onSubmit={submit} className="ml-auto hidden w-full max-w-sm items-center rounded-full border border-white/10 bg-white/[0.05] px-4 md:flex">
          <Search size={18} className="text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies..."
            className="w-full bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-zinc-600"
          />
        </form>

        <button
          onClick={() => setOpen((v) => !v)}
          className="ml-auto rounded-xl p-2 text-zinc-300 hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Search />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 py-4 md:hidden">
          <form onSubmit={submit} className="flex items-center rounded-xl border border-white/10 bg-white/[0.05] px-3">
            <Search size={18} className="text-zinc-500" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies..."
              className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-zinc-600"
            />
          </form>
          <div className="mt-4 flex gap-4 overflow-x-auto">
            <Link to="/" className="text-sm text-zinc-300">Home</Link>
            <a href="/#trending" className="text-sm text-zinc-300">Trending</a>
            <a href="/#popular" className="text-sm text-zinc-300">Popular</a>
            <a href="/#top-rated" className="text-sm text-zinc-300">Top Rated</a>
          </div>
        </div>
      )}
    </header>
  );
}