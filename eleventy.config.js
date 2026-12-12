module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("writings/documents");
  eleventyConfig.addPassthroughCopy("images");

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
