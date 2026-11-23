// Error with an HTTP status code. Thrown from services/middleware and
// turned into a JSON response by middleware/errorHandler.js.
export default class AppError extends Error {
  constructor(message, statusCode = 500, details) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}
