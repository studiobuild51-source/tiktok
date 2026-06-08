const axios = require("axios");

module.exports = async (req, res) => {
  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({
        status: false,
        message: "TikTok URL required"
      });
    }

    const response = await axios.get(
      `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`,
      { timeout: 15000 }
    );

    if (!response.data || !response.data.data) {
      return res.status(404).json({
        status: false,
        message: "Video not found"
      });
    }

    const data = response.data.data;

    return res.status(200).json({
      status: true,
      source: "TikWM",
      title: data.title,
      author: data.author?.nickname,
      cover: data.cover,
      duration: data.duration,
      video: data.play,
      hd: data.hdplay,
      music: data.music
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message
    });
  }
};
