import {
  ArrowUpRight,
  ArrowRight,
  FileText,
  Users,
  BriefcaseBusiness,
  MessageSquareQuote,
  Clock3,
  Plus,
  Pencil,
  ImagePlus,
  CalendarDays,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const quickAccess = [
  {
    title: "Articles",
    description: "Manage website articles and publications.",
    icon: FileText,
    path: "/dashboard/articles",
    accent: "bg-orange-100 text-primary",
  },
  {
    title: "Clients",
    description: "Manage client logos and information.",
    icon: Users,
    path: "/dashboard/clients",
    accent: "bg-lime-100 text-secnear",
  },
  {
    title: "Services & Products",
    description: "Manage services and their products.",
    icon: BriefcaseBusiness,
    path: "/dashboard/services",
    accent: "bg-orange-100 text-primary",
  },
  {
    title: "Testimonials",
    description: "Manage client reviews and feedback.",
    icon: MessageSquareQuote,
    path: "/dashboard/testimonials",
    accent: "bg-lime-100 text-secnear",
  },
];

const recentActivities = [
  {
    title: "Article updated",
    description: "Company Profile 2026",
    time: "10 minutes ago",
    icon: Pencil,
    color: "bg-orange-100 text-primary",
  },
  {
    title: "New client added",
    description: "PT Maju Bersama",
    time: "1 hour ago",
    icon: Users,
    color: "bg-lime-100 text-secnear",
  },
  {
    title: "New service created",
    description: "Environmental Consulting",
    time: "3 hours ago",
    icon: Plus,
    color: "bg-orange-100 text-primary",
  },
  {
    title: "Testimonial updated",
    description: "Review from Budi Santoso",
    time: "Yesterday",
    icon: MessageSquareQuote,
    color: "bg-lime-100 text-secnear",
  },
];

const recentContent = [
  {
    title: "Company Profile 2026",
    category: "Article",
    updatedAt: "Today, 09:30",
    icon: FileText,
    color: "bg-orange-100 text-primary",
    path: "/dashboard/articles",
  },
  {
    title: "PT Maju Bersama",
    category: "Client",
    updatedAt: "Today, 08:45",
    icon: Users,
    color: "bg-lime-100 text-secnear",
    path: "/dashboard/clients",
  },
  {
    title: "Environmental Consulting",
    category: "Service",
    updatedAt: "Yesterday, 15:20",
    icon: BriefcaseBusiness,
    color: "bg-orange-100 text-primary",
    path: "/dashboard/services",
  },
  {
    title: "Budi Santoso",
    category: "Testimonial",
    updatedAt: "Yesterday, 13:10",
    icon: MessageSquareQuote,
    color: "bg-lime-100 text-secnear",
    path: "/dashboard/testimonials",
  },
];

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 11) return "Good Morning";
  if (hour < 15) return "Good Afternoon";
  if (hour < 18) return "Good Evening";
  return "Good Night";
};

const formattedDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

const DashboardPage = () => {
  const adminName = "(Admin Name)";

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden bg-dark p-6 text-light sm:p-8">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 h-40 w-40 rounded-full bg-secondary/15 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/80">
              <CalendarDays size={14} />
              {formattedDate}
            </div>

            <h1 className="text-2xl font-semibold sm:text-3xl">
              {getGreeting()}, {adminName}!
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Welcome back to your workspace. Manage your website content and
              keep everything up to date.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-secondary">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            Content Management
          </div>
        </div>
      </section>

      <section className=" px-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-dark sm:text-xl">
              Quick Access
            </h2>
            <p className="mt-1 text-sm text-neutral">
              Quickly access your content management modules.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickAccess.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group rounded-xl border border-dark/5 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className={`rounded-xl p-3 ${item.accent}`}>
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-neutral transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>

                <h3 className="mt-5 font-semibold text-dark">{item.title}</h3>

                <p className="mt-1 min-h-10 text-sm leading-relaxed text-neutral">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                  Manage content
                  <ArrowRight size={15} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2 px-5 py-5">
        <div className="rounded-xl border border-dark/5 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-dark">Recent Activities</h2>
              <p className="mt-1 text-sm text-neutral">
                Latest actions in your dashboard.
              </p>
            </div>

            <Clock3 size={20} className="text-neutral" />
          </div>

          <div className="space-y-5">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div key={index} className="flex items-start gap-3">
                  <div
                    className={`shrink-0 rounded-lg p-2.5 ${activity.color}`}
                  >
                    <Icon size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-dark">
                      {activity.title}
                    </h3>
                    <p className="mt-0.5 truncate text-sm text-neutral">
                      {activity.description}
                    </p>
                  </div>

                  <span className="shrink-0 text-right text-xs text-neutral">
                    {activity.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-dark/5 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-dark">Recent Content</h2>
              <p className="mt-1 text-sm text-neutral">
                Recently added or updated content.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {recentContent.map((content) => {
              const Icon = content.icon;

              return (
                <Link
                  key={content.title}
                  to={content.path}
                  className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition hover:border-dark/5 hover:bg-light"
                >
                  <div className={`shrink-0 rounded-lg p-2.5 ${content.color}`}>
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium text-dark">
                      {content.title}
                    </h3>
                    <p className="mt-1 text-xs text-neutral">
                      {content.category} · {content.updatedAt}
                    </p>
                  </div>

                  <ChevronRight
                    size={18}
                    className="shrink-0 text-neutral transition group-hover:translate-x-1 group-hover:text-primary"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
