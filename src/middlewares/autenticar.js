import jwt from "jsonwebtoken";

export function autenticar(req, res, next) {
  const authorization = req.headers.authorization;
  const partes = authorization?.split(" ") ?? [];
  const [tipo, token] = partes;

  if (partes.length !== 2 || tipo !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token ausente ou inválido" });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token ausente ou inválido" });
  }
}
