// src/services/api.jsx

import axios from 'axios'

const API_URL = 'http://localhost:5000'  // change to your backend URL

export async function predictDisease(file) {
  const formData = new FormData()
  formData.append('file', file)

  try {
    const res = await axios.post(`${API_URL}/predict`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data
  } catch (error) {
    console.error(error)
    return {
      disease: 'Unknown',
      description: 'Could not reach the server.',
      cure: 'Please try again later.'
    }
  }
}
