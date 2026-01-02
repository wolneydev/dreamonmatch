const homeService = require('../services/home.service');

const getHome = async (req, res, next) => {
  try {
    const data = await homeService.getHomeData();
    res.json({
      success: true,
      message: 'Welcome to DreamOnMatch API',
      data
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHome
};

