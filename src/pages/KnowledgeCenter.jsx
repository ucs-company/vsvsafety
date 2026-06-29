export default function KnowledgeCenter() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-safety-blue to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Knowledge Center</h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            Insights, guides, and resources on industrial safety
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-safety-dark mb-6">Coming Soon</h2>
          <p className="text-safety-gray leading-relaxed max-w-2xl mx-auto">
            We are building a comprehensive knowledge base covering safety standards,
            product selection guides, regulatory compliance information, and best practices
            for workplace safety across various industries. Stay tuned for expert articles,
            case studies, and downloadable resources to help you create a safer work environment.
          </p>
        </div>
      </section>
    </div>
  );
}
