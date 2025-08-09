const axios = require('axios')

module.exports = async function fetchData() {
  try {
    const response = await axios.get("https://api.github.com/users")
    return response.data
  } catch (error) {
    console.error('Error fetching data:', error)
    throw error
  }
}
