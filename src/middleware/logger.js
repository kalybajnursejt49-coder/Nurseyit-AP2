function logger(req, res, next) {
  const startedAt = Date.now();

  res.on('finish', () => {
    const timestamp = new Date().toISOString();
    const duration = Date.now() - startedAt;
    console.log('[' + timestamp + '] ' + req.id.slice(0, 8) + ' ' + req.method + ' ' + req.originalUrl + ' ' + res.statusCode + ' - ' + duration + 'ms');
  });

  next();
}

module.exports = logger;
