import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getPetById, createPet } from "../services/petServices";
import Axios from "axios";
function EditPetPages() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    breed: "",
  });
  const { id } = useParams();
  const navigate = useNavigate();
  async function loadPetDetails() {
    const response = await getPetById(id);
    try {
      console.log("id", id);
      console.log("response", response);
      setFormData(response);
    } catch (err) {
      console.log(err);
    }
  }
  useEffect(() => {
    loadPetDetails();
  }, []);
  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await Axios.post(
        `${import.meta.env.VITE_BACKEND_SERVER_URL}/pet`,
        formData,
      );
      console.log(response.data);
      navigate("/all-pets");
    } catch (error) {
      console.error(error);
    }
  }
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  return (
    <div>
      <h1>Edit Pet </h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <br />

        <label htmlFor="age">age</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
        <br />
        <label htmlFor="breed">breed</label>
        <input
          type="text"
          id="breed"
          name="breed"
          value={formData.breed}
          onChange={handleChange}
        />
        <br />
        <button type="submit">update pet</button>
      </form>
    </div>
  );
}

export default EditPetPages;
