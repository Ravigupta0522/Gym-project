import axios from 'axios';

const 
API = axios.create({
  baseURL: 'http://localhost:4000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT Token from localStorage if exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gymToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
  getProfile: () => API.get('/auth/me'),
  checkIn: () => API.put('/auth/attendance'),
  subscribePlan: (subscriptionData) => API.put('/auth/membership', subscriptionData),
  getAllUsers: () => API.get('/auth/users'),
  updateUser: (id, update) => API.put(`/auth/users/${id}`, update),
  deleteUser: (id) => API.delete(`/auth/users/${id}`),
  // Profile image upload — base64 string backend ko send karo
  updateProfileImage: (base64String) => API.put('/auth/profile-image', { avatar: base64String }),
  // Profile image remove — avatar ko database se hata do (DELETE route)
  removeProfileImage: () => API.delete('/auth/profile-image'),
  updateProfile: (profileData) => API.put('/auth/profile', profileData),
};

// Settings endpoints
export const settingsAPI = {
  get: () => API.get('/settings'),
  update: (data) => API.put('/settings', data),
};


// Members endpoints (Admin member CRUD)
export const membersAPI = {
  getAll: () => API.get('/members'),
  create: (data) => API.post('/members', data),
  update: (id, data) => API.put(`/members/${id}`, data),
  delete: (id) => API.delete(`/members/${id}`),
};

// Trainers endpoints
export const trainersAPI = {
  getAll: () => API.get('/trainers'),
  create: (data) => API.post('/trainers', data),
  update: (id, data) => API.put(`/trainers/${id}`, data),
  delete: (id) => API.delete(`/trainers/${id}`),
};

// Classes endpoints
export const classesAPI = {
  getAll: () => API.get('/classes'),
  create: (data) => API.post('/classes', data),
  update: (id, data) => API.put(`/classes/${id}`, data),
  delete: (id) => API.delete(`/classes/${id}`),
  book: (id) => API.post(`/classes/${id}/book`),
  cancel: (id) => API.post(`/classes/${id}/cancel`),
};

// Plans endpoints
export const plansAPI = {
  getAll: () => API.get('/plans'),
  create: (data) => API.post('/plans', data),
  update: (id, data) => API.put(`/plans/${id}`, data),
  delete: (id) => API.delete(`/plans/${id}`),
};

// ─ Shared: direct URL download helper (uses server Content-Disposition for filename) ──
// Edge/Chrome mein correct filename aata hai is approach se
function openDownload(path, withToken = false) {
  const base = 'http://localhost:4000/api';
  let url = `${base}${path}`;
  if (withToken) {
    const token = localStorage.getItem('gymToken');
    if (token) url += `?token=${encodeURIComponent(token)}`;
  }
  // New tab mein open karo — browser Content-Disposition header padh ke
  // automatically correct name se download karega (fitelite_payments_2026-06-16.pdf)
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// Payments endpoints
export const paymentsAPI = {
  getAll: () => API.get('/payments'),
  getMy: () => API.get('/payments/my'),
  create: (data) => API.post('/payments', data),
  adminCreate: (data) => API.post('/payments/admin', data),
  // PDF download — token URL mein pass hoga (queryTokenAuth backend mein handle karega)
  exportPDF: () => openDownload('/payments/export/pdf', true),
  // CSV download (backup)
  exportCSV: () => openDownload('/payments/export/csv', true),
};


// Blogs endpoints
export const blogsAPI = {
  getAll: () => API.get('/blogs'),
  create: (data) => API.post('/blogs', data),
  update: (id, data) => API.put(`/blogs/${id}`, data),
  delete: (id) => API.delete(`/blogs/${id}`),
};

// Diets endpoints
export const dietsAPI = {
  getAll: () => API.get('/diets'),
  create: (data) => API.post('/diets', data),
  update: (id, data) => API.put(`/diets/${id}`, data),
  delete: (id) => API.delete(`/diets/${id}`),
};

// Attendance endpoints
export const attendanceAPI = {
  // Get today's attendance (admin)
  getToday: () => API.get('/attendance/today'),
  // Get all attendance records with optional filters (admin)
  getAll: (params) => API.get('/attendance', { params }),
  // QR self check-in (member)
  qrCheckin: () => API.post('/attendance/qr-checkin'),
  // Admin scans QR (contains userId)
  scanQR: (scannedUserId) => API.post('/attendance/scan', { scannedUserId }),
  // Manual check-in by name or userId (admin)
  manualCheckin: (data) => API.post('/attendance/manual-checkin', data),
  // Check-out
  checkout: (id) => API.put(`/attendance/${id}/checkout`),
  // Get QR token payload for member
  getQrToken: () => API.get('/attendance/qr-token'),
};

// Workouts endpoints
export const workoutsAPI = {
  getAll: () => API.get('/workouts'),
  create: (data) => API.post('/workouts', data),
  update: (id, data) => API.put(`/workouts/${id}`, data),
  delete: (id) => API.delete(`/workouts/${id}`),
};

// Dashboard endpoints
export const dashboardAPI = {
  getStats: () => API.get('/dashboard'),
};

// Reports endpoints
export const reportsAPI = {
  getReports: () => API.get('/reports'),
};

// Newsletter Subscribe
export const subscribeAPI = {
  subscribe: (email) => API.post('/subscribe', { email }),
};

// Contact Form
export const contactAPI = {
  submit: (data) => API.post('/contact', data),
  getAll: () => API.get('/contact'),
  updateStatus: (id, status) => API.put(`/contact/${id}/status`, { status }),
  delete: (id) => API.delete(`/contact/${id}`),
  // Contact PDF - no auth needed, direct URL se download hoga
  exportPDF: () => openDownload('/contact/export/pdf', false),
  // CSV backup
  exportCSV: () => openDownload('/contact/export/csv', false),
};

export default API;
