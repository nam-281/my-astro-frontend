const STRAPI_URL = import.meta.env.STRAPI_URL || 'http://localhost:1337';
const STRAPI_API = `${STRAPI_URL}/api`;

async function fetchStrapi(endpoint, options = {}) {
  const url = `${STRAPI_API}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || `Request failed: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`Strapi fetch error at ${endpoint}:`, error.message);
    return null;
  }
}

export async function getHomepage() {
  return await fetchStrapi('/homepage-full');
}

export async function getOurStory() {
  return await fetchStrapi('/our-story-full');
}

export async function getCollectionPage() {
  return await fetchStrapi('/collection-page-full');
}

export async function getProducts(query = '') {
  const suffix = query ? `&${query}` : '';
  return await fetchStrapi(`/products?populate=image&sort=sortOrder:asc${suffix}`);
}

export async function subscribeShowroom(email) {
  return await fetchStrapi('/showroom-subscriptions', {
    method: 'POST',
    body: JSON.stringify({
      data: {
        email,
        source: 'collection-newsletter',
      },
    }),
  });
}

export function getMediaUrl(media) {
  if (!media) return '';

  if (media.url) {
    return media.url.startsWith('http') ? media.url : `${STRAPI_URL}${media.url}`;
  }

  if (media.data?.attributes?.url) {
    const url = media.data.attributes.url;
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
  }

  if (media.data?.url) {
    const url = media.data.url;
    return url.startsWith('http') ? url : `${STRAPI_URL}${url}`;
  }

  const formatUrl =
    media.formats?.large?.url ||
    media.formats?.medium?.url ||
    media.formats?.small?.url ||
    media.formats?.thumbnail?.url ||
    media.data?.attributes?.formats?.large?.url ||
    media.data?.attributes?.formats?.medium?.url ||
    media.data?.attributes?.formats?.small?.url ||
    media.data?.attributes?.formats?.thumbnail?.url;

  if (formatUrl) {
    return formatUrl.startsWith('http') ? formatUrl : `${STRAPI_URL}${formatUrl}`;
  }

  return '';
}

export function groupFilterOptions(filterOptions = []) {
  return {
    category: filterOptions.filter((item) => item.type === 'category'),
    material: filterOptions.filter((item) => item.type === 'material'),
    designer: filterOptions.filter((item) => item.type === 'designer'),
  };
}