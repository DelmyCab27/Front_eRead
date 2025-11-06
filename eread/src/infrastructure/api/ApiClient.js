import { API_BASE } from './config';

export class ApiClient {
  async request(endpoint, options = {}) {
    try {
      console.log('Making request to:', `${API_BASE}${endpoint}`);
      
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        method: options.method || 'GET',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
          'User-Agent': 'eRead-Frontend/1.0',
          ...options.headers,
        },
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok && response.status !== 204) {
        const errorText = await response.text();
        console.error('API Response Error:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      if (response.status === 204) return null;
      
      const data = await response.json();
      console.log('Response data:', data);
      return data;
      
    } catch (error) {
      console.error('API Error Details:', error);
      
      if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        throw new Error('No se puede conectar con el servidor. Verifica que la API esté funcionando y que CORS esté configurado correctamente.');
      }
      
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint);
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}