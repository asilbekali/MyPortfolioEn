import Link from "next/link";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap blog">
        <h1>There’s nothing at this address</h1>
        <p className="lead">The page may have been moved or removed.</p>
        <p>
          <Link className="btn btn-main" href="/">
            Go to the home page
          </Link>
        </p>
      </main>
    </>
  );
}
