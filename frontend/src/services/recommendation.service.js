// getRecommendations.js

const getRecommendations = (formData, products = []) => {
  const { 
    selectedPreferences = [], 
    selectedFeatures = [], 
    selectedRecommendationType 
  } = formData;

  const scoredProducts = products.map((product) => {
    let score = 0;

    selectedPreferences.forEach((pref) => {
      if (product.preferences?.includes(pref)) score++;
    });

    selectedFeatures.forEach((feat) => {
      if (product.features?.includes(feat)) score++;
    });

    return { ...product, score };
  });

  const matchingProducts = scoredProducts.filter((p) => p.score > 0);

  if (matchingProducts.length === 0) return [];

  const sorted = [...matchingProducts]
    .reverse() 
    .sort((a, b) => b.score - a.score);

  if (selectedRecommendationType === 'SingleProduct') {
    return [sorted[0]];
  }

  return sorted;
};

export default { getRecommendations };
