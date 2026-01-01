import apiClient from './apiClient';

// Home module API calls
export const homeApi = {
  // Get home data
  getHome: async () => {
    try {
      const response = await apiClient.get('/home');
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default homeApi;

