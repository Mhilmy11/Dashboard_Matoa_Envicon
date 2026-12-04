import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  Trash2,
  Package,
  Layers3,
  MoreVertical,
} from "lucide-react";

const initialServices = [
  {
    id: "1",
    name: "Environmental Planning",
    slug: "environmental-planning",
    description:
      "Layanan konsultasi dan perencanaan lingkungan untuk membantu perusahaan memenuhi kebutuhan perizinan.",
    image: null,
    status: "Published",
    productCount: 3,
    createdAt: "12 Nov 2026",
  },
  {
    id: "2",
    name: "Environmental Permits",
    slug: "environmental-permits",
    description:
      "Layanan pengurusan dokumen dan persetujuan teknis lingkungan sesuai dengan ketentuan yang berlaku.",
    image: null,
    status: "Published",
    productCount: 4,
    createdAt: "15 Nov 2026",
  },
  {
    id: "3",
    name: "Environmental Compliance",
    slug: "environmental-compliance",
    description:
      "Layanan pendampingan perusahaan dalam memenuhi kewajiban dan kepatuhan terhadap regulasi lingkungan.",
    image: null,
    status: "Draft",
    productCount: 2,
    createdAt: "20 Nov 2026",
  },
];

const statusStyles = {
  Published: "bg-green-100 text-green-700",
  Draft: "bg-yellow-100 text-yellow-700",
};

export default function ServicesPage() {
  const [services, setServices] = useState(initialServices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesSearch = service.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || service.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [services, search, statusFilter]);

  const handleDelete = (service) => {
    if (service.productCount > 0) {
      alert(
        `Service "${service.name}" belum bisa dihapus karena masih memiliki ${service.productCount} Product. Silakan hapus atau pindahkan Product terlebih dahulu.`,
      );
      return;
    }

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus Service "${service.name}"?`,
    );

    if (!confirmed) return;

    setServices((prev) => prev.filter((item) => item.id !== service.id));
  };

  return (
    <div className="space-y-6 p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark">Services Management</h1>
          <p className="mt-1 text-sm text-neutral">
            Kelola seluruh layanan yang ditampilkan pada website.
          </p>
        </div>

        <Link
          to="/dashboard/services/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Plus size={18} />
          Add Service
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral">Total Services</p>
              <h2 className="mt-2 text-2xl font-bold text-dark">
                {services.length}
              </h2>
            </div>
            <div className="rounded-lg bg-near p-3 text-secnear">
              <Layers3 size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral">Total Products</p>
              <h2 className="mt-2 text-2xl font-bold text-dark">
                {services.reduce(
                  (total, service) => total + service.productCount,
                  0,
                )}
              </h2>
            </div>
            <div className="rounded-lg bg-near p-3 text-secnear">
              <Package size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search service..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-dark outline-none focus:border-primary"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
        </div>
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-dark">All Services</h2>
          <p className="text-sm text-neutral">
            {filteredServices.length} services found
          </p>
        </div>

        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
              >
                <div className="flex h-44 items-center justify-center bg-near">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Layers3 size={48} className="text-secnear" />
                  )}
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-dark">
                        {service.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral">
                        {service.description}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[service.status]
                      }`}
                    >
                      {service.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-light px-3 py-2.5">
                    <Package size={17} className="text-secnear" />
                    <span className="text-sm text-dark">
                      <strong>{service.productCount}</strong> Products
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <Link
                      to={`/dashboard/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <Eye size={16} />
                      View Details
                    </Link>

                    <div className="flex items-center gap-1">
                      <Link
                        to={`/dashboard/services/edit/${service.slug}`}
                        title="Edit Service"
                        className="rounded-lg p-2 text-neutral transition hover:bg-near hover:text-secnear"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(service)}
                        title={
                          service.productCount > 0
                            ? "Hapus Product terlebih dahulu"
                            : "Delete Service"
                        }
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center">
            <Layers3 size={36} className="mx-auto text-neutral" />
            <h3 className="mt-3 font-semibold text-dark">No Services Found</h3>
            <p className="mt-1 text-sm text-neutral">
              Coba gunakan kata kunci atau filter yang berbeda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
