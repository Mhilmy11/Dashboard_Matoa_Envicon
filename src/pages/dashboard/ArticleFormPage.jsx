import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  ImagePlus,
  X,
  Save,
  Send,
  Eye,
  CalendarDays,
  AlignLeft,
  Tag,
} from "lucide-react";

import RichTextEditor from "../../components/dashboard/RichTextEditor";

// Dummy data untuk simulasi Edit Article
const dummyArticles = [
  {
    id: "1",
    title: "Understanding Environmental Compliance in Indonesia",
    slug: "understanding-environmental-compliance-in-indonesia",
    category: "Environment",
    excerpt:
      "Learn about the importance of environmental compliance for businesses in Indonesia.",
    content:
      "Environmental compliance is an important aspect of responsible business operations...",
    thumbnail:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
    status: "Published",
  },
  {
    id: "2",
    title: "The Importance of Environmental Impact Assessment",
    slug: "the-importance-of-environmental-impact-assessment",
    category: "Education",
    excerpt:
      "Understanding why environmental impact assessment matters for sustainable development.",
    content:
      "Environmental impact assessment helps identify potential environmental consequences...",
    thumbnail:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    status: "Published",
  },
];

const initialForm = {
  title: "",
  slug: "",
  category: "",
  excerpt: "",
  content: "",
  thumbnail: "",
  status: "Draft",
};

