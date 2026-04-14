import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken, removeToken } from "../auth";

const API_URL = import.meta.env.VITE_API_URL;

type Profile = {
  email: string;
  name: string;
  role: string;
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProfile() {
      try {
        const token = getToken();

        if (!token) {
          navigate("/");
          return;
        }

        const response = await fetch(`${API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Erreur");
        }

        setProfile(data);
      } catch (err: any) {
        setError(err.message || "Erreur");
      }
    }

    loadProfile();
  }, [navigate]);

  function handleLogout() {
    removeToken();
    navigate("/");
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Dashboard</h1>

        {error && <p className="error">{error}</p>}

        {profile ? (
          <>
            <p><strong>Nom :</strong> {profile.name}</p>
            <p><strong>Email :</strong> {profile.email}</p>
            <p><strong>Rôle :</strong> {profile.role}</p>
          </>
        ) : (
          <p>Chargement du profil...</p>
        )}

        <button onClick={handleLogout}>Se déconnecter</button>
      </div>
    </div>
  );
}