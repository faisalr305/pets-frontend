import { useState, useEffect } from "react";
import { getAllPets } from "../services/petServices";
import { Link } from "react-router";
function AllPetsPages() {
  const [pets, setPets] = useState([]);
  async function loadPets() {
    try {
      const response = await getAllPets();
      setPets(response);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    loadPets();
  }, []);
  return (
    <div>
      <h1>All Pets</h1>
      {pets.map((onepet) => (
        <div key={onepet.id}>
          <h2>name: {onepet.name}</h2>
          <p>age: {onepet.age}</p>
          <p>breed: {onepet.breed}</p>
          <Link to={`/pets-details/${onepet._id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default AllPetsPages;
