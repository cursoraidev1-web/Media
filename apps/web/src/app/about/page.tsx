import { Container } from '@/components/layout/Container';

export default function AboutPage() {
  return (
    <div className="bg-gray-50 py-12">
      <Container>
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold mb-6">About Us</h1>
          
          <div className="prose prose-lg">
            <p className="mb-4">
              Welcome to Nigerian News Platform, your trusted source for accurate, timely, and
              comprehensive news coverage from Nigeria and around the world.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
            <p className="mb-4">
              We are committed to delivering high-quality journalism that informs, educates, and
              empowers our readers. Our team of experienced journalists works tirelessly to bring
              you the latest news in politics, business, sports, entertainment, and more.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Values</h2>
            <ul className="list-disc pl-6 mb-4">
              <li>Accuracy and fact-checking</li>
              <li>Independence and objectivity</li>
              <li>Transparency and accountability</li>
              <li>Ethical journalism practices</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
            <p className="mb-4">
              For news tips, feedback, or inquiries, please visit our{' '}
              <a href="/contact" className="text-blue-600 hover:underline">
                contact page
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
