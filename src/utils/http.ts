import axios from "axios";

// Create Axios instance
const api = axios.create({
  // baseURL: "http://localhost:4000",
  // baseURL: "http://localhost:4000",
  baseURL: "https://straight-libbey-ekaleinvestmentsltd-bc2eddbe.koyeb.app",
  // baseURL:"https://budytalk-backend-main2.vercel.app",
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials:true
});

// Add this constant for image URLs
// export const IMAGE_BASE_URL = "http://localhost:4000/storage/";
export const IMAGE_BASE_URL = "https://straight-libbey-ekaleinvestmentsltd-bc2eddbe.koyeb.app/storage/";
export const PLACEHOLDER_IMAGE_URL = "https://i0.wp.com/port2flavors.com/wp-content/uploads/2022/07/placeholder-614.png?fit=1200%2C800&ssl=1";

// Request Interceptor to add Authorization header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken"); // Get token from local storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(new Error(error.message || "Request failed"))
);

// Response Interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized request, logging out...");
      localStorage.removeItem("authToken"); // Remove token if unauthorized
      // Optionally, redirect user to login
    }
    return Promise.reject(new Error(error.message || "Request failed"));
  }
);

// API CRUD Methods
export const apiRequests = {
  get: (url: string, params?: any) => api.get(url, { params }),
  getWithHeaders: (url: string, params?: any, headers?: any) =>
    api.get(url, { params, headers }),

  post: (url: string, data?: any) => api.post(url, data),
  postWithHeaders: (url: string, data?: any, headers?: any) =>
    api.post(url, data, { headers }),

  put: (url: string, data?: any) => api.put(url, data),
  putWithHeaders: (url: string, data?: any, headers?: any) =>
    api.put(url, data, { headers }),

  patch: (url: string, data?: any) => api.patch(url, data),
  patchWithHeaders: (url: string, data?: any, headers?: any) =>
    api.patch(url, data, { headers }),

  delete: (url: string, _p0?: { reason: string; }) => api.delete(url),
  deleteWithHeaders: (url: string, headers?: any) =>
    api.delete(url, { headers }),

  // Get stored token for decoding
  getToken: () => {
    return localStorage.getItem("authToken");
  },

  // Add login method
  login: (data: { email: string; password: string }) =>
    api.post("auth/admin-login", data),

  // Add logout method
  logout: async () => {
    try {
      // const response = await api.post("/auth/logout");
      localStorage.removeItem("authToken"); // Remove token from local storage
      // window.location.href = "/login"; // Redirect to login page
      // return response.data;
      return true;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Logout error details:", error.response?.data);
        throw error.response?.data || { message: error.message };
      }
      throw { message: "An unknown error occurred" };
    }
  },
  //get all admins
  getAdmins: () => api.get("/admin/admins"),
  //get admin by id
  getAdminById: (id: string) => api.get(`/admin/${id}`),
  //create admin
  createAdmin: (data: any) => api.post("/users/createadmin", data),
  //update admin
  updateAdminPermissions: (id: string | undefined, data: any) => api.put(`/admin/admin/${id}/permissions`, data),
  updateAdmin: (id: string, data: any) => api.put(`/admin/${id}`, data),


  //get all posts
  getPosts: (page:number=1) => api.get(`/admin/posts?page=${page}`),
  //get post by id
  getPostById: (id: string) => api.get(`/admin/posts/${id}`),
  //create post
  createPost: (data: any) => api.post("/posts", data),
  //update post
  updatePost: (id: string, data: any) => api.put(`/posts/${id}`, data),
  //get post comments
  getPostComments: (id: string) => api.get(`/admin/posts/${id}/comments`),
  //create post comment


  //get all content reports
  getContentReports: () => api.get("/admin/reports"),
  //get content report by id
  getContentReportById: (id: string) => api.get(`/admin/reports/${id}`),
  //create content report
  createContentReport: (data: any) => api.post("/admin/reports", data),
  //update content report
  updateContentReport: (id: string, data: any) => api.put(`/admin/reports/${id}`, data),


  //get all users
  getUsers: (page:number=1)=>api.get(`/admin/users?page=${page}`),
  //get single user
  getUserById:(id:string)=> api.get(`admin/users/${id}`),

  //get all legal documents 
  getLegalDocuments: (page:number=1)=>api.get(`/legal-documents?page=${page}`),
  //get legal document by id
  getLegalDocumentById: (id: string) => api.get(`/legal-documents/by-id/${id}`),
  //create legal document
  createLegalDocument: (data: any) => api.post("/admin/legal-documents", data),
  //update legal document
  updateLegalDocument: (id: string, userId: string, data: any) => api.put(`/legal-documents/${id}/user/${userId}`, data),  

};

export default api;