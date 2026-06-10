import axios from 'axios'



const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL
});




const refreshAccessToken = async () => {

    const refresh = localStorage.getItem("refresh")

    if (!refresh) {
    throw new Error("No refresh token found");
  }

    const response = await axios.post(
        "https://lms-lkjq.onrender.com/auth/refreshAccessToken/",
        // "http://127.0.0.1:8000/auth/refreshAccessToken/",
        {
            refresh: refresh
        }
    )

    return response.data.access
}


// Add a request interceptor
api.interceptors.request.use(
  function (config) {
    // Do something before the request is sent

    const token = localStorage.getItem('accessToken')
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;

  },
  function (error) {
    // Do something with the request error
    
    
    return Promise.reject(error);
  }
);








api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        console.log("Access token expired");
        console.log("Refreshing token...");

        const newAccessToken = await refreshAccessToken();

        console.log("New Access Token:", newAccessToken);

        localStorage.setItem(
          "accessToken",
          newAccessToken
        );

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return api(originalRequest);

      } catch (refreshError) {
        console.log("Refresh token expired");

        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        alert("Session expired. Please login again.");

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;




