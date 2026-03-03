import axios from 'axios';

// const API = axios.create({
//   baseURL: '/api',
//   withCredentials: true,
//   headers: { 'Content-Type': 'application/json' },
// });


const API = axios.create({
  baseURL: '/api',
  withCredentials: true,
});



// Auth
export const login = (email, password) => API.post('/auth/login', { email, password });
export const logout = () => API.post('/auth/logout');
export const getMe = () => API.get('/auth/me');
export const registerAdmin = (data) => API.post('/auth/register', data);

// Cards
export const getCards = (params) => API.get('/cards', { params });
export const getCardById = (id) => API.get(`/cards/${id}`);

// Categories
export const getCategories = () => API.get('/categories');
export const getCategoryById = (id) => API.get(`/categories/${id}`);

// Banks
export const getBanks = () => API.get('/banks');
export const getBankById = (id) => API.get(`/banks/${id}`);

// News
export const getNews = (params) => API.get('/news', { params });
export const getNewsById = (id) => API.get(`/news/${id}`);

// Posts (Blog)
export const getPosts = (params) => API.get('/posts', { params });
export const getPostById = (id) => API.get(`/posts/${id}`);

// Reviews
export const getReviewsByCard = (cardId) => API.get(`/reviews/${cardId}`);
export const addReview = (cardId, data) => API.post(`/reviews/${cardId}`, data);
export const getAllReviews = () => API.get('/reviews');

// Settings (public)
export const getSettings = () => API.get('/settings');

// Ads (public by slot)
export const getAdsBySlot = (slot) => API.get(`/ads/slot/${slot}`);


// Affiliates (public active only)
export const getAffiliates = () => API.get('/affiliates', { params: { active: 'true' } });

// Newsletter
export const subscribeNewsletter = (data) => API.post('/subscribers', data);

// Contact form
export const submitContactForm = (data) => API.post('/contact', data);

// FAQ & Testimonials (public)
export const getFaqsPublic = () => API.get('/faqs/public');
export const getTestimonialsPublic = () => API.get('/testimonials/public');





// Affiliate click tracking (public - no auth)
export const trackAffiliateClick = (affiliateId, cardId) => API.post('/clicks/track', { affiliateId, cardId });

// ——— Admin (require auth) ———
const authReq = (config) => {
  const token = localStorage.getItem('adminToken');
  if (token) config.headers = config.headers || {};
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
};
API.interceptors.request.use(authReq);

// Dashboard
export const getDashboardStats = () => API.get('/dashboard/stats');

// Admin CRUD
export const createCard = (formData) => API.post('/cards', formData);
export const updateCard = (id, formData) => API.put(`/cards/${id}`, formData);
export const deleteCard = (id) => API.delete(`/cards/${id}`);

export const createBank = (formData) => API.post('/banks', formData);
export const updateBank = (id, formData) => API.put(`/banks/${id}`, formData);
export const deleteBank = (id) => API.delete(`/banks/${id}`);

export const createCategory = (formData) => API.post('/categories', formData);
export const updateCategory = (id, formData) => API.put(`/categories/${id}`, formData);
export const deleteCategory = (id) => API.delete(`/categories/${id}`);

export const createNews = (formData) => API.post('/news', formData);
export const updateNews = (id, formData) => API.put(`/news/${id}`, formData);
export const deleteNews = (id) => API.delete(`/news/${id}`);

//export const createPost = (formData) => API.post('/posts', formData);

//export const updatePost = (id, formData) => API.put(`/posts/${id}`, formData);


