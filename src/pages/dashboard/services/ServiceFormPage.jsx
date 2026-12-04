import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, X, Save, Send } from "lucide-react";

const dummyServices = [
  {
    id: "1",
    name: "Environmental Planning",
    slug: "environmental-planning",
    description:
      "Layanan konsultasi dan perencanaan lingkungan untuk membantu perusahaan memenuhi kebutuhan perizinan.",
    image: null,
    status: "Published",
  },
  {
    id: "2",
    name: "Environmental Permits",
    slug: "environmental-permits",
    description:
      "Layanan pengurusan dokumen dan persetujuan teknis lingkungan sesuai dengan ketentuan yang berlaku.",
    image: null,
    status: "Published",
  },
  {
    id: "3",
    name: "Environmental Compliance",
    slug: "environmental-compliance",
    description:
      "Layanan pendampingan perusahaan dalam memenuhi kewajiban dan kepatuhan terhadap regulasi lingkungan.",
    image: null,
    status: "Draft",
  },
];

export default function ServiceFormPage() {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(serviceSlug);

  const existingService = dummyServices.find(
    (service) => service.slug === serviceSlug,
  );

  const [form, setForm] = useState({
    name: existingService?.name || "",
    slug: existingService?.slug || "",
    description: existingService?.description || "",
    status: existingService?.status || "Draft",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    existingService?.image || null,
  );

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!imageFile) return;

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const generateSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleNameChange = (value) => {
    setForm((prev) => ({
      ...prev,
      name: value,
      slug: slugManuallyEdited ? prev.slug : generateSlug(value),
    }));

    setErrors((prev) => ({
      ...prev,
      name: "",
    }));
  };

  const handleSlugChange = (value) => {
    setSlugManuallyEdited(true);

    setForm((prev) => ({
      ...prev,
      slug: generateSlug(value),
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("Format gambar harus JPG, PNG, atau WEBP.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Ukuran gambar maksimal 2MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Service name wajib diisi.";
    }

    if (!form.slug.trim()) {
      newErrors.slug = "Slug wajib diisi.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description wajib diisi.";
    }

    if (!imagePreview) {
      newErrors.image = "Thumbnail Service wajib diunggah.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e, status) => {
    e.preventDefault();

    const updatedForm = {
      ...form,
      status,
      image: imageFile || imagePreview,
    };

    if (!validateForm()) return;

    console.log("Service Data:", updatedForm);

    alert(
      isEdit
        ? "Service berhasil diperbarui (dummy)."
        : "Service berhasil ditambahkan (dummy).",
    );

    navigate("/dashboard/services");
  };

  if (isEdit && !existingService) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-dark">Service Not Found</h2>
        <p className="mt-2 text-sm text-neutral">
          Service yang ingin Anda edit tidak ditemukan.
        </p>
        <Link
          to="/dashboard/services"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-5">
      <div>
        <Link
          to="/dashboard/services"
          className="mb-4 inline-flex items-center gap-2 text-sm text-neutral transition hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Services
        </Link>

        <h1 className="text-2xl font-bold text-dark">
          {isEdit ? "Edit Service" : "Add New Service"}
        </h1>

        <p className="mt-1 text-sm text-neutral">
          {isEdit
            ? "Perbarui informasi Service Anda."
            : "Tambahkan Service baru untuk ditampilkan pada website."}
        </p>
      </div>

      <form
        onSubmit={(e) => handleSubmit(e, form.status)}
        className="space-y-6"
      >
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-5 font-semibold text-dark">General Information</h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Service Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Enter service name"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary"
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Slug <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.slug}
                onChange={(e) => handleSlugChange(e.target.value)}
                placeholder="service-slug"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary"
              />

              <p className="mt-1 text-xs text-neutral">
                Slug digunakan sebagai bagian dari URL Service.
              </p>

              {errors.slug && (
                <p className="mt-1 text-xs text-red-500">{errors.slug}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                rows={5}
                value={form.description}
                onChange={(e) => {
                  setForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }));
                }}
                placeholder="Write service description..."
                className="w-full resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
              />

              {errors.description && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.description}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-2 font-semibold text-dark">Service Thumbnail</h2>

          <p className="mb-5 text-sm text-neutral">
            Upload gambar utama untuk Service ini. Format JPG, PNG, atau WEBP
            dengan ukuran maksimal 2MB.
          </p>

          {imagePreview ? (
            <div className="relative max-w-md overflow-hidden rounded-xl border border-gray-200">
              <img
                src={imagePreview}
                alt="Service Preview"
                className="h-52 w-full object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow transition hover:bg-red-50"
              >
                <X size={17} />
              </button>
            </div>
          ) : (
            <label className="flex max-w-md cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-light px-5 py-10 text-center transition hover:border-primary">
              <ImagePlus size={36} className="text-neutral" />

              <span className="mt-3 text-sm font-semibold text-dark">
                Click to upload thumbnail
              </span>

              <span className="mt-1 text-xs text-neutral">
                JPG, PNG, WEBP (Max. 2MB)
              </span>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}

          {errors.image && (
            <p className="mt-2 text-xs text-red-500">{errors.image}</p>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-4 font-semibold text-dark">Publishing Status</h2>

          <select
            value={form.status}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                status: e.target.value,
              }))
            }
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary sm:max-w-xs"
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/dashboard/services"
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-center text-sm font-semibold text-neutral transition hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="button"
            onClick={(e) => handleSubmit(e, "Draft")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-near"
          >
            <Save size={17} />
            Save as Draft
          </button>

          <button
            type="button"
            onClick={(e) => handleSubmit(e, "Published")}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Send size={17} />
            {isEdit ? "Update Service" : "Publish Service"}
          </button>
        </div>
      </form>
    </div>
  );
}
