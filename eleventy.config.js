module.exports = function (eleventyConfig) {
  // Preserve your existing PDF/HTML folder tree untouched
  eleventyConfig.addPassthroughCopy("writings/documents");
  eleventyConfig.addPassthroughCopy("images");

  // Allow "| safe" in both Liquid and Nunjucks templates
  eleventyConfig.addFilter("safe", function (value) {
    return value;
  });

  // Group writings by year (newest first)
  eleventyConfig.addFilter("groupByYear", function (writings) {
    if (!Array.isArray(writings)) return [];
    const groups = {};
    for (const item of writings) {
      const yr = item.year;
      if (!groups[yr]) groups[yr] = [];
      groups[yr].push(item);
    }
    return Object.keys(groups)
      .sort((a, b) => Number(b) - Number(a))
      .map((year) => ({ year, items: groups[year] }));
  });

  // Resolve relative document paths vs external http links
  eleventyConfig.addFilter("resolveUrl", function (url) {
    if (!url) return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `/writings/${url.replace(/^\/+/, "")}`;
  });

  return {
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      data: "_data"
    }
  };
};
