import Hero from "./molecules/Hero";

function App() {
  return (
    <main className="bg-slate-200 h-screen flex justify-center items-center">
      <section className="container mx-auto flex flex-col gap-4 justify-center items-center text-center">
        <Hero />
      </section>
    </main>
  );
}

export default App;
