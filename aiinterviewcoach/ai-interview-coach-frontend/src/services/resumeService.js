import api from "../api/axios";

export const uploadResume = (formData) => {

    const token = localStorage.getItem("token");

    return api.post(
        "/api/resume/upload",
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data"
            }
        }
    );
};