import React from "react";

const HomePage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-400 to-blue-500 text-white min-h-screen flex flex-col justify-center items-center text-center px-6 relative">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Love, Care & Happiness for Your Pets
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Expert pet care services to keep your furry friends healthy and happy.
        </p>
        <img
          src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1200&q=80"
          alt="Pets"
          className="mt-10 rounded-xl shadow-lg max-w-full h-96 object-cover"
        />
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition text-center">
            <img
              src="https://images.unsplash.com/photo-1601758123927-8c5d9147aa5b?auto=format&fit=crop&w=400&q=80"
              alt="Pet Sitting"
              className="mx-auto mb-4 rounded-lg h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Pet Sitting</h3>
            <p>
              Reliable care for your pets while you're away. Safe and loving
              environment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition text-center">
            <img
              src="https://images.unsplash.com/photo-1612190697244-407c0c6e90b8?auto=format&fit=crop&w=400&q=80"
              alt="Vet Care"
              className="mx-auto mb-4 rounded-lg h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Vet Care</h3>
            <p>
              Professional veterinary services to ensure your pet’s health and
              wellness.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition text-center">
            <img
              src="https://images.unsplash.com/photo-1592194996308-3bafc7a9c1f7?auto=format&fit=crop&w=400&q=80"
              alt="Pet Grooming"
              className="mx-auto mb-4 rounded-lg h-40 w-full object-cover"
            />
            <h3 className="text-xl font-semibold mb-2">Pet Grooming</h3>
            <p>
              Top-notch grooming services to make your pets look and feel their
              best.
            </p>
          </div>
        </div>
      </section>


      {/* About Us Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 text-white">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="mb-4">
            At PetCare, we believe every pet deserves love and attention. Our
            expert team provides comprehensive pet care tailored to your pet's
            needs.
          </p>
          <p>
            From vet visits to grooming, we are dedicated to making your pet's
            life happier and healthier.
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-green-50 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              text: "Amazing service! My dog loves their grooming sessions and the staff is super friendly.",
              name: "Sarah K.",
            },
            {
              text: "PetCare helped me find a reliable sitter while I was on vacation. Highly recommended!",
              name: "James L.",
            },
            {
              text: "The vet services are excellent. My cat received great care and attention.",
              name: "Emily R.",
            },
          ].map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
            >
              <p className="mb-4">{t.text}</p>
              <h4 className="font-semibold">— {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Blog / Tips Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">
          Pet Care Tips & Articles
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              img: "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=400&q=80",
              title: "5 Tips to Keep Your Dog Healthy",
            },
          ].map((b, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-xl transition"
            >
              <img
                src={b.img}
                alt={b.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{b.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing / Packages Section */}
      <section className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Our Packages</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: "Basic",
              price: "$29/mo",
              features: ["Pet Sitting", "Basic Grooming"],
            },
            {
              title: "Standard",
              price: "$49/mo",
              features: ["Pet Sitting", "Grooming", "Vet Consultation"],
            },
            {
              title: "Premium",
              price: "$79/mo",
              features: ["All Services Included", "Priority Support"],
            },
          ].map((p, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition text-center"
            >
              <h3 className="text-2xl font-bold mb-2">{p.title}</h3>
              <p className="text-3xl font-semibold mb-4">{p.price}</p>
              <ul className="mb-4">
                {p.features.map((f, j) => (
                  <li key={j}>{f}</li>
                ))}
              </ul>
              <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition">
                Book Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Partners / Logos Section */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Trusted Partners
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-10 max-w-6xl mx-auto">
          {[
            "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
          ].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt={`Partner ${i}`}
              className="h-12 object-contain"
            />
          ))}
        </div>
      </section>

      {/* Newsletter / CTA Section */}
      <section className="py-20 bg-blue-500 text-white text-center px-6">
        <h2 className="text-4xl font-bold mb-4">Join Our PetCare Community</h2>
        <p className="mb-6">
          Subscribe to get the latest tips and services for your beloved pets.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-l-lg text-gray-800"
          />
          <button className="bg-white text-blue-500 px-6 py-2 rounded-r-lg font-semibold hover:bg-gray-100 transition">
            Subscribe
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
