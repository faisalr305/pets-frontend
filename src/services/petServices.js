import Axios from "axios";
const api = Axios.create({
  baseURL: import.meta.env.VITE_BACKEND_SERVER_URL,
});

async function getAllPets() {
  try {
    const response = await api.get("/pet");
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

async function getPetById(id) {
  const response = await api.get(`/pet/${id}`);
  console.log("response.data", response.data);
  return response.data;
}

async function deletePetById(id) {
  const response = await api.delete(`/pet/${id}`);
  return response.data;
}
async function updatePet(id, body) {
  const response = await api.put(`/pet/${id}`, body);
  return response.data;
}
export { getAllPets, getPetById, deletePetById, updatePet };
