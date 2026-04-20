export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
};

export const generateStarRating = (rate) => {
  const rounded = Math.round(rate * 2) / 2;
  const stars = [];
  
  for (let i = 1; i <= 5; i++) {
    if (i <= rounded) {
      stars.push(1); // Full star
    } else if (i === Math.ceil(rounded) && !Number.isInteger(rounded)) {
      stars.push(0.5); // Half star
    } else {
      stars.push(0); // Empty star
    }
  }
  
  return stars;
};
