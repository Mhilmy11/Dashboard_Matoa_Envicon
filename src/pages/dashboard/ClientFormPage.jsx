import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  Upload,
  X,
  Save,
  Globe,
  Building2,
} from "lucide-react";

const dummyClients = [
  {
    id: "1",
    name: "PT Matoa Envicon",
    website: "https://matoaenvicon.co.id",
    description: "Environmental consulting company.",
    logo: null,
  },
  {
    id: "2",
    name: "DSA Consulting",
    website: "https://dsaconsulting.co.id",
    description: "Professional consulting services.",
    logo: null,
  },
  {
    id: "3",
    name: "Ravatra Academy",
    website: "https://ravatra.com",
    description: "Professional education and training.",
    logo: null,
  },
];

const ClientFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const existingClient = dummyClients.find((client) => client.id === id);

  const [form, setForm] = useState({
    name: existingClient?.name || "",
    website: existingClient?.website || "",
    description: existingClient?.description || "",
  });

  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(existingClient?.logo || null);

  const [errors, setErrors] = useState({});

  // Cleanup temporary preview URL
  useEffect(() => {
    return () => {
      if (logoPreview?.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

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

    const allowedTypes = ["image/png", "image/jpeg", "image/svg+xml"];

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        logo: "Please upload a PNG, JPG, JPEG, or SVG image.",
      }));
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        logo: "Logo size must not exceed 2MB.",
      }));
      e.target.value = "";
      return;
    }

    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      logo: "",
    }));

    e.target.value = "";
  };

  const handleRemoveLogo = () => {
    setLogoFile(null);
    setLogoPreview(null);

    setErrors((prev) => ({
      ...prev,
      logo: "Client logo is required.",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Client name is required.";
    }

    if (form.website.trim()) {
      try {
        const url = new URL(form.website);

        if (!["http:", "https:"].includes(url.protocol)) {
          newErrors.website = "Please enter a valid website URL.";
        }
      } catch {
        newErrors.website = "Please enter a valid website URL.";
      }
    }

    if (!logoPreview) {
      newErrors.logo = "Client logo is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const clientData = {
      ...form,
      logo: logoFile || existingClient?.logo || null,
    };

    console.log(isEditMode ? "Updated Client:" : "New Client:", clientData);

    alert(
      isEditMode
        ? "Client updated successfully!"
        : "Client added successfully!",
    );

    navigate("/dashboard/clients");
  };

  if (isEditMode && !existingClient) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <Building2 size={48} className="text-neutral mb-4" />

        <h2 className="text-xl font-semibold text-dark">Client Not Found</h2>

        <p className="text-neutral mt-2">
          The client you're looking for does not exist.
        </p>

        <Link
          to="/dashboard/clients"
          className="mt-5 px-5 py-2.5 bg-primary text-white rounded-lg"
        >
          Back to Clients
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-5">
      <div>
        <Link
          to="/dashboard/clients"
          className="inline-flex items-center gap-2 text-sm text-neutral hover:text-primary transition"
        >
          <ArrowLeft size={16} />
          Back to Clients
        </Link>

        <h1 className="text-2xl font-bold text-dark mt-3">
          {isEditMode ? "Edit Client" : "Add New Client"}
        </h1>

        <p className="text-sm text-neutral mt-1">
          {isEditMode
            ? "Update your client information and logo."
            : "Add a new client to your client directory."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-semibold text-dark">Client Information</h2>
            <p className="text-sm text-neutral mt-1">
              Enter the basic information about your client.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark mb-2">
              Client Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <Building2
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
              />

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter client name"
                className={`w-full pl-10 pr-4 py-3 border rounded-lg outline-none text-sm transition ${
                  errors.name
                    ? "border-red-400"
                    : "border-gray-200 focus:border-primary"
                }`}
              />
            </div>

            {errors.name && (
              <p className="text-xs text-red-500 mt-2">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark mb-2">
              Website URL
            </label>

            <div className="relative">
              <Globe
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
              />

              <input
                type="url"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className={`w-full pl-10 pr-4 py-3 border rounded-lg outline-none text-sm transition ${
                  errors.website
                    ? "border-red-400"
                    : "border-gray-200 focus:border-primary"
                }`}
              />
            </div>

            {errors.website && (
              <p className="text-xs text-red-500 mt-2">{errors.website}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark mb-2">
              Description
            </label>

            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="Write a short description about this client..."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-primary transition text-sm resize-none"
            />
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="font-semibold text-dark">Client Logo</h2>
            <p className="text-sm text-neutral mt-1">
              Upload your client's company logo.
            </p>
          </div>

          {logoPreview ? (
            <div className="border border-gray-200 rounded-xl p-5">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-32 h-32 bg-light border border-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
                  <img
                    src={logoPreview}
                    alt="Client logo preview"
                    className="w-full h-full object-contain p-3"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <p className="font-medium text-dark">Logo Preview</p>

                  <p className="text-xs text-neutral mt-1 break-all">
                    {logoFile?.name || "Existing client logo"}
                  </p>

                  <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
                    <label
                      htmlFor="client-logo"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-dark hover:bg-light cursor-pointer transition"
                    >
                      <Upload size={15} />
                      Change Logo
                    </label>

                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm text-red-500 border border-red-100 rounded-lg hover:bg-red-50 transition"
                    >
                      <X size={15} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <label
              htmlFor="client-logo"
              className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 hover:border-primary rounded-xl p-8 sm:p-10 cursor-pointer transition bg-light/40"
            >
              <div className="w-14 h-14 rounded-full bg-near flex items-center justify-center">
                <ImagePlus size={26} className="text-secnear" />
              </div>

              <p className="font-medium text-dark mt-4">
                Click to upload your logo
              </p>

              <p className="text-xs text-neutral mt-2 text-center">
                PNG, JPG, JPEG, or SVG (Max. 2MB)
              </p>
            </label>
          )}

          <input
            id="client-logo"
            type="file"
            accept="image/png,image/jpeg,image/svg+xml"
            onChange={handleLogoChange}
            className="hidden"
          />

          {errors.logo && <p className="text-xs text-red-500">{errors.logo}</p>}
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
          <Link
            to="/dashboard/clients"
            className="px-5 py-3 text-center text-sm font-medium text-neutral border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-medium rounded-lg hover:opacity-90 transition"
          >
            <Save size={17} />
            {isEditMode ? "Update Client" : "Save Client"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientFormPage;
