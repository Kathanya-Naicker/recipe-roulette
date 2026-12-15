import axios from 'axios'

const baseUrl = '/api/recipes'

const getAll = () => {
  return axios.get(baseUrl).then(response => response.data)
}

const create = (newRecipe) => {
  return axios.post(baseUrl, newRecipe).then(response => response.data)
}

export default { getAll, create }