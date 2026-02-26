import { useState, useEffect } from 'react';
import axios from 'axios';

// const BASE_URL = 'http://localhost:3001/api';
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

export const useMarvelCharacters = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/characters`);
        setCharacters(response.data.map(mapCharacter));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  return { characters, loading, error };
};