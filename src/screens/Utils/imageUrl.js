const BASE_URL = __DEV__
  ? 'http://10.0.2.2:8000'
  : 'https://z28iexf0zf.execute-api.ap-south-1.amazonaws.com';

export const getImageUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${BASE_URL}${path}`;
};
