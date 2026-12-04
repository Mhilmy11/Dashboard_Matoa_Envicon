import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  MessageSquareQuote,
  Pencil,
  Trash2,
  Building2,
  UserRound,
} from "lucide-react";

const initialTestimonials = [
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

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [search, setSearch] = useState("");

  const filteredTestimonials = testimonials.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.companyName.toLowerCase().includes(keyword) ||
      item.employeeName.toLowerCase().includes(keyword)
    );
  });

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus testimonial ini?",
    );

    if (!confirmed) return;

    setTestimonials((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Testimonials</h1>
          <p className="text-neutral text-sm mt-1">
            Manage testimonials from your clients.
          </p>
        </div>

        <Link
          to="/dashboard/testimonials/create"
          className="inline-flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition"
        >
          <Plus size={18} />
          Add Testimonial
        </Link>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-near rounded-lg flex items-center justify-center text-secnear">
            <MessageSquareQuote size={24} />
          </div>

          <div>
            <p className="text-sm text-neutral">Total Testimonials</p>
            <h2 className="text-2xl font-bold text-dark">
              {testimonials.length}
            </h2>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-dark">
              All Testimonials
            </h2>
            <p className="text-sm text-neutral mt-1">
              {filteredTestimonials.length} testimonials found
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or employee..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-primary"
            />
          </div>
        </div>

        {filteredTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredTestimonials.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-100 rounded-xl p-5 flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-near flex items-center justify-center overflow-hidden shrink-0">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.companyName}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Building2 size={22} className="text-secnear" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-dark truncate">
                      {item.companyName}
                    </h3>
                    <p className="text-xs text-neutral">Client Testimonial</p>
                  </div>
                </div>

                <div className="my-5 flex-1">
                  <MessageSquareQuote size={22} className="text-primary mb-3" />
                  <p className="text-sm text-neutral leading-relaxed line-clamp-4">
                    "{item.review}"
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-start gap-2">
                    <UserRound
                      size={18}
                      className="text-neutral mt-0.5 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-dark">
                        {item.employeeName}
                      </p>
                      {item.position && (
                        <p className="text-xs text-neutral mt-0.5">
                          {item.position}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-5">
                  <Link
                    to={`/dashboard/testimonials/edit/${item.id}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2 text-sm text-neutral hover:bg-gray-50 transition"
                  >
                    <Pencil size={15} />
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex items-center justify-center p-2 border border-red-100 text-red-500 rounded-lg hover:bg-red-50 transition"
                    title="Delete testimonial"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-xl py-14 px-5 text-center">
            <MessageSquareQuote
              size={36}
              className="mx-auto text-neutral mb-3"
            />
            <h3 className="font-semibold text-dark">No testimonials found</h3>
            <p className="text-sm text-neutral mt-1">
              Try another keyword or add a new testimonial.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestimonialsPage;
