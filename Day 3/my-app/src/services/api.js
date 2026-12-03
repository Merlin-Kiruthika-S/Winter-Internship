import axios from 'axios';

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com/", // Replace with your API base URL
  timeout: 10000, // Set a timeout for requests (in milliseconds)
});
export default api;