const getBaseUrl = () => {
  const url = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  return url.replace(/\/$/, '');
};

async function request(endpoint, options = {}) {
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/v1${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = typeof window !== 'undefined' ? localStorage.getItem('vendor_token') : null;
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(url, {
    ...options,
    headers,
  });

  const body = await res.json().catch(() => null);

  if (!res.ok) {
    return {
      status: 'error',
      message: body?.message || `Request failed (${res.status})`,
    };
  }

  return body;
}

// Vendor Auth API
export const vendorAuthApi = {
  register: (data) =>
    request('/vendor/register', { method: 'POST', body: JSON.stringify(data) }),

  login: (data) =>
    request('/vendor/login', { method: 'POST', body: JSON.stringify(data) }),

  verifyEmail: (data) =>
    request('/vendor/verify-email', { method: 'POST', body: JSON.stringify(data) }),

  resendVerification: (data) =>
    request('/vendor/resend-verification', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  forgotPassword: (data) =>
    request('/vendor/forgot-password', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  resetPassword: (data) =>
    request('/vendor/reset-password', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  me: () => request('/vendor/me'),

  shopifyStatus: () =>
    request('/vendor/shopify/status'),

  shopifyConnect: (data) =>
    request('/vendor/shopify/connect', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  shopifySync: () =>
    request('/vendor/shopify/sync', {
      method: 'POST',
    }),

  shopifyComplete: () =>
    request('/vendor/shopify/complete', {
      method: 'POST',
    }),

  manualRegistration: async (formData) => {
    const baseUrl = getBaseUrl();
    const token = typeof window !== 'undefined' ? localStorage.getItem('vendor_token') : null;
    if (!token) return { status: 'error', message: 'Not authenticated' };

    const res = await fetch(`${baseUrl}/v1/vendor/manual-registration`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    try {
      const body = await res.json();
      return res.ok ? body : { status: 'error', message: body.message || `Request failed (${res.status})` };
    } catch {
      return { status: 'error', message: 'Invalid response from server' };
    }
  },
};

// Common API (public)
export const commonApi = {
  getBusinessTypes: () =>
    request('/common/business-types'),

  getCmsPage: (id) =>
    request(`/common/cms/${id}`),

  getCmsPageBySlug: (slug) =>
    request(`/common/cms/slug/${slug}`),
};
