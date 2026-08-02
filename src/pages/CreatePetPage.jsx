import Axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
function CreatePetPage() {
  const [pet, setPet] = useState({
    name: "",
    age: "",
    breed: "",
  });
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await Axios.post(
        `${import.meta.env.VITE_BACKEND_SERVER_URL}/pet`,
        pet,
      );
      console.log(response.data);
      navigate("/all-pets");
    } catch (error) {
      console.error(error);
    }
  }
  function handleChange(event) {
    setPet({ ...pet, [event.target.name]: event.target.value });
  }

  return (
    <div>
      <h1>Create Pet Page</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={pet.name}
          onChange={handleChange}
        />
        <br />

        <label htmlFor="age">age</label>
        <input
          type="number"
          id="age"
          name="age"
          value={pet.age}
          onChange={handleChange}
        />
        <br />
        <label htmlFor="breed">breed</label>
        <input
          type="text"
          id="breed"
          name="breed"
          value={pet.breed}
          onChange={handleChange}
        />
        <br />
        <button type="submit">Create Pet</button>
      </form>
    </div>
  );
}

export default CreatePetPage;
