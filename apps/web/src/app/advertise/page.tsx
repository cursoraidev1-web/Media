import { Container } from '@/components/layout/Container';
import { Card } from '@repo/ui';

export default function AdvertisePage() {
  return (
    <div className="bg-gray-50 py-12">
      <Container>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">Advertise With Us</h1>

          <Card className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Reach Millions of Readers</h2>
            <p className="text-gray-600 mb-6">
              Nigerian News Platform reaches millions of engaged readers across Nigeria and beyond.
              Partner with us to amplify your brand's message to our diverse and loyal audience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">5M+</div>
                <div className="text-gray-600">Monthly Visitors</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">20M+</div>
                <div className="text-gray-600">Page Views</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">70%</div>
                <div className="text-gray-600">Mobile Users</div>
              </div>
            </div>
          </Card>

          <Card className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Advertising Options</h2>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-2">Banner Ads</h3>
                <p className="text-gray-600">
                  Premium banner placements on homepage and article pages
                </p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-2">Sponsored Content</h3>
                <p className="text-gray-600">
                  Native advertising integrated seamlessly with our editorial content
                </p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold mb-2">Newsletter Sponsorship</h3>
                <p className="text-gray-600">
                  Reach subscribers directly through our email newsletters
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Custom Campaigns</h3>
                <p className="text-gray-600">
                  Tailored advertising solutions to meet your specific needs
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-2xl font-semibold mb-4">Get In Touch</h2>
            <p className="text-gray-600 mb-4">
              Contact our advertising team to discuss how we can help you reach your marketing
              goals.
            </p>
            <div className="space-y-2">
              <p>
                <strong>Email:</strong> advertise@nigeriannews.com
              </p>
              <p>
                <strong>Phone:</strong> +234 XXX XXXX XXX
              </p>
            </div>
          </Card>
        </div>
      </Container>
    </div>
  );
}
