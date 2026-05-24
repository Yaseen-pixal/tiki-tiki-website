import { useEffect, useRef, useState } from "react";

export default function TikiTikiWebsite() {
  const galleryImages = [
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1974&auto=format&fit=crop",
  ];

  const menuItems = [
    {
      name: "Volcano Burger",
      description: "Flame grilled beef, pineapple slaw, spicy island sauce",
      price: "$18",
    },
    {
      name: "Island Coconut Shrimp",
      description: "Crispy shrimp served with sweet chili coconut dip",
      price: "$16",
    },
    {
      name: "Dragon Fruit Mojito",
      description: "Fresh mint, dragon fruit, lime, tropical rum blend",
      price: "$14",
    },
  ];

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -90;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden scroll-smooth">

      {/* Header */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-orange-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-black text-orange-400 tracking-widest">
            TIKI TIKI
          </h1>

          <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
            <button
              aria-label="View menu section"
              onClick={() => scrollToSection('menu')}
              className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-black"
            >
              View Menu
            </button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-orange-400">
              Gallery
            </button>
            <button onClick={() => scrollToSection('events')} className="hover:text-orange-400">
              Events
            </button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-orange-400">
              Contact
            </button>
          </div>

          <a
            href="tel:+17805551234"
            className="bg-orange-500 hover:bg-orange-400 transition px-5 py-3 rounded-xl font-bold"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* Hero */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black tracking-wide text-orange-400">
            TIKI TIKI
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-200">
            Edmonton's immersive tropical dining experience. Exotic cocktails, island-inspired food, and nightlife.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
            <button
              aria-label="Reserve a table"
              onClick={() => scrollToSection('contact')}
              className="bg-orange-500 hover:bg-orange-400 transition px-8 py-4 rounded-2xl font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-black"
            >
              Reserve a Table
            </button>

            <button
              aria-label="View menu section"
              onClick={() => scrollToSection('menu')}
              className="border border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-black"
            >
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-5xl font-bold text-orange-400">What People Say</h2>
          <p className="text-gray-400 mt-4">Real experiences from guests</p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <p className="text-gray-300 mb-4">
              "Amazing atmosphere — feels like a tropical escape in the city."
            </p>
            <span className="text-orange-400 font-semibold">— Sarah M.</span>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <p className="text-gray-300 mb-4">
              "Best cocktails and vibe in Edmonton. Perfect for nights out."
            </p>
            <span className="text-orange-400 font-semibold">— Jason K.</span>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
            <p className="text-gray-300 mb-4">
              "The redesign of their experience online would make this place blow up."
            </p>
            <span className="text-orange-400 font-semibold">— Amanda L.</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-bold text-orange-400 mb-6">Escape The Ordinary</h2>
            <p className="text-gray-300 text-lg mb-6">
              Tiki Tiki blends tropical atmosphere, handcrafted cocktails, and bold island flavors.
            </p>
            <p className="text-gray-400">
              Located in Edmonton’s Whyte Avenue area.
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
            alt="Cocktails"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-24 px-6 bg-zinc-950 scroll-mt-28">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-5xl font-bold text-orange-400">Featured Menu</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {menuItems.map((item, i) => (
            <div key={i} className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800">
              <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
              <p className="text-gray-400 mb-4">{item.description}</p>
              <span className="text-orange-400 font-bold">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {galleryImages.map((img, i) => (
            <img key={i} src={img} className="rounded-3xl h-80 object-cover" />
          ))}
        </div>
      </section>

      {/* Events */}
      <section id="events" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-orange-400 mb-10">Weekly Events</h2>
          <p className="text-gray-400">Live DJs and themed nights every week.</p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-10 px-6 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto flex justify-between">
          <div>
            <h3 className="text-orange-400 font-bold text-xl">TIKI TIKI</h3>
            <a href="tel:+17805551234" className="text-gray-400">(780) 555-1234</a>
          </div>

          <div className="text-gray-400">Whyte Avenue • Edmonton</div>
        </div>
      </footer>

    </div>
  );
}
