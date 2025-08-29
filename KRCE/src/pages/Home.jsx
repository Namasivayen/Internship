function Home() {
  return (
    <div className="p-6 space-y-12">
      {/* Banner */}
      <section className="bg-blue-100">
        <h2 className="text-3xl">Welcome to My Website</h2>
        <p className="mt-2">Building with React + Vite 🚀</p>
      </section>

      {/* Highlights */}
      <section>
        <h3 className="text-2xl">Highlights</h3>
        <ul className="list-disc space-y-1">
          <li>Fast Development</li>
          <li>Reusable Components</li>
          <li>Modern UI</li>
        </ul>
      </section>

      {/* Services */}
      <section>
        <h3 className="text-2xl">Our Services</h3>
        <p>We provide web development, app design, and more.</p>
      </section>

      {/* Testimonials */}
      <section>
        <h3 className="text-2xl">Testimonials</h3>
        <blockquote className="italic">"Best service ever!" – A Happy Client</blockquote>
      </section>
    </div>
  );
}

export default Home;
