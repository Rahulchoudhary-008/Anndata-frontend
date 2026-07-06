export const DAIRY_IMGS = {
  milk:   require('../../assets/dairy/milk.png'),
  curd:   require('../../assets/dairy/curd.png'),
  paneer: require('../../assets/dairy/paneer.png'),
  ghee:   require('../../assets/dairy/ghee.png'),
  butter: require('../../assets/dairy/butter.jpg'),
  cheese: require('../../assets/dairy/cheese.jpg'),
  cream:  require('../../assets/dairy/cream.jpg'),
};

export const getCategoryImg = (category) => {
  const key = category?.toLowerCase();
  return DAIRY_IMGS[key] || DAIRY_IMGS.milk;
};

export const CATEGORY_COLORS = {
  milk:   ['#1565C0', '#1976D2'],
  curd:   ['#BF360C', '#D84315'],
  paneer: ['#E65100', '#F57C00'],
  ghee:   ['#F57F17', '#F9A825'],
  butter: ['#6A1B9A', '#8E24AA'],
  cheese: ['#006064', '#00838F'],
  cream:  ['#880E4F', '#AD1457'],
};

export const getCategoryColor = (category) => {
  return CATEGORY_COLORS[category?.toLowerCase()] || ['#2E7D32', '#4CAF50'];
};
