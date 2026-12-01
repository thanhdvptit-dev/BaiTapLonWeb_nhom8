// Lỗi có mã trạng thái HTTP, được middleware errorHandler chuyển thành JSON.
class AppError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
    this.expose = true;
  }
}
module.exports = AppError;
