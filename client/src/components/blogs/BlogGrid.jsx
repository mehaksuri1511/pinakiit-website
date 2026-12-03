import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Sparkles,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import BlogCard from "./BlogCard";
import {
  getBlogPosts,
  getBlogCategories,
} from "../../API/blogService.js";

const POSTS_PER_PAGE = 9;

const formatDate = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
};

const BlogGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: POSTS_PER_PAGE,
    total: 0,
    total_pages: 0,
    has_next_page: false,
    has_previous_page: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch categories from the backend.
  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const result = await getBlogCategories();

        if (isMounted) {
          setCategories(Array.isArray(result) ? result : []);
        }
      } catch (err) {
        console.error("Failed to fetch blog categories:", err);
      }
    };

    fetchCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch posts whenever the page, search or category changes.
  useEffect(() => {
    let isMounted = true;

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getBlogPosts({
          page: pagination.page,
          limit: POSTS_PER_PAGE,
          search,
          category:
            activeCategory === "All" ? "" : activeCategory,
        });

        if (!isMounted) return;

        setPosts(Array.isArray(result?.posts) ? result.posts : []);

        setPagination(
          result?.pagination || {
            page: 1,
            limit: POSTS_PER_PAGE,
            total: 0,
            total_pages: 0,
            has_next_page: false,
            has_previous_page: false,
          }
        );
      } catch (err) {
        console.error("Failed to fetch blog posts:", err);

        if (isMounted) {
          setPosts([]);
          setError(
            err.response?.data?.message ||
              "Unable to load articles. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, [pagination.page, activeCategory, search]);

  // Convert backend post fields into the format BlogCard already uses.
  const formattedBlogs = useMemo(() => {
    return posts.map((post) => ({
      id: post.id,
      slug: post.slug,
      title: post.title || "",
      description: post.excerpt || "",
      image: post.featured_image || "",
      category: post.categories?.[0]?.name || "Technology",
      date: formatDate(post.published_at),
      read: "",
    }));
  }, [posts]);

  const totalArticles = pagination.total || 0;
  const totalPages = pagination.total_pages || 0;

  const handleCategoryChange = (categorySlug) => {
    setActiveCategory(categorySlug);

    // Start from the first page when changing category.
    setPagination((previous) => ({
      ...previous,
      page: 1,
    }));
  };

  const handleSearchChange = (event) => {
    setSearch(event.target.value);

    // Start from the first page when searching.
    setPagination((previous) => ({
      ...previous,
      page: 1,
    }));
  };

  const clearFilters = () => {
    setActiveCategory("All");
    setSearch("");

    setPagination((previous) => ({
      ...previous,
      page: 1,
    }));
  };

  const goToPreviousPage = () => {
    if (pagination.has_previous_page) {
      setPagination((previous) => ({
        ...previous,
        page: previous.page - 1,
      }));

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const goToNextPage = () => {
    if (pagination.has_next_page) {
      setPagination((previous) => ({
        ...previous,
        page: previous.page + 1,
      }));

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-slate-50
        py-16
        sm:py-20
        lg:py-24
        dark:bg-slate-950
      "
    >
      {/* Ambient glow */}
      <div
        className="
          pointer-events-none
          absolute
          -left-40
          top-32
          h-96
          w-96
          rounded-full
          bg-emerald-300/10
          blur-[130px]
          dark:bg-emerald-500/10
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-20
          h-96
          w-96
          rounded-full
          bg-teal-300/10
          blur-[130px]
          dark:bg-teal-500/10
        "
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div
          className="
            flex
            flex-col
            gap-6
            lg:flex-row
            lg:items-end
            lg:justify-between
          "
        >
          <div className="max-w-3xl">
            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-emerald-200
                bg-white
                px-4
                py-2
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]
                text-emerald-700
                shadow-sm
                dark:border-emerald-400/20
                dark:bg-slate-900
                dark:text-emerald-300
              "
            >
              <BookOpen size={14} />
              Knowledge Hub
            </div>

            <h2
              className="
                mt-5
                text-4xl
                font-black
                tracking-tight
                text-slate-950
                sm:text-5xl
                lg:text-6xl
                dark:text-white
              "
            >
              Explore Our
              <span
                className="
                  block
                  bg-gradient-to-r
                  from-emerald-600
                  via-green-500
                  to-teal-500
                  bg-clip-text
                  text-transparent
                  dark:from-emerald-400
                  dark:via-green-400
                  dark:to-teal-400
                "
              >
                Latest Thinking.
              </span>
            </h2>

            <p
              className="
                mt-5
                max-w-2xl
                text-base
                leading-7
                text-slate-600
                sm:text-lg
                sm:leading-8
                dark:text-slate-400
              "
            >
              Stay ahead with practical technology insights, career advice,
              development guides and perspectives from the rapidly evolving
              digital world.
            </p>
          </div>

          {/* Article count */}
          <div
            className="
              flex
              w-fit
              items-center
              gap-3
              rounded-2xl
              border
              border-slate-200
              bg-white
              px-5
              py-4
              shadow-sm
              dark:border-slate-800
              dark:bg-slate-900
            "
          >
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-emerald-50
                text-emerald-600
                dark:bg-emerald-400/10
                dark:text-emerald-400
              "
            >
              <Sparkles size={19} />
            </div>

            <div>
              <p
                className="
                  text-lg
                  font-black
                  text-slate-900
                  dark:text-white
                "
              >
                {totalArticles}+
              </p>

              <p
                className="
                  text-xs
                  font-medium
                  text-slate-500
                  dark:text-slate-500
                "
              >
                Insights to explore
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div
          className="
            mt-10
            flex
            flex-col
            gap-5
            rounded-[26px]
            border
            border-slate-200
            bg-white/80
            p-4
            shadow-sm
            backdrop-blur-sm
            sm:p-5
            lg:flex-row
            lg:items-center
            lg:justify-between
            dark:border-slate-800
            dark:bg-slate-900/70
          "
        >
          {/* Categories */}
          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
            "
          >
            <button
              key="all"
              type="button"
              onClick={() => handleCategoryChange("All")}
              className={`
                rounded-full
                px-4
                py-2.5
                text-xs
                font-bold
                transition-all
                duration-300
                ${
                  activeCategory === "All"
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/30 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400"
                }
              `}
            >
              All
            </button>

            {categories.map((category) => {
              const isActive = activeCategory === category.slug;

              return (
                <button
                  key={category.id || category.slug}
                  type="button"
                  onClick={() => handleCategoryChange(category.slug)}
                  className={`
                    rounded-full
                    px-4
                    py-2.5
                    text-xs
                    font-bold
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                        : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:border-emerald-500/30 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400"
                    }
                  `}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={17}
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search articles..."
              className="
                w-full
                rounded-full
                border
                border-slate-200
                bg-slate-50
                py-3
                pl-11
                pr-4
                text-sm
                font-medium
                text-slate-800
                outline-none
                transition-all
                placeholder:text-slate-400
                focus:border-emerald-400
                focus:bg-white
                focus:ring-4
                focus:ring-emerald-500/10
                dark:border-slate-700
                dark:bg-slate-800
                dark:text-white
                dark:focus:border-emerald-500
                dark:focus:bg-slate-800
              "
            />
          </div>
        </div>

        {/* Result info */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p
            className="
              text-sm
              font-semibold
              text-slate-500
              dark:text-slate-500
            "
          >
            {totalArticles}{" "}
            {totalArticles === 1 ? "article" : "articles"} found
          </p>

          {(activeCategory !== "All" || search) && (
            <button
              type="button"
              onClick={clearFilters}
              className="
                inline-flex
                items-center
                gap-2
                text-xs
                font-bold
                text-emerald-600
                transition-colors
                hover:text-emerald-700
                dark:text-emerald-400
                dark:hover:text-emerald-300
              "
            >
              Clear filters
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* Loading state */}
        {loading && (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="
                  animate-pulse
                  overflow-hidden
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  dark:border-slate-800
                  dark:bg-slate-900
                "
              >
                <div className="h-56 bg-slate-200 dark:bg-slate-800" />
                <div className="space-y-4 p-6">
                  <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-6 w-full rounded bg-slate-200 dark:bg-slate-800" />
                  <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div
            className="
              mt-7
              rounded-[30px]
              border
              border-red-200
              bg-white
              px-6
              py-16
              text-center
              dark:border-red-500/20
              dark:bg-slate-900
            "
          >
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Could not load articles
            </h3>

            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                setPagination((previous) => ({
                  ...previous,
                  page: previous.page,
                }))
              }
              className="
                mt-6
                rounded-full
                bg-emerald-600
                px-6
                py-3
                text-sm
                font-bold
                text-white
                transition
                hover:bg-emerald-700
              "
            >
              Retry
            </button>
          </div>
        )}

        {/* Blog cards */}
        {!loading && !error && formattedBlogs.length > 0 && (
          <div
            className="
              mt-7
              grid
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {formattedBlogs.map((blog) => (
              <BlogCard
                key={blog.id || blog.slug}
                blog={blog}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && formattedBlogs.length === 0 && (
          <div
            className="
              mt-7
              rounded-[30px]
              border
              border-dashed
              border-slate-300
              bg-white
              px-6
              py-20
              text-center
              dark:border-slate-700
              dark:bg-slate-900
            "
          >
            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-emerald-50
                text-emerald-600
                dark:bg-emerald-400/10
                dark:text-emerald-400
              "
            >
              <Search size={23} />
            </div>

            <h3
              className="
                mt-5
                text-xl
                font-black
                text-slate-900
                dark:text-white
              "
            >
              No articles found
            </h3>

            <p
              className="
                mx-auto
                mt-2
                max-w-md
                text-sm
                leading-6
                text-slate-500
                dark:text-slate-400
              "
            >
              Try another keyword or select a different category to discover
              more insights.
            </p>
          </div>
        )}

        {/* Backend pagination */}
        {!loading && !error && totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goToPreviousPage}
              disabled={!pagination.has_previous_page}
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-slate-200
                bg-white
                px-5
                py-3
                text-sm
                font-bold
                text-slate-700
                transition-all
                hover:border-emerald-300
                hover:text-emerald-700
                disabled:cursor-not-allowed
                disabled:opacity-40
                dark:border-slate-700
                dark:bg-slate-900
                dark:text-slate-300
                dark:hover:border-emerald-500/40
              "
            >
              <ChevronLeft size={17} />
              Previous
            </button>

            <span className="text-sm font-bold text-slate-600 dark:text-slate-400">
              Page {pagination.page} of {totalPages}
            </span>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={!pagination.has_next_page}
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-slate-200
                bg-white
                px-5
                py-3
                text-sm
                font-bold
                text-slate-700
                transition-all
                hover:border-emerald-300
                hover:text-emerald-700
                disabled:cursor-not-allowed
                disabled:opacity-40
                dark:border-slate-700
                dark:bg-slate-900
                dark:text-slate-300
                dark:hover:border-emerald-500/40
              "
            >
              Next
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;