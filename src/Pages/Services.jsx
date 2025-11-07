import React, { useState, useEffect } from "react";

const PetServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/services")
      .then((res) => res.json())
      .then((data) => {
        setServices(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <span className="loading loading-spinner loading-xl"></span>;
  }

  return (
    <div className="bg-white">
      <h1 className="text-4xl font-bold text-center py-4 text-black">
        Ours Pet Services
      </h1>
      <hr className="text-gray-300" />
      <div className="pet-services text-black py-8 px-8  grid grid-cols-1 mx-auto gap-4  md:grid-cols-2 lg:grid-cols-3 ">
        {services.map((service) => (
          <div
            key={service.id}
            className="service-card bg-sky-200 px-4 py-3 rounded-2xl"
          >
            <h3>
              <strong>Service Name:</strong> {service.name}
            </h3>
            <p>
              <strong>Description:</strong> {service.description}
            </p>
            <p>
              <strong>Category:</strong> {service.category}
            </p>
            <p>
              <strong>Price:</strong> ${service.price}
            </p>
            <p>
              <strong>Rating:</strong> ⭐{service.avgRating}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetServices;
