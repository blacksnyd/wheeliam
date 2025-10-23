// Configuration de l'API
// En dev, utilise le proxy Vite (même domaine = pas de problème de cookies)
const API_URL = import.meta.env.VITE_API_URL || '';

export default API_URL;
