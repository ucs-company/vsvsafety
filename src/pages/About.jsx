import { company } from '../data/company';
import Card from '../components/common/Card';

export default function About() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-safety-blue to-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-blue-100 text-lg max-w-3xl">
            {company.intro}
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-safety-dark mb-4">Our Vision</h2>
              <p className="text-safety-gray leading-relaxed">{company.vision}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-safety-dark mb-4">Our Mission</h2>
              <p className="text-safety-gray leading-relaxed">{company.mission}</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-safety-dark text-center mb-8">Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {company.coreValues.map((v) => (
              <Card key={v.title} title={v.title} desc={v.text} className="text-center border-t-4 border-safety-orange" />
            ))}
          </div>

          <div className="bg-safety-gray-light rounded-lg p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              </span>
              <span className="font-semibold text-safety-dark">{company.certification}</span>
            </div>
            <div className="flex items-center gap-2 text-sm bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-medium">
              <span className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-[8px]">IN</span>
              Proudly Made in India
            </div>
          </div>

          <div className="mt-8 bg-safety-blue text-white rounded-lg p-6 text-center">
            <p className="text-lg font-semibold">{company.dealerNetwork}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
