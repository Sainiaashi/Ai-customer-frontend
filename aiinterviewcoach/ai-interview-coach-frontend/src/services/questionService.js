import api from "../api/axios";

export const getQuestions = () => {

    const token = localStorage.getItem("token");

    return api.get(
        "/api/questions",
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
};