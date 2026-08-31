import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Section({ title, subtitle, children, link }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
        </div>
        {link && (
          <Link
            to={link}
            className="hidden items-center gap-1 text-sm font-semibold text-red-400 transition hover:text-red-300 sm:flex"
          >
            Explore <ArrowRight size={16} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}