import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ImagePlus, X } from "lucide-react";

const dummyTestimonials = [
  {
    id: 1,
    companyName: "PT Matoa Envicon",
    employeeName: "Budi Santoso",
    position: "Environmental Manager",
    logo: null,
    review:
      "Pelayanan yang diberikan sangat profesional dan membantu perusahaan kami dalam memenuhi kebutuhan perizinan lingkungan.",
  },
  {
    id: 2,
    companyName: "DSA Consulting",
    employeeName: "Andi Wijaya",
    position: "Director",
    logo: null,
    review:
      "Tim yang responsif, komunikatif, dan mampu memberikan solusi sesuai dengan kebutuhan perusahaan kami.",
  },
  {
    id: 3,
    companyName: "Ravatra Academy",
    employeeName: "Siti Rahmawati",
    position: "Training Manager",
    logo: null,
    review:
      "Kerja sama yang sangat baik. Proses komunikasi berjalan lancar dan hasil pekerjaan sesuai dengan harapan kami.",
  },
];

const TestimonialFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEdit = Boolean(id);

  const existingTestimonial = dummyTestimonials.find(
    (item) => item.id === Number(id),
  );

  const [form, setForm] = useState({
    companyName: existingTestimonial?.companyName || "",
    employeeName: existingTestimonial?.employeeName || "",
    position: existingTestimonial?.position || "",
    review: existingTestimonial?.review || "",
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(
    existingTestimonial?.logo || null,
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!logoFile) return;

    const previewUrl = URL.createObjectURL(logoFile);
    setLogoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [logoFile]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/svg+xml",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a JPG, PNG, WEBP, or SVG image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Logo size must not exceed 2MB.");
      e.target.value = "";
      return;
    }

    setLogoFile(file);
  };

  const removeLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);

    const input = document.getElementById("companyLogo");
    if (input) input.value = "";
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.companyName.trim()) {
      newErrors.companyName = "Company name is required.";
    }

    if (!form.employeeName.trim()) {
      newErrors.employeeName = "Employee name is required.";
    }

    if (!form.review.trim()) {
      newErrors.review = "Review text is required.";
    }

    if (!logoPreview) {
      newErrors.logo = "Company logo is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const testimonialData = {
      ...form,
      logo: logoFile,
    };

    console.log("Testimonial Data:", testimonialData);

    alert(
      isEdit
        ? "Testimonial updated successfully!"
        : "Testimonial created successfully!",
    );

    navigate("/dashboard/testimonials");
  };

  if (isEdit && !existingTestimonial) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
        <h2 className="text-lg font-semibold text-dark">
          Testimonial Not Found
        </h2>
        <p className="text-sm text-neutral mt-2">
          The testimonial you're looking for does not exist.
        </p>
        <Link
          to="/dashboard/testimonials"
          className="inline-flex items-center gap-2 mt-5 text-primary text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Back to Testimonials
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-5">
      <div>
        <Link
          to="/dashboard/testimonials"
          className="inline-flex items-center gap-2 text-sm text-neutral hover:text-primary transition mb-4"
        >
          <ArrowLeft size={17} />
          Back to Testimonials
        </Link>

        <h1 className="text-2xl font-bold text-dark">
          {isEdit ? "Edit Testimonial" : "Add Testimonial"}
        </h1>

        <p className="text-sm text-neutral mt-1">
          {isEdit
            ? "Update your client testimonial information."
            : "Add a new testimonial from your client."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 rounded-xl p-5 md:p-6 space-y-6"
      >
        <div className="space-y-2">
          <label className="block text-sm font-medium text-dark">
            Company Logo <span className="text-red-500">*</span>
          </label>

          {logoPreview ? (
            <div className="relative w-32 h-32 border border-gray-200 rounded-xl p-3">
              <img
                src={logoPreview}
                alt="Company logo preview"
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={removeLogo}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                title="Remove logo"
              >
                <X size={15} />
              </button>
            </div>
          ) : (
            <label
              htmlFor="companyLogo"
              className="flex flex-col items-center justify-center w-full md:w-72 h-40 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary transition"
            >
              <ImagePlus size={28} className="text-neutral mb-2" />
              <span className="text-sm font-medium text-dark">
                Click to upload logo
              </span>
              <span className="text-xs text-neutral mt-1">
                PNG, JPG, WEBP or SVG (Max. 2MB)
              </span>
            </label>
          )}

          <input
            id="companyLogo"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,.svg"
            onChange={handleLogoChange}
            className="hidden"
          />

          {errors.logo && <p className="text-xs text-red-500">{errors.logo}</p>}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-dark">
            Company Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Enter company name"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary"
          />

          {errors.companyName && (
            <p className="text-xs text-red-500">{errors.companyName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-dark">
            Employee Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="employeeName"
            value={form.employeeName}
            onChange={handleChange}
            placeholder="Enter employee name"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary"
          />

          {errors.employeeName && (
            <p className="text-xs text-red-500">{errors.employeeName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-dark">
            Position
            <span className="text-neutral font-normal ml-1">(Optional)</span>
          </label>

          <input
            type="text"
            name="position"
            value={form.position}
            onChange={handleChange}
            placeholder="Enter employee position"
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-dark">
            Review Text <span className="text-red-500">*</span>
          </label>

          <textarea
            name="review"
            value={form.review}
            onChange={handleChange}
            rows={6}
            placeholder="Write the client's testimonial here..."
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary resize-y"
          />

          {errors.review && (
            <p className="text-xs text-red-500">{errors.review}</p>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-100">
          <Link
            to="/dashboard/testimonials"
            className="px-5 py-2.5 text-sm font-medium text-neutral border border-gray-200 rounded-lg text-center hover:bg-gray-50 transition"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="px-5 py-2.5 bg-primary text-white text-sm font-medium rounded-lg hover:opacity-90 transition"
          >
            {isEdit ? "Update Testimonial" : "Save Testimonial"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TestimonialFormPage;
