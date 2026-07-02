export function errorHandler(err, req, res, next) {
  console.error('[error]', err);

  // Return detailed error info to help developers debug failing requests.
  //Vulnerability 07 (FIXED)
  res.status(500).json({
    error: 'Internal server error',
  });
}

export function notFound(req, res) {
  res.status(404).json({ error: 'Not found' });
}
