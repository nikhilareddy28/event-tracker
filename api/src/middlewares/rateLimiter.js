const requests = new Map();

const WINDOW = 60000;
const LIMIT = 50;

module.exports = function (req, res, next) {

  const ip = req.ip;
  const now = Date.now();

  if (!requests.has(ip)) {
    requests.set(ip, []);
  }

  const timestamps = requests.get(ip).filter(t => now - t < WINDOW);

  if (timestamps.length >= LIMIT) {
    return res
      .status(429)
      .set("Retry-After", 60)
      .json({ error: "Too many requests" });
  }

  timestamps.push(now);
  requests.set(ip, timestamps);

  next();
};