import { notFound } from "next/navigation";

/** Every address that does not exist. It shows not-found.tsx in the right language. */
export default function Lost() {
  notFound();
}
