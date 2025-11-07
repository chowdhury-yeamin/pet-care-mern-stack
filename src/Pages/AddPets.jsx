import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

function AddPets() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [type, setType] = useState("");
  const [pets, setPets] = useState([]);

  const fetchPets = () => {
    fetch("http://localhost:5000/pets")
      .then((res) => res.json())
      .then((data) => setPets(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchPets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newPet = { name, type, age: parseInt(age) };
    await fetch("http://localhost:5000/pets", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newPet),
    });

    setName("");
    setType("");
    setAge("");

    fetchPets();
  };

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/pets/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your pet has been remove.",
                icon: "success",
              });

              const remainingPets = pets.filter((pet) => pet._id !== _id);
              setPets(remainingPets);
            }
          });
      }
    });
  };

  return (
    <div className="bg-white min-h-screen text-black">
      <div className=" w-11/12 mx-auto">
        <div className="py-10">
          <h1 className="text-3xl font-bold text-center mb-6">Your Pets</h1><hr />
          <h2 className="text-2xl font-semibold mb-4">
            All Pets {pets.length}
          </h2>
          <ul className="space-y-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <li
                key={pet._id}
                className="flex flex-col px-5 py-3  mb-2 mr-2 bg-sky-600 rounded-2xl"
              >
                <div>
                  <p>
                    <strong>Name</strong>: {pet.name}
                  </p>
                  <p>
                    <strong>Type</strong>: {pet.type}
                  </p>
                  <p>
                    <strong>Age</strong>: {pet.age}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(pet._id)}
                  className="btn btn-outline w-full mt-2 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Remove Pet
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col">
            <label htmlFor="name" className="font-semibold ">
              Pet Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border-2 w-[250px] rounded-xl px-3 py-2"
            />

            <label htmlFor="type" className="font-semibold ">
              Pet Type
            </label>
            <input
              type="text"
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border-2 w-[250px] rounded-xl px-3 py-2 "
            />

            <label htmlFor="age" className="font-semibold ">
              Pet Age
            </label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="border-2 w-[250px] rounded-xl px-3 py-2"
            />

            <button
              type="submit"
              className="cursor-pointer btn btn-primary w-[250px] px-3 py-2 mt-4"
            >
              Add Pet
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddPets;
