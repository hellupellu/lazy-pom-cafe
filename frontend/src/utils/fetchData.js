const API_URL = "/api/v1";

/** Send API request to the backend and return the response data.
 * @param {string} path - The API endpoint path (e.g., "/users").
 * @param {Object} [options] - The fetch options (method, headers, body, etc.).
 * @returns {Promise<object>} - The response data from the API.
 * @throws {Error} - If the request fails or the response is not ok.
 */
const fetchData = async (path, options = {}) => {
  const token = localStorage.getItem("adminToken");
  const headers = { ...options.headers };
  if (options.body) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(API_URL + path, {
    ...options,
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    // the response had no JSON body
  }
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }
  return data;
};

export default fetchData;
