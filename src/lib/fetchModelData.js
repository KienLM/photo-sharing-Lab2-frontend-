/** Fetch a model from the Lab 2 backend. */
async function fetchModel(url) {
  const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:8081";
  const response = await fetch(`${apiUrl}${url}`);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export default fetchModel;
