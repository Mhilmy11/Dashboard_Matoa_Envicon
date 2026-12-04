import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, X, Save, Send } from "lucide-react";

const dummyServices = [
  {
    id: "1",
    name: "Environmental Planning",
    slug: "environmental-planning",
    products: [
      {
        id: "101",
        name: "AMDAL",
        slug: "amdal",
        description: "Penyusunan dokumen Analisis Mengenai Dampak Lingkungan.",
        image: null,
        status: "Published",
      },
      {
        id: "102",
        name: "UKL-UPL",
        slug: "ukl-upl",
        description:
          "Penyusunan dokumen Upaya Pengelolaan dan Pemantauan Lingkungan.",
        image: null,
        status: "Published",
      },
      {
        id: "103",
        name: "SPPL",
        slug: "sppl",
        description:
          "Penyusunan Surat Pernyataan Kesanggupan Pengelolaan Lingkungan.",
        image: null,
        status: "Draft",
      },
    ],
  },
  {
    id: "2",
    name: "Environmental Permits",
    slug: "environmental-permits",
    products: [
      {
        id: "201",
        name: "Pertek Emisi",
        slug: "pertek-emisi",
        description: "Pengurusan Persetujuan Teknis pemenuhan baku mutu emisi.",
        image: null,
        status: "Published",
      },
      {
        id: "202",
        name: "Pertek BMAL",
        slug: "pertek-bmal",
        description: "Pengurusan Persetujuan Teknis air limbah.",
        image: null,
        status: "Published",
      },
      {
        id: "203",
        name: "Rintek TPS LB3",
        slug: "rintek-tps-lb3",
        description: "Penyusunan rincian teknis penyimpanan limbah B3.",
        image: null,
        status: "Published",
      },
      {
        id: "204",
        name: "SLO",
        slug: "slo",
        description: "Pengurusan Surat Kelayakan Operasional.",
        image: null,
        status: "Draft",
      },
    ],
  },
  {
    id: "3",
    name: "Environmental Compliance",
    slug: "environmental-compliance",
    products: [
      {
        id: "301",
        name: "Environmental Monitoring",
        slug: "environmental-monitoring",
        description:
          "Pendampingan pemantauan dan pelaporan lingkungan perusahaan.",
        image: null,
        status: "Published",
      },
      {
        id: "302",
        name: "Environmental Audit",
        slug: "environmental-audit",
        description: "Pendampingan pelaksanaan audit lingkungan.",
        image: null,
        status: "Draft",
      },
    ],
  },
];

export default function ProductFormPage() {
  const { serviceSlug, productSlug } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(productSlug);

  const parentService = dummyServices.find(
    (service) => service.slug === serviceSlug,
  );

  const existingProduct = parentService?.products.find(
    (product) => product.slug === productSlug,
  );

  const [form, setForm] = useState({
    serviceId: parentService?.id || "",
    name: existingProduct?.name || "",
    slug: existingProduct?.slug || "",
    description: existingProduct?.description || "",
    status: existingProduct?.status || "Draft",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(
    existingProduct?.image || null,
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

    if (!form.serviceId) {
      newErrors.serviceId = "Service wajib dipilih.";
    }

    if (!form.name.trim()) {
      newErrors.name = "Product name wajib diisi.";
    }

    if (!form.slug.trim()) {
      newErrors.slug = "Slug wajib diisi.";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description wajib diisi.";
    }

    if (!imagePreview) {
      newErrors.image = "Product thumbnail wajib diunggah.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e, status) => {
    e.preventDefault();

    if (!validateForm()) return;

    const selectedService = dummyServices.find(
      (service) => service.id === form.serviceId,
    );

    const productData = {
      ...form,
      status,
      image: imageFile || imagePreview,
      serviceName: selectedService?.name,
    };

    console.log("Product Data:", productData);

    alert(
      isEdit
        ? "Product berhasil diperbarui (dummy)."
        : "Product berhasil ditambahkan (dummy).",
    );

    navigate(`/dashboard/services/${form.serviceSlug}`);
  };

  if (!parentService) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-dark">Service Not Found</h2>

        <p className="mt-2 text-sm text-neutral">
          Service induk yang dipilih tidak ditemukan.
        </p>

        <Link
          to={`/dashboard/services/${serviceSlug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>
      </div>
    );
  }

  if (isEdit && !existingProduct) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-dark">Product Not Found</h2>

        <p className="mt-2 text-sm text-neutral">
          Product yang ingin Anda edit tidak ditemukan pada Service ini.
        </p>

        <Link
          to={`/dashboard/services/${serviceSlug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          <ArrowLeft size={16} />
          Back to Service
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-5">
      <div>
        <Link
          to={`/dashboard/services/${serviceSlug}`}
          className="mb-4 inline-flex items-center gap-2 text-sm text-neutral transition hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to {parentService.name}
        </Link>

        <h1 className="text-2xl font-bold text-dark">
          {isEdit ? "Edit Product" : "Add New Product"}
        </h1>

        <p className="mt-1 text-sm text-neutral">
          {isEdit
            ? "Perbarui informasi Product."
            : "Tambahkan Product baru ke dalam Service."}
        </p>
      </div>

      <form
        onSubmit={(e) => handleSubmit(e, form.status)}
        className="space-y-6"
      >
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-5 font-semibold text-dark">Parent Service</h2>

          <label className="mb-2 block text-sm font-medium text-dark">
            Select Service <span className="text-red-500">*</span>
          </label>

          <select
            value={form.serviceId}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                serviceId: e.target.value,
              }))
            }
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="">Select a Service</option>

            {dummyServices.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
              </option>
            ))}
          </select>

          {errors.serviceId && (
            <p className="mt-1 text-xs text-red-500">{errors.serviceId}</p>
          )}

          <p className="mt-2 text-xs text-neutral">
            Setiap Product hanya dapat dimiliki oleh satu Service.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="mb-5 font-semibold text-dark">General Information</h2>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-dark">
                Product Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Enter product name"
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
                placeholder="product-slug"
                className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-primary"
              />

              <p className="mt-1 text-xs text-neutral">
                Slug digunakan sebagai bagian dari URL Product.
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
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Write product description..."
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
          <h2 className="mb-2 font-semibold text-dark">Product Thumbnail</h2>

          <p className="mb-5 text-sm text-neutral">
            Upload gambar utama Product. Format JPG, PNG, atau WEBP dengan
            ukuran maksimal 2MB.
          </p>

          {imagePreview ? (
            <div className="relative max-w-md overflow-hidden rounded-xl border border-gray-200">
              <img
                src={imagePreview}
                alt="Product Preview"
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
            to={`/dashboard/services/${serviceSlug}`}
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
            {isEdit ? "Update Product" : "Publish Product"}
          </button>
        </div>
      </form>
    </div>
  );
}
