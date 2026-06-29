import { company } from '../../data/company';
import Button from '../common/Button';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-safety-blue to-blue-900 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-block bg-safety-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
            {company.tagline}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            {company.name}
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
            {company.intro}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button to="/contact" variant="outline" className="border-white text-white hover:bg-white hover:text-safety-blue">
              Contact Us
            </Button>
            <Button to="/products" variant="primary">
              Explore Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
