
const API_BASE_URL = "http://localhost:5000/api";

// Common API request function
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

  } catch (error) {
    console.error("Backend connection error:", error);

    throw new Error(
      "Backend se connection nahi ho raha. Check karo ki server port 5000 par running hai."
    );
  }

  const responseText = await response.text();

  let data;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error("Backend ne invalid response bheja hai.");
  }

  if (!response.ok) {
    throw new Error(
      data.message || `Request failed with status ${response.status}`
    );
  }

  return data;
};


// AUTHENTICATION APIs

export const registerUser = (userData) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });

export const loginUser = (userData) =>
  apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify(userData)
  });


// USER APIs

export const getAllUsers = () =>
  apiRequest("/users");

export const getUserProfile = (id) =>
  apiRequest(`/users/${id}`);

export const getMyProfile = () =>
  apiRequest("/users/profile/me");

export const updateMyProfile = (userData) =>
  apiRequest("/users/profile/me", {
    method: "PUT",
    body: JSON.stringify(userData)
  });


// QUESTION APIs

export const getAllQuestions = (params = {}) => {
  const queryParams = new URLSearchParams({
    page: "1",
    limit: "50",
    ...params
  });

  return apiRequest(`/questions?${queryParams.toString()}`);
};

export const getQuestionById = (id) =>
  apiRequest(`/questions/${id}`);

export const createQuestion = (questionData) =>
  apiRequest("/questions", {
    method: "POST",
    body: JSON.stringify(questionData)
  });

export const updateQuestion = (id, questionData) =>
  apiRequest(`/questions/${id}`, {
    method: "PUT",
    body: JSON.stringify(questionData)
  });

export const deleteQuestion = (id) =>
  apiRequest(`/questions/${id}`, {
    method: "DELETE"
  });


// ANSWER APIs

export const createAnswer = (questionId, content) =>
  apiRequest(`/questions/${questionId}/answers`, {
    method: "POST",
    body: JSON.stringify({ content })
  });

export const updateAnswer = (id, content) =>
  apiRequest(`/answers/${id}`, {
    method: "PUT",
    body: JSON.stringify({ content })
  });

export const deleteAnswer = (id) =>
  apiRequest(`/answers/${id}`, {
    method: "DELETE"
  });

export const acceptAnswer = (id) =>
  apiRequest(`/answers/${id}/accept`, {
    method: "PATCH"
  });


// VOTING API

export const voteContent = (voteData) =>
  apiRequest("/votes", {
    method: "POST",
    body: JSON.stringify(voteData)
  });


// MODERATOR APIs

export const getModerationQuestions = () =>
  apiRequest("/moderator/questions");

export const removeModerationQuestion = (id) =>
  apiRequest(`/moderator/questions/${id}`, {
    method: "DELETE"
  });

export const updateModerationStatus = (id, status) =>
  apiRequest(`/moderator/questions/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status })
  });

export default apiRequest;
