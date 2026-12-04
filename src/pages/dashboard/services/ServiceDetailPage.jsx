import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Plus,
  Package,
  Layers3,
  CalendarDays,
  ExternalLink,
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
    createdAt: "12 Nov 2026",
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
    description:
      "Layanan pengurusan dokumen dan persetujuan teknis lingkungan sesuai dengan ketentuan yang berlaku.",
    image: null,
    status: "Published",
    createdAt: "15 Nov 2026",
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
    description:
      "Layanan pendampingan perusahaan dalam memenuhi kewajiban dan kepatuhan terhadap regulasi lingkungan.",
    image: null,
    status: "Draft",
    createdAt: "20 Nov 2026",
    products: [
      {
        id: "301",
        slug: "environmental-monitoring",
        name: "Environmental Monitoring",
        description:
          "Pendampingan pemantauan dan pelaporan lingkungan perusahaan.",
        image: null,
        status: "Published",
      },
      {
        id: "302",
        slug: "environmental-audit",
        name: "Environmental Audit",
        description: "Pendampingan pelaksanaan audit lingkungan.",
        image: null,
        status: "Draft",
      },
    ],
  },
];

const statusStyles = {
  Published: "bg-green-100 text-green-700",
  Draft: "bg-yellow-100 text-yellow-700",
};

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();

  const [services, setServices] = useState(initialServices);

  const service = services.find((item) => item.slug === serviceSlug);

  const handleDeleteProduct = (product) => {
    const confirmed = window.confirm(
      `Apakah Anda yakin ingin menghapus Product "${product.name}"?`,
    );

    if (!confirmed) return;

    setServices((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              products: item.products.filter(
                (productItem) => productItem.id !== product.id,
              ),
            }
          : item,
      ),
    );
  };

  if (!service) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <Layers3 size={36} className="mx-auto text-neutral" />

        <h2 className="mt-3 text-lg font-semibold text-dark">
          Service Not Found
        </h2>

        <p className="mt-2 text-sm text-neutral">
          Service yang Anda cari tidak ditemukan.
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
    <div className="space-y-6 p-5">
      <div>
        <Link
          to="/dashboard/services"
          className="mb-4 inline-flex items-center gap-2 text-sm text-neutral transition hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Services
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-dark">Service Details</h1>
            <p className="mt-1 text-sm text-neutral">
              Lihat dan kelola informasi Service serta Product di dalamnya.
            </p>
          </div>

          <Link
            to={`/dashboard/services/edit/${service.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Pencil size={17} />
            Edit Service
          </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col lg:flex-row">
          <div className="flex h-52 items-center justify-center bg-near lg:h-auto lg:min-h-[260px] lg:w-[35%]">
            {service.image ? (
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <Layers3 size={64} className="text-secnear" />
            )}
          </div>

          <div className="flex-1 space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  statusStyles[service.status]
                }`}
              >
                {service.status}
              </span>

              <span className="text-xs text-neutral">
                Service ID: #{service.id}
              </span>
            </div>

            <div>
              <h2 className="text-xl font-bold text-dark">{service.name}</h2>

              <p className="mt-3 text-sm leading-relaxed text-neutral">
                {service.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs text-neutral">Slug</p>
                <p className="mt-1 break-all text-sm font-medium text-dark">
                  {service.slug}
                </p>
              </div>

              <div>
                <p className="text-xs text-neutral">Created At</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-dark">
                  <CalendarDays size={15} />
                  {service.createdAt}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral">Total Products</p>
              <h3 className="mt-2 text-2xl font-bold text-dark">
                {service.products.length}
              </h3>
            </div>

            <div className="rounded-lg bg-near p-3 text-secnear">
              <Package size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral">Published Products</p>
              <h3 className="mt-2 text-2xl font-bold text-dark">
                {
                  service.products.filter(
                    (product) => product.status === "Published",
                  ).length
                }
              </h3>
            </div>

            <div className="rounded-lg bg-near p-3 text-secnear">
              <Layers3 size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-dark">Products Management</h2>
            <p className="mt-1 text-sm text-neutral">
              Kelola Product milik {service.name}.
            </p>
          </div>

          <Link
            to={`/dashboard/services/${service.slug}/products/create`}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Plus size={18} />
            Add Product
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          {service.products.length > 0 ? (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left">
                  <thead className="bg-light text-xs uppercase text-neutral">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Product</th>
                      <th className="px-5 py-4 font-semibold">Description</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 text-right font-semibold">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {service.products.map((product) => (
                      <tr key={product.id}>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-near text-secnear">
                              {product.image ? (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="h-full w-full rounded-lg object-cover"
                                />
                              ) : (
                                <Package size={20} />
                              )}
                            </div>

                            <span className="text-sm font-semibold text-dark">
                              {product.name}
                            </span>
                          </div>
                        </td>

                        <td className="max-w-xs px-5 py-4 text-sm text-neutral">
                          <p className="line-clamp-2">{product.description}</p>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              statusStyles[product.status]
                            }`}
                          >
                            {product.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/dashboard/services/${service.slug}/products/edit/${product.slug}`}
                              title="Edit Product"
                              className="rounded-lg p-2 text-neutral transition hover:bg-near hover:text-secnear"
                            >
                              <Pencil size={17} />
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(product)}
                              title="Delete Product"
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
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

              <div className="divide-y divide-gray-100 md:hidden">
                {service.products.map((product) => (
                  <div key={product.id} className="space-y-3 p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-near text-secnear">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full rounded-lg object-cover"
                          />
                        ) : (
                          <Package size={21} />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-dark">
                          {product.name}
                        </h3>
                        <span
                          className={`mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                            statusStyles[product.status]
                          }`}
                        >
                          {product.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-neutral">
                      {product.description}
                    </p>

                    <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                      <Link
                        to={`/dashboard/services/${service.id}/products/edit/${product.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-dark"
                      >
                        <Pencil size={14} />
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(product)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-medium text-red-500"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="px-5 py-12 text-center">
              <Package size={36} className="mx-auto text-neutral" />

              <h3 className="mt-3 font-semibold text-dark">No Products Yet</h3>

              <p className="mt-1 text-sm text-neutral">
                Belum ada Product pada Service ini.
              </p>

              <Link
                to={`/dashboard/services/${service.id}/products/create`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <Plus size={16} />
                Add Your First Product
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
