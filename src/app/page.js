import Hero from "./components/Hero.jsx";
import Kartu from "./components/kartu.jsx";
import Footer from "./components/footer.jsx";


export default function Home() {
  return (
    <>
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Hero
          nama="Maica Aprilia Qirania Putri"
          tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
        />

        <section className="mt-10 space-y-6">
          <Kartu />
        </section>
      </main>

      <Footer />
    </>
  );
}