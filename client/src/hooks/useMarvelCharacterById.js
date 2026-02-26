import { useState, useEffect } from 'react';
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const mapCharacter = (c) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  category: c.category,
  modified: c.modified,
  thumbnail: {
    path: c.imageUrls?.[0] ?? '',  
    extension: '',                  
  },
  comics:  { available: c.comicsCount  ?? 0 },
  series:  { available: c.seriesCount  ?? 0 },
  stories: { available: 0 },
});

export const useMarvelCharacterById = (id) => {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchCharacter = async () => {
      try {
        setLoading(true);
        setCharacter(null);
        const response = await axios.get(`${BASE_URL}/characters/${id}`);
        setCharacter(mapCharacter(response.data));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id]);

  return { character, loading, error };
};