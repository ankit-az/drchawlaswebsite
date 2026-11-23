import * as authService from "../services/authService.js";

// Controllers only deal with HTTP: read the request, call the service,
// send the response. Errors go to middleware/errorHandler.js.

export async function login(req, res) {
  const { user, token } = await authService.login(req.body);
  res.status(200).json({ success: true, data: { user, token } });
}

export async function register(req, res) {
  const { user, token } = await authService.register(req.body);
  res.status(201).json({ success: true, data: { user, token } });
}

export async function me(req, res) {
  const user = await authService.getCurrentUser(req.user.id);
  res.status(200).json({ success: true, data: { user } });
}
