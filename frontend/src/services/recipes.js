import axios from 'axios'

const baseUrl = '/api/recipes'

const getAll = () => {
  return axios.get(baseUrl).then(response => response.data)
}

const create = (newRecipe) => {
  return axios.post(baseUrl, newRecipe).then(response => response.data)
}

const update = (id, updatedRecipe) => {
  return axios.put(`${baseUrl}/${id}`, updatedRecipe).then(response => response.data)
}

const remove = (id) => {
  return axios.delete(`${baseUrl}/${id}`)
}

const getRandom = (filters) => {
  return axios
    .get(`${baseUrl}/random`, { params: filters })
    .then(response => response.data)
}

const toggleFavourite = (id) => {
  return axios.patch(`${baseUrl}/${id}/favourite`).then(response => response.data)
}

const markCooked = (id) => {
  return axios.post(`${baseUrl}/${id}/cooked`).then(response => response.data)
}

const markUncooked = (id) => {
  return axios.post(`${baseUrl}/${id}/uncooked`).then(response => response.data)
}

export default {
  getAll, create, update, remove, getRandom,
  toggleFavourite, markCooked, markUncooked
}