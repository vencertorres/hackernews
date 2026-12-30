import { Link } from "@tanstack/react-router";

export default function Error() {
  return (
    <>
      <title>404 | Hacker News</title>

      <h1>404</h1>

      <p>Not Found</p>

      <Link to="/">&lt;&lt; Go back home</Link>
    </>
  );
}
