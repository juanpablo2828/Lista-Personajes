const API_BASE_URL = 'https://thesimpsonsapi.com/api';
const IMAGE_CDN_BASE_URL = 'https://cdn.thesimpsonsapi.com';

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorPayload = await response.json().catch(() => null);
    const message = errorPayload?.message || 'Error fetching characters from The Simpsons API';
    throw new Error(message);
  }

  return response.json();
};

export const fetchCharacters = async (page = 1) => {
  const url = `${API_BASE_URL}/characters?page=${page}`;
  const response = await fetch(url);
  const data = await handleResponse(response);
   return data.results || [];
};

export const getCharacterImageUrl = (portrait_path) => {
  if (!portrait_path) return null;
  return `${IMAGE_CDN_BASE_URL}${portrait_path}`;
};