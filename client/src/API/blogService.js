import api from "./api.js";

// Fetch published blog posts.
export const getBlogPosts = async ({
  page = 1,
  limit = 9,
  search = "",
  category = "",
  tag = "",
} = {}) => {
  const response = await api.get("/blog", {
    params: {
      page,
      limit,
      search: search.trim() || undefined,
      category: category || undefined,
      tag: tag || undefined,
    },
  });

  return response.data.data;
};

// Fetch a single blog post by slug.
export const getBlogPostBySlug = async (slug) => {
  const response = await api.get(`/blog/${encodeURIComponent(slug)}`);
  return response.data.data.post;
};

// Fetch all categories.
export const getBlogCategories = async () => {
  const response = await api.get("/blog/categories");
  return response.data.data.categories;
};

// Fetch all tags.
export const getBlogTags = async () => {
  const response = await api.get("/blog/tags");
  return response.data.data.tags;
};