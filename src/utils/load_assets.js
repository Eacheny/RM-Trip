const getAssetURL = (image) => { 
  if (!image) return '';
  const base = '/src/assets/img/';
  return base + image;       
  // return new URL(`../../assets/img/${image}`, import.meta.url).href;
};
 

export default  getAssetURL ;