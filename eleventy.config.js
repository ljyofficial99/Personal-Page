// Eleventy builds the site from src/ into _site/.
// Shared parts (head with GTM, top navigation, footer) live in src/_includes/base.njk.
module.exports = function (eleventyConfig) {
  // Files copied to the site unchanged
  eleventyConfig.addPassthroughCopy({ "src/style.css": "style.css" });
  eleventyConfig.addPassthroughCopy({ "src/og-image.png": "og-image.png" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  return {
    dir: { input: "src", includes: "_includes", output: "_site" },
    templateFormats: ["njk"],
  };
};
