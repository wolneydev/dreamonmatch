// Business logic for home module
const getHomeData = async () => {
  // Example service logic
  return {
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    message: 'API is working correctly'
  };
};

module.exports = {
  getHomeData
};

