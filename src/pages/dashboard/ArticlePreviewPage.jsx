import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Edit,
  Eye,
  FileText,
  Tag,
} from "lucide-react";

// Dummy data sementara
const dummyArticles = [
  {
    id: "1",
    title: "Pentingnya Pengelolaan Lingkungan bagi Perusahaan",
    slug: "pentingnya-pengelolaan-lingkungan",
    category: "Lingkungan",
    excerpt:
      "Pengelolaan lingkungan menjadi salah satu aspek penting bagi perusahaan dalam menjalankan kegiatan operasional secara bertanggung jawab.",
    content: `
      <h2>Mengapa Pengelolaan Lingkungan Penting?</h2>
      <p>
        Pengelolaan lingkungan merupakan bagian penting dari tanggung jawab
        perusahaan terhadap lingkungan dan masyarakat sekitar.
      </p>
      <p>
        Setiap perusahaan perlu memperhatikan dampak kegiatan operasional
        terhadap lingkungan agar dapat menjalankan bisnis secara berkelanjutan.
      </p>
      <h2>Hal yang Perlu Diperhatikan</h2>
      <ul>
        <li>Pengelolaan limbah perusahaan.</li>
        <li>Pengendalian pencemaran lingkungan.</li>
        <li>Pemenuhan peraturan dan perizinan lingkungan.</li>
      </ul>
      <blockquote>
        Keberlanjutan lingkungan merupakan tanggung jawab bersama,
        termasuk dunia industri.
      </blockquote>
      <p>
        Dengan pengelolaan yang tepat, perusahaan dapat meminimalkan
        dampak negatif terhadap lingkungan.
      </p>
    `,
    thumbnail:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    status: "Published",
    createdAt: "12 November 2026",
    updatedAt: "20 November 2026",
  },
  {
    id: "2",
    title: "Mengenal Perizinan Lingkungan untuk Kegiatan Usaha",
    slug: "mengenal-perizinan-lingkungan",
    category: "Perizinan",
    excerpt:
      "Memahami jenis perizinan lingkungan yang perlu dipenuhi oleh pelaku usaha.",
    content: `
      <h2>Memahami Perizinan Lingkungan</h2>
      <p>
        Perizinan lingkungan merupakan bagian dari pemenuhan kewajiban
        perusahaan dalam menjalankan kegiatan usahanya.
      </p>
      <p>
        Pemenuhan dokumen lingkungan perlu disesuaikan dengan jenis
        dan skala kegiatan usaha.
      </p>
    `,
    thumbnail:
      "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=1200",
    status: "Draft",
    createdAt: "18 November 2026",
    updatedAt: "22 November 2026",
  },
];

const ArticlePreviewPage = () => {
  const { id } = useParams();

  const article = dummyArticles.find((item) => item.id === id);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <FileText size={48} className="text-neutral mb-4" />

        <h2 className="text-xl font-semibold text-dark">Article Not Found</h2>

        <p className="text-neutral mt-2">
          The article you're looking for does not exist.
        </p>

        <Link
          to="/dashboard/articles"
          className="mt-5 px-5 py-2.5 bg-primary text-white rounded-lg"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            to="/dashboard/articles"
            className="inline-flex items-center gap-2 text-sm text-neutral hover:text-primary transition"
          >
            <ArrowLeft size={16} />
            Back to Articles
          </Link>

          <h1 className="text-2xl font-bold text-dark mt-3">Article Preview</h1>

          <p className="text-sm text-neutral mt-1">
            Preview your article before publishing.
          </p>
        </div>

        <Link
          to={`/dashboard/articles/edit/${article.id}`}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg hover:opacity-90 transition"
        >
          <Edit size={17} />
          Edit Article
        </Link>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-5">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              article.status === "Published"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {article.status}
          </span>

          <span className="flex items-center gap-1.5 text-sm text-neutral">
            <Tag size={15} />
            {article.category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-neutral mb-1">Created At</p>
            <p className="flex items-center gap-2 text-sm font-medium text-dark">
              <CalendarDays size={16} />
              {article.createdAt}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral mb-1">Last Updated</p>
            <p className="flex items-center gap-2 text-sm font-medium text-dark">
              <Clock3 size={16} />
              {article.updatedAt}
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-5 pt-4">
          <p className="text-xs text-neutral mb-1">Article Slug</p>
          <p className="text-sm text-dark break-all">/{article.slug}</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
          <img
            src={article.thumbnail}
            alt={article.title}
            className="w-full h-56 sm:h-80 object-cover rounded-xl"
          />

          <div className="mt-8">
            <div className="flex items-center gap-2 text-sm text-primary font-medium">
              <Tag size={15} />
              {article.category}
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-dark leading-tight mt-4">
              {article.title}
            </h2>

            <p className="text-neutral leading-relaxed mt-4 text-base sm:text-lg">
              {article.excerpt}
            </p>
          </div>

          <article
            className="article-content mt-10"
            dangerouslySetInnerHTML={{
              __html: article.content,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ArticlePreviewPage;
