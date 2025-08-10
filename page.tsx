import SearchForm from "@/components/SearchForm";
export default async function Home({searchParams}: {
    searchParams: Promise<{query?: string}>
}) {
    const query = (await searchParams).query;


  return (
    <>
        <section className="pink_container">
        <h1 className="heading">Pitch Your Startup, <br/> Connect With Entrepreneurs</h1>
            <p className="sub-hading !max-w-3xl">
                Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
            </p>
            <SearchForm query={query} />

            <div className="flex items-center justify-center h-screen bg-gray-100">
                <h1 className="text-4xl font-bold text-blue-600">Hello, Tailwind CSS!</h1>
            </div>
    </section>


    </>
  );
}



