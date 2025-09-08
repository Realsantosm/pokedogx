import Image from "next/image";

async function getPokeDogxData() {
  const URL = "https://pokeapi.co/api/v2/pokemon?limit=5";

  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (err) {
    if (err instanceof Error) {
      console.error("Error fetching PokeDogx data:", err.message);
    } else {
      console.error("Unknown error occurred :", err);
    }
    return [];
  }
}

export default async function Home() {
  const pokeDogx = await getPokeDogxData();
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-orange-600">
      <div className="container max-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-orange-500 mx-auto">
          Hello, PoxeDox emoji🐷...!
        </h1>
        <input
          className="mt-4 w-[60%] p-4 text-2xl text-slate-700 center rounded border-2 border-solid border-blue-700 hover:border-orange-500"
          placeholder="Search for the Pokedogx here..."
        />
      </div>
      <div className="container max-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {pokeDogx.results &&
          pokeDogx.results.map(
            (pokemon: { name: string; url: string }, index: number) => (
              <div
                key={index}
                className="border-2 rounded py-4 m-2 text-center text-white"
              >
                <h2 className="text-2xl text-pink-600 font-semibold">
                  {pokemon.name}
                </h2>
                <Image key={index} src={pokemon.url} alt={pokemon.name} className="w-full h-full object-contain" width={250} height={250} />
              </div>
            )
          )}
      </div>
    </div>
  );
}
