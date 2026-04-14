import express, { Request, Response } from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DEMO_USER = {
  email: "admin@test.com",
  password: "123456",
  name: "Admin Demo",
};

const DEMO_TOKEN = "demo-token-123";

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API OK" });
});

app.post("/login", (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return res.json({
      token: DEMO_TOKEN,
      user: {
        email: DEMO_USER.email,
        name: DEMO_USER.name,
      },
    });
  }

  return res.status(401).json({
    message: "Email ou mot de passe incorrect",
  });
});

app.get("/profile", (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || authHeader !== `Bearer ${DEMO_TOKEN}`) {
    return res.status(401).json({ message: "Non autorisé" });
  }

  return res.json({
    email: DEMO_USER.email,
    name: DEMO_USER.name,
    role: "Administrateur",
  });
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});