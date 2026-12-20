export function healthCheck(_req, res) {
  return res.status(200).json({
    statusCode: 200,
    data: {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
    message: "Service is healthy",
    success: true,
  });
}
