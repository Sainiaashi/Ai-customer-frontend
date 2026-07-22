import api from "../api/axios";

export const registerUser = (user) => {
    return api.post("/api/auth/register", user);
};

export const loginUser = (user) => {
    return api.post("/api/auth/login", user);
};