// Posts (Blog)
export const createPost = (formData) =>
  API.post('/posts', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const updatePost = (id, formData) =>
  API.put(`/posts/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });



export const deletePost = (id) => API.delete(`/posts/${id}`);

export const deleteReview = (id) => API.delete(`/reviews/${id}`);




// 👇 AFFILIATE SYSTEM - PUBLIC APIs
export const registerAffiliate = (data) => API.post('/affiliates/register', data);
export const getAffiliateDashboard = (affiliateId) => API.get(`/affiliates/dashboard/${affiliateId}`);
//export const trackAffiliateClick = (data) => API.post('/affiliates/track', data);  // Fixed route



// api.js ke end mein add karo:
export const getAffiliateStats = (affiliateId) => {
  return fetch(`/api/dashboard/affiliate/${affiliateId}`).then(r => r.json());
};


export const getAffiliatesAdmin = () => API.get('/affiliates');
export const createAffiliate = (formData) => API.post('/affiliates', formData);
export const updateAffiliate = (id, formData) => API.put(`/affiliates/${id}`, formData);
export const deleteAffiliate = (id) => API.delete(`/affiliates/${id}`);

export const getAds = (params) => API.get('/ads', { params });
export const createAd = (formData) => API.post('/ads', formData);
export const updateAd = (id, formData) => API.put(`/ads/${id}`, formData);
export const deleteAd = (id) => API.delete(`/ads/${id}`);

export const setSettingsBulk = (data) => API.put('/settings/bulk', data);

// Subscribers
export const getSubscribers = () => API.get('/subscribers');
export const toggleSubscriber = (id) => API.patch(`/subscribers/${id}/toggle`);

// Contact messages
export const getContacts = () => API.get('/contact');
export const markContactRead = (id) => API.patch(`/contact/${id}/read`);
export const deleteContact = (id) => API.delete(`/contact/${id}`);

// FAQ
export const getFaqs = () => API.get('/faqs');
export const createFaq = (data) => API.post('/faqs', data);
export const updateFaq = (id, data) => API.put(`/faqs/${id}`, data);
export const deleteFaq = (id) => API.delete(`/faqs/${id}`);

// Testimonials
export const getTestimonials = () => API.get('/testimonials');
export const createTestimonial = (formData) => API.post('/testimonials', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateTestimonial = (id, formData) => API.put(`/testimonials/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteTestimonial = (id) => API.delete(`/testimonials/${id}`);



// ===== LEAD GENERATING MACHINE =====
// Lead capture (public)
export const captureLead = (leadData) => API.post('/leads/capture', leadData);


// 👇 DSA STATS (Line 123 ke baad)
export const getDSAStats = () => API.get('/leads/dsas');

// 👇 Revenue stats (Line 130 ke baad)  
export const getRevenueStats = () => API.get('/leads/revenue');


// Admin leads dashboard
export const getLeadsStats = (params) => API.get('/leads/stats', { params });
export const getLeadsDashboard = () => API.get('/leads/dashboard');

// Update status (DSA approval tracking)
export const updateLeadStatus = (leadId, status) => 
  API.patch(`/leads/${leadId}/status`, { status });

// Revenue stats
export const getLeadRevenueStats = (days = 30) => 
  API.get(`/leads/stats?days=${days}`);



// Affiliate clicks
export const getAffiliateClicks = (params) => API.get('/clicks', { params });
export const getClickStats = (params) => API.get('/clicks/stats', { params });

// Bulk import
export const bulkImportCards = (formData) => API.post('/bulk-import/cards', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

// SEO
export const getSeoMeta = (entityType, entityId) => API.get(`/seo/${entityType}/${entityId}`);
export const upsertSeoMeta = (entityType, entityId, data) => API.put(`/seo/${entityType}/${entityId}`, data);
export const getSeoScore = (entityType, entityId) => API.get(`/seo/${entityType}/${entityId}/score`);

// Redirects (admin)
export const getRedirects = () => API.get('/redirects');
export const createRedirect = (data) => API.post('/redirects', data);
export const updateRedirect = (id, data) => API.put(`/redirects/${id}`, data);
export const deleteRedirect = (id) => API.delete(`/redirects/${id}`);



// ===== INFLUENCER TRACKING SYSTEM =====

// Public Influencer APIs
export const getInfluencerDashboard = (influencerId) => API.get(`/influencer/${influencerId}/dashboard`);
export const validateCoupon = (couponCode) => API.post('/influencer/coupon/validate', { code: couponCode });

// Admin Influencer Management
export const getInfluencersAdmin = () => API.get('/influencer/admin');
export const createInfluencer = (formData) => API.post('/influencer/create', formData);
export const updateInfluencer = (id, formData) => API.put(`/influencer/${id}`, formData);
export const deleteInfluencer = (id) => API.delete(`/influencer/${id}`);

// Influencer tracking (redirect)
export const trackInfluencer = (influencerId, redirectUrl) => {
  window.location.href = `/api/influencer/track?inf=${influencerId}&redirect=${encodeURIComponent(redirectUrl || '/')}`;
};

// Coupon tracking in leads
export const captureLeadWithCoupon = (leadData, couponCode) => {
  return API.post('/leads/capture', { ...leadData, couponCode });
};




// ===== INFLUENCER PUBLIC REGISTRATION =====
export const registerInfluencer = (data) => API.post('/influencer/register', data);

// Admin pending influencers
export const getPendingInfluencers = () => API.get('/influencer/pending');
export const approveInfluencer = (id) => API.patch(`/influencer/${id}/approve`);


// api.js ke end mein YE ADD KARO (Influencer section ke baad):
 //export const updateGreatCards = () => API.post('/auth/greatcards/update');
 //export const getGreatCardsData = () => API.get('/auth/greatcards');

export const getGreatCardsData = () => API.get('/auth/greatcards');
export const updateGreatCards = () => API.post('/auth/greatcards/update');

export default API;
