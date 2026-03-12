export default function Home() {
  return (
    <main className="relative h-screen w-full flex items-center justify-center bg-black">

      {/* Landing page image */}
      <img
        src="/hero.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Waitlist button */}
      <a
        href="/waitlist"
        className="absolute bottom-24 bg-white/30 backdrop-blur-md text-white px-12 py-4 rounded-full text-lg hover:bg-white/40 transition"
      >
        join waitlist
      </a>

    </main>
  );
}