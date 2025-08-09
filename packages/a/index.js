const b = require('b')

async function fetchData() {
  try {
    const data = await b()
    return data
  } catch (error) {
    console.error('Error fetching data:', error)
    throw error
  }
}

fetchData()
  .then(data => console.log('Data fetched successfully:', data.map(user => user.login).join(', ')))
  .catch(error => console.error('Error fetching data:', error))