const createSlug = (value) => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const ArticleFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);
  const existingArticle = dummyArticles.find((article) => article.id === id);

  const [form, setForm] = useState(() => {
    if (isEditMode && existingArticle) {
      return { ...existingArticle };
    }

    return initialForm;
  });

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [imagePreview, setImagePreview] = useState(
    existingArticle?.thumbnail || "",
  );
  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && !existingArticle) {
      navigate("/dashboard/articles", { replace: true });
    }
  }, [isEditMode, existingArticle, navigate]);

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "title" && !slugManuallyEdited
        ? { slug: createSlug(value) }
        : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const handleSlugChange = (e) => {
    setSlugManuallyEdited(true);

    setForm((previous) => ({
      ...previous,
      slug: createSlug(e.target.value),
    }));

    setErrors((previous) => ({
      ...previous,
      slug: "",
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        thumbnail: "Please select a valid image file.",
      }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        thumbnail: "Image size must not exceed 2 MB.",
      }));
      return;
    }

    setErrors((previous) => ({
      ...previous,
      thumbnail: "",
    }));

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    setForm((previous) => ({
      ...previous,
      thumbnail: "",
    }));
  };

  const plainTextContent = form.content
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();

  const validateForm = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Article title is required.";
    }

    if (!form.slug.trim()) {
      newErrors.slug = "Article slug is required.";
    }

    if (!form.category) {
      newErrors.category = "Please select an article category.";
    }

    if (!form.excerpt.trim()) {
      newErrors.excerpt = "Short description is required.";
    }

    if (!plainTextContent) {
      newErrors.content = "Article content is required.";
    }

    if (!imagePreview) {
      newErrors.thumbnail = "Featured image is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (status) => {
    const updatedForm = {
      ...form,
      status,
      imageFile,
    };

    if (!validateForm()) return;

    // Temporary: data belum disimpan ke database.
    console.log("Article form data:", updatedForm);

    alert(
      "Form berhasil divalidasi. Penyimpanan artikel akan dihubungkan ke backend PHP pada tahap integrasi.",
    );
  };

  if (isEditMode && !existingArticle) {
    return null;
  }

  return (
    <div className="space-y-6 p-5">
      <section>
        <Link
          to="/dashboard/articles"
          className="mb-4 inline-flex items-center gap-2 text-sm text-neutral transition hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Articles
        </Link>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-neutral">
              <FileText size={16} />
              Content Management
              <span>/</span>
              <Link to="/dashboard/articles" className="hover:text-primary">
                Articles
              </Link>
              <span>/</span>
              <span className="text-dark">
                {isEditMode ? "Edit" : "Create"}
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-semibold text-dark sm:text-3xl">
              {isEditMode ? "Edit Article" : "Create New Article"}
            </h1>

            <p className="mt-1 text-sm text-neutral">
              {isEditMode
                ? "Update your article information and content."
                : "Create and publish a new article for your website."}
            </p>
          </div>
        </div>
      </section>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(form.status);
        }}
        className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3"
      >
        <div className="space-y-5 xl:col-span-2">
          <section className="space-y-5 rounded-xl border border-dark/5 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 border-b border-dark/5 pb-4">
              <div className="rounded-lg bg-orange-100 p-2 text-primary">
                <FileText size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-dark">Article Information</h2>
                <p className="text-xs text-neutral">
                  Enter the basic information of your article.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Article Title <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter article title..."
                className="w-full rounded-lg border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition placeholder:text-neutral/60 focus:border-primary"
              />

              {errors.title && (
                <p className="mt-1.5 text-xs text-red-500">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                URL Slug <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="slug"
                value={form.slug}
                onChange={handleSlugChange}
                placeholder="article-url-slug"
                className="w-full rounded-lg border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition placeholder:text-neutral/60 focus:border-primary"
              />

              <p className="mt-1.5 text-xs text-neutral">
                Used as the article URL. Generated automatically from the title.
              </p>

              {errors.slug && (
                <p className="mt-1.5 text-xs text-red-500">{errors.slug}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Category <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Tag
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
                />

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full appearance-none rounded-lg border border-dark/10 bg-light py-3 pl-10 pr-4 text-sm text-dark outline-none transition focus:border-primary"
                >
                  <option value="">Select category</option>
                  <option value="Environment">Environment</option>
                  <option value="Education">Education</option>
                  <option value="Regulation">Regulation</option>
                  <option value="Business">Business</option>
                </select>
              </div>

              {errors.category && (
                <p className="mt-1.5 text-xs text-red-500">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Short Description <span className="text-red-500">*</span>
              </label>

              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                rows={3}
                maxLength={250}
                placeholder="Write a short summary of your article..."
                className="w-full resize-y rounded-lg border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition placeholder:text-neutral/60 focus:border-primary"
              />

              <div className="mt-1 flex justify-between gap-3">
                {errors.excerpt ? (
                  <p className="text-xs text-red-500">{errors.excerpt}</p>
                ) : (
                  <p className="text-xs text-neutral">
                    A short introduction displayed on the website.
                  </p>
                )}

                <span className="shrink-0 text-xs text-neutral">
                  {form.excerpt.length}/250
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Article Content <span className="text-red-500">*</span>
              </label>

              <RichTextEditor
                value={form.content}
                onChange={(value) =>
                  setForm((previous) => ({
                    ...previous,
                    content: value,
                  }))
                }
                error={errors.content}
              />

              <p className="mt-1.5 text-xs text-neutral">
                Use the toolbar to format your article content.
              </p>

              {errors.content && (
                <p className="mt-1.5 text-xs text-red-500">{errors.content}</p>
              )}
            </div>
          </section>
        </div>

        <div className="space-y-5 xl:col-span-1">
          <section className="rounded-xl border border-dark/5 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-lime-100 p-2 text-secnear">
                <ImagePlus size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-dark">Featured Image</h2>
                <p className="text-xs text-neutral">Article thumbnail</p>
              </div>
            </div>

            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Article preview"
                  className="h-48 w-full rounded-lg object-cover"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute right-2 top-2 rounded-full bg-dark/70 p-2 text-white transition hover:bg-red-500"
                  aria-label="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-dark/15 bg-light px-4 text-center transition hover:border-primary/50 hover:bg-near/40">
                <div className="rounded-full bg-near p-3 text-secnear">
                  <ImagePlus size={23} />
                </div>

                <p className="mt-3 text-sm font-medium text-dark">
                  Click to upload image
                </p>
                <p className="mt-1 text-xs text-neutral">
                  PNG, JPG or WEBP (max. 2 MB)
                </p>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}

            {imagePreview && (
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-primary hover:underline">
                <ImagePlus size={16} />
                Change image
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}

            {errors.thumbnail && (
              <p className="mt-2 text-xs text-red-500">{errors.thumbnail}</p>
            )}
          </section>

          <section className="rounded-xl border border-dark/5 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-orange-100 p-2 text-primary">
                <CalendarDays size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-dark">Publishing</h2>
                <p className="text-xs text-neutral">
                  Control article visibility.
                </p>
              </div>
            </div>

            <label className="mb-2 block text-sm font-medium text-dark">
              Article Status
            </label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-dark/10 bg-light px-4 py-3 text-sm text-dark outline-none transition focus:border-primary"
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>

            <div className="mt-4 rounded-lg bg-light p-3">
              <div className="flex items-start gap-2">
                <Eye size={17} className="mt-0.5 shrink-0 text-neutral" />
                <div>
                  <p className="text-sm font-medium text-dark">
                    {form.status === "Published"
                      ? "Ready to publish"
                      : "Saved as draft"}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-neutral">
                    {form.status === "Published"
                      ? "This article is intended to be visible on your website."
                      : "This article will remain unpublished until you publish it."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3 rounded-xl border border-dark/5 bg-white p-5 shadow-sm">
            <button
              type="button"
              onClick={() => handleSubmit("Draft")}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-dark/10 px-4 py-3 text-sm font-medium text-dark transition hover:bg-light"
            >
              <Save size={17} />
              Save as Draft
            </button>

            <button
              type="button"
              onClick={() => handleSubmit("Published")}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white transition hover:bg-primary/90"
            >
              <Send size={17} />
              {isEditMode ? "Update Article" : "Publish Article"}
            </button>

            <Link
              to="/dashboard/articles"
              className="flex w-full items-center justify-center rounded-lg px-4 py-2 text-sm text-neutral transition hover:bg-light"
            >
              Cancel
            </Link>
          </section>
        </div>
      </form>
    </div>
  );
};

export default ArticleFormPage;
