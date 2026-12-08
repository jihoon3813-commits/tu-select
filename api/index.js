const { handleApi, sendJson } = require('../lib/app');

module.exports = async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    await handleApi(req, res, url);
  } catch (err) {
    console.error(err);
    sendJson(res, 500, { error: '서버 오류가 발생했습니다.' });
  }
};
