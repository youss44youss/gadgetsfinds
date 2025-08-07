module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({'assets': 'assets'});
  eleventyConfig.addPassthroughCopy('admin');
  eleventyConfig.addPassthroughCopy('products');
  eleventyConfig.addPassthroughCopy('CNAME');
  eleventyConfig.addCollection('products', function(collectionApi) {
    return collectionApi.getFilteredByGlob('products/*.md').reverse();
  });
  return {
    dir: {
      input: '.',
      includes: '_includes',
      layouts: '_includes/layouts',
      output: 'dist'
    },
    passthroughFileCopy: true
  };
};