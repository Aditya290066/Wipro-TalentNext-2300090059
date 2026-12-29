const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/students';

async function parseError(response) {
  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }
  const error = new Error(
    payload?.message || `Request failed with status ${response.status}`
  );
  error.status = response.status;
  error.fieldErrors = payload?.fieldErrors || null;
  return error;
}

async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    const networkError = new Error(
      `Unable to reach the Spring Boot backend at ${API_BASE_URL}. Ensure the server is running and CORS allows this origin.`
    );
    networkError.isNetworkError = true;
    throw networkError;
  }

  if (!response.ok) {
    throw await parseError(response);
  }

  if (response.status === 204) {
    return null;
  }
  return response.json();
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function fetchStudents() {
  return request(API_BASE_URL);
}

export function searchStudents(keyword) {
  const encoded = encodeURIComponent(keyword.trim());
  return request(`${API_BASE_URL}/search?keyword=${encoded}`);
}

export function createStudent(student) {
  return request(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(student),
  });
}

export function updateStudent(studentId, student) {
  return request(`${API_BASE_URL}/${studentId}`, {
    method: 'PUT',
    body: JSON.stringify(student),
  });
}

export function deleteStudent(studentId) {
  return request(`${API_BASE_URL}/${studentId}`, {
    method: 'DELETE',
  });
}
