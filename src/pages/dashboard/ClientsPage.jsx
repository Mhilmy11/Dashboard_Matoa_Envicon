import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Globe,
  Users,
  ExternalLink,
  Image as ImageIcon,
} from "lucide-react";

const initialClients = [
  {
    id: "1",
    name: "PT Matoa Envicon",
    website: "https://matoaenvicon.co.id",
    description: "Environmental consulting company.",
    logo: null,
    initials: "ME",
    color: "bg-green-100 text-green-700",
  },
  {
    id: "2",
    name: "DSA Consulting",
    website: "https://dsaconsulting.id",
    description: "Professional consulting services.",
    logo: null,
    initials: "DSA",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "3",
    name: "Ravatra Academy",
    website: "https://ravatraacademy.id",
    description: "Professional education and training.",
    logo: null,
    initials: "RA",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: "4",
    name: "Company Alpha",
    website: "https://companyalpha.com",
    description: "Business and technology solutions.",
    logo: null,
    initials: "CA",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "5",
    name: "Company Beta",
    website: "",
    description: "Corporate business services.",
    logo: null,
    initials: "CB",
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    id: "6",
    name: "Company Gamma",
    website: "https://companygamma.com",
    description: "Professional business partner.",
    logo: null,
    initials: "CG",
    color: "bg-pink-100 text-pink-700",
  },
];

const ClientsPage = () => {
  const [clients, setClients] = useState(initialClients);
  const [search, setSearch] = useState("");

  const filteredClients = useMemo(() => {
    return clients.filter((client) =>
      client.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [clients, search]);

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this client?",
    );

    if (!confirmed) return;

    setClients((prev) => prev.filter((client) => client.id !== id));
  };

  return (
    <div className="space-y-6 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Clients Management</h1>
          <p className="text-sm text-neutral mt-1">
            Manage your client information and company logos.
          </p>
        </div>

        <Link
          to="/dashboard/clients/create"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:opacity-90 transition"
        >
          <Plus size={18} />
          Add Client
        </Link>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-neutral">Total Clients</p>

          <h2 className="text-3xl font-bold text-dark mt-2">
            {clients.length}
          </h2>

          <p className="text-xs text-neutral mt-1">Registered clients</p>
        </div>

        <div className="w-12 h-12 rounded-xl bg-near flex items-center justify-center">
          <Users size={24} className="text-secnear" />
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-dark">Client List</h2>
            <p className="text-sm text-neutral mt-1">
              {filteredClients.length} clients found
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
              placeholder="Search client..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-primary transition"
            />
          </div>
        </div>

        {filteredClients.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-16 h-16 rounded-xl bg-light border border-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                    {client.logo ? (
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className="w-full h-full object-contain p-2"
                      />
                    ) : (
                      <span
                        className={`w-full h-full flex items-center justify-center text-lg font-bold ${client.color}`}
                      >
                        {client.initials}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      to={`/dashboard/clients/edit/${client.id}`}
                      title="Edit Client"
                      className="p-2 text-neutral hover:text-primary hover:bg-near rounded-lg transition"
                    >
                      <Pencil size={17} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(client.id)}
                      title="Delete Client"
                      className="p-2 text-neutral hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="font-semibold text-dark text-base">
                    {client.name}
                  </h3>

                  <p className="text-sm text-neutral mt-2 min-h-10">
                    {client.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 mt-5 pt-4">
                  {client.website ? (
                    <a
                      href={client.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-secnear hover:text-primary transition break-all"
                    >
                      <Globe size={15} className="shrink-0" />
                      <span className="truncate">
                        {client.website.replace(/^https?:\/\//, "")}
                      </span>
                      <ExternalLink size={14} className="shrink-0" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm text-neutral">
                      <Globe size={15} />
                      No website provided
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-100 rounded-xl py-16 px-5 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-near rounded-full flex items-center justify-center">
              {search ? (
                <Search size={25} className="text-secnear" />
              ) : (
                <ImageIcon size={25} className="text-secnear" />
              )}
            </div>

            <h3 className="text-lg font-semibold text-dark mt-4">
              {search ? "No Clients Found" : "No Clients Yet"}
            </h3>

            <p className="text-sm text-neutral mt-2 max-w-sm">
              {search
                ? "Try searching with another client name."
                : "Start adding your clients to display their information here."}
            </p>

            {!search && (
              <Link
                to="/dashboard/clients/create"
                className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 bg-primary text-white rounded-lg hover:opacity-90 transition"
              >
                <Plus size={17} />
                Add First Client
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientsPage;
