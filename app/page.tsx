import Header from "@/components/Header";
import Nav from "@/components/Nav";
import Results from "@/components/Results";
import requests from "@/utils/requests";
import Image from "next/image";

export default async function Home({
  searchParams,
}: {
  searchParams: { genre?: string };
}) {
  const genre = searchParams.genre || "fetchTrending";

  const res = await fetch(
    `https://api.themoviedb.org/3${
      requests[genre]?.url || requests.fetchTrending.url
    }`,
    { cache: "no-store" } // ensures fresh data every request (SSR style)
  );

  const data = await res.json();
  console.log(data);

  return (
    <div>
      <Header />
      <Nav />
      {/* Pass the fetched data to Results */}
      <Results results={data.results} />
    </div>
  );
}
