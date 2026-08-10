export function errorMiddleware(error, req, res, next) {
  console.error(error);

  if (error.name === "MulterError") {
    return res.status(400).json({
      error: error.code === "LIMIT_FILE_SIZE"
        ? "File is too large."
        : "File upload error.",
    });
  }

  res.status(error.status || 500).json({
    error: error.message || "Something went wrong.",
  });
}