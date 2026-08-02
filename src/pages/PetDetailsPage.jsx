import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getPetById, deletePetById } from "../services/petServices";
import { Link } from "react-router";
function PetDetailsPage() {
  const [pet, setPet] = useState(null);
  const navigate = useNavigate();

  const { id } = useParams();

  async function loadPetDetails() {
    const response = await getPetById(id);
    try {
      console.log("id", id);
      console.log("response", response);
      setPet(response);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    loadPetDetails();
  }, []);

  async function handleDeletePet() {
    try {
      await deletePetById(id);
      navigate("/all-pets");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      {pet && (
        <>
          <p>Name: {pet.name}</p>
          <p>Age: {pet.age}</p>
          <p>Breed: {pet.breed}</p>
          <button onClick={handleDeletePet}>Delete Pet</button>
          <Link to={`/edit-pet/${id}/edit`}>Edit Pet</Link>
        </>
      )}
    </div>
  );
}
export default PetDetailsPage;
