// Environment variables configuration
// Using react-native-dotenv for environment variables
import { API_BASE_URL, API_VERSION, APP_NAME } from '@env';

const ENV = {
  API_BASE_URL: API_BASE_URL || 'http://localhost:3000/api',
  API_VERSION: API_VERSION || 'v1',
  APP_NAME: APP_NAME || 'DreamOnMatch',
};

export default ENV;
