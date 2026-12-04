import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  FileText,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Filter,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialArticles = [
  {
    id: 1,
    title: "Understanding Environmental Compliance in Indonesia",
    category: "Environment",
    status: "Published",
    date: "October 20, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300",
  },
  {
    id: 2,
    title: "The Importance of Environmental Impact Assessment",
    category: "Education",
    status: "Published",
    date: "October 18, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300",
  },
  {
    id: 3,
    title: "A Complete Guide to Environmental Permits",
    category: "Regulation",
    status: "Draft",
    date: "October 16, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=300",
  },
  {
    id: 4,
    title: "Sustainable Business Practices for Modern Companies",
    category: "Business",
    status: "Published",
    date: "October 12, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=300",
  },
  {
    id: 5,
    title: "Getting Started with Environmental Management",
    category: "Education",
    status: "Draft",
    date: "October 10, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300",
  },
  {
    id: 6,
    title: "Why Environmental Responsibility Matters",
    category: "Environment",
    status: "Published",
    date: "October 8, 2026",
    thumbnail:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=300",
  },
];

const ITEMS_PER_PAGE = 5;

const statusStyles = {
  Published: "bg-lime-100 text-secnear",
  Draft: "bg-orange-100 text-primary",
};

const ArticlesPage = () => {
  const [articles, setArticles] = useState(initialArticles);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch = article.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || article.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [articles, search, statusFilter]);

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);

  const currentArticles = filteredArticles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this article?",
    );

    if (!confirmed) return;

    setArticles((previous) => previous.filter((article) => article.id !== id));
    setCurrentPage(1);
  };

  const startItem =
    filteredArticles.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endItem = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredArticles.length,
  );

  return (
    <div className="space-y-6 px-5 py-5">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-neutral">
            <FileText size={16} />
            Content Management
            <span>/</span>
            <span className="text-dark">Articles</span>
          </div>

          <h1 className="mt-2 text-2xl font-semibold text-dark sm:text-3xl">
            Articles
          </h1>

          <p className="mt-1 text-sm text-neutral">
            Create, manage, and organize your website articles.
          </p>
        </div>

        <Link
          to="/dashboard/articles/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white transition hover:bg-primary/90"
        >
          <Plus size={18} />
          Add New Article
        </Link>
      </section>

      <section className="overflow-hidden rounded-xl border border-dark/5 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-dark/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-dark">All Articles</h2>
            <p className="mt-1 text-sm text-neutral">
              Manage all articles published on your website.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-lg border border-dark/10 bg-light py-2.5 pl-10 pr-9 text-sm text-dark outline-none transition placeholder:text-neutral/70 focus:border-primary sm:w-60"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => handleSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral hover:text-dark"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
              />
              <select
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-dark/10 bg-light py-2.5 pl-9 pr-8 text-sm text-dark outline-none transition focus:border-primary sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-light">
              <tr className="text-xs font-semibold uppercase tracking-wide text-neutral">
                <th className="px-6 py-4">Article</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-dark/5">
              {currentArticles.map((article) => (
                <tr key={article.id} className="transition hover:bg-light/60">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="h-12 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="max-w-xs">
                        <p className="line-clamp-2 text-sm font-medium text-dark">
                          {article.title}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="text-sm text-neutral">
                      {article.category}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[article.status]}`}
                    >
                      {article.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-4 py-4 text-sm text-neutral">
                    {article.date}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/dashboard/articles/${article.id}`}
                        title="View article"
                        className="rounded-lg p-2 text-neutral transition hover:bg-lime-100 hover:text-secnear"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        to={`/dashboard/articles/edit/${article.id}`}
                        title="Edit article"
                        className="rounded-lg p-2 text-neutral transition hover:bg-orange-100 hover:text-primary"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        title="Delete article"
                        onClick={() => handleDelete(article.id)}
                        className="rounded-lg p-2 text-neutral transition hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-3 p-4 md:hidden">
          {currentArticles.map((article) => (
            <div
              key={article.id}
              className="rounded-xl border border-dark/5 p-3"
            >
              <div className="flex gap-3">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="h-20 w-24 shrink-0 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <span className="text-xs text-neutral">
                    {article.category}
                  </span>

                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-dark">
                    {article.title}
                  </h3>

                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[article.status]}`}
                  >
                    {article.status}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-dark/5 pt-3">
                <span className="flex items-center gap-1.5 text-xs text-neutral">
                  <CalendarDays size={14} />
                  {article.date}
                </span>

                <div className="flex items-center gap-1">
                  <Link
                    to={`/dashboard/articles/${article.id}`}
                    className="rounded-lg p-2 text-neutral hover:bg-lime-100 hover:text-secnear"
                    aria-label="View article"
                  >
                    <Eye size={16} />
                  </Link>

                  <Link
                    to={`/dashboard/articles/edit/${article.id}`}
                    className="rounded-lg p-2 text-neutral hover:bg-orange-100 hover:text-primary"
                    aria-label="Edit article"
                  >
                    <Pencil size={16} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(article.id)}
                    className="rounded-lg p-2 text-neutral hover:bg-red-50 hover:text-red-500"
                    aria-label="Delete article"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-near text-secnear">
              <FileText size={25} />
            </div>

            <h3 className="mt-4 font-semibold text-dark">No articles found</h3>

            <p className="mt-1 text-sm text-neutral">
              Try changing your search keyword or status filter.
            </p>
          </div>
        )}

        {filteredArticles.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-dark/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-neutral sm:text-sm">
              Showing <span className="font-medium text-dark">{startItem}</span>{" "}
              to <span className="font-medium text-dark">{endItem}</span> of{" "}
              <span className="font-medium text-dark">
                {filteredArticles.length}
              </span>{" "}
              articles
            </p>

            <div className="flex items-center justify-between gap-2 sm:justify-end">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-dark/10 px-3 py-2 text-sm text-neutral transition hover:bg-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="px-2 text-sm font-medium text-dark">
                {currentPage} / {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                className="inline-flex items-center gap-1 rounded-lg border border-dark/10 px-3 py-2 text-sm text-neutral transition hover:bg-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default ArticlesPage;
