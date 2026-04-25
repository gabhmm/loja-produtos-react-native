import api from "./api";

export async function getUsers() {
  try {
    const response = await api.get("/users");
    return {
      data: response.data,
      success: true,
    };
  } catch (error) {
    return {
      error: error.message,
      success: false,
    };
  }
}

export async function login(username, password) {
  try {
    const response = await api.post("/auth/login", {
      username,
      password,
    });

    return {
      data: response.data,
      success: true,
    };
  } catch (error) {
    return {
      error: error.message,
      success: false,
    };
  }
}