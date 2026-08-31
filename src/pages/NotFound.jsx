import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="grid min-h-[75vh] place-items-center px-4 text-center">
      <div>
        <p className="text-7xl font-black text-red-500">404</p>
        <h1 className="mt-4 text-3xl font-black">Page not found</h1>
        <p className="mt-2 text-zinc-500">Looks like this scene got deleted.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-red-500 px-6 py-3 font-bold hover:bg-red-400"
        >
          Back Home
        </Link>
      </div>
    </section>
  );
}