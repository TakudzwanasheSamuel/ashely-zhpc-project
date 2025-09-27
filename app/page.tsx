import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src="/images/zchpc-logo.png" alt="ZCHPC Logo" className="h-12 w-auto" />
              <div>
                <h1 className="text-xl font-bold text-blue-600">ZCHPC</h1>
                <p className="text-xs text-gray-600">Self Service Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-4 py-2 border border-blue-600 text-blue-600 rounded hover:bg-blue-50"
              >
                Sign In
              </Link>
              <Link href="/auth/register" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-4 inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
            Accelerating Innovation through Supercomputing
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Complete Cloud & Hosting
            <span className="text-blue-600 block">Self-Service Platform</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Create virtual machines, register domains, manage hosting, and scale your infrastructure with our powerful
            self-service platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services/register" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Start Free Trial →
            </Link>
            <Link
              href="/services/register"
              className="px-8 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600">Everything you need to power your digital presence</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Virtual Machines */}
            <div className="bg-white p-6 rounded-lg shadow-lg border">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Virtual Machines</h3>
              <p className="text-gray-600 mb-4">Deploy and manage scalable VMs with full root access</p>
              <p className="text-lg font-bold text-blue-600">From $5/month</p>
            </div>

            {/* Domain Registration */}
            <div className="bg-white p-6 rounded-lg shadow-lg border">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Domain Registration</h3>
              <p className="text-gray-600 mb-4">Register and manage domains with competitive pricing</p>
              <p className="text-lg font-bold text-green-600">From $12/year</p>
            </div>

            {/* Cloud Hosting */}
            <div className="bg-white p-6 rounded-lg shadow-lg border">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="h-6 w-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Cloud Hosting</h3>
              <p className="text-gray-600 mb-4">High-performance cloud hosting with 99.9% uptime</p>
              <p className="text-lg font-bold text-purple-600">From $15/month</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/images/zchpc-logo.png" alt="ZCHPC Logo" className="h-8 w-auto brightness-0 invert" />
                <span className="text-lg font-bold">ZCHPC</span>
              </div>
              <p className="text-gray-400 mb-2">Zimbabwe Center For High Performance Computing</p>
              <p className="text-gray-400 text-sm">Accelerating Innovation through Supercomputing</p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/services/register" className="hover:text-white">
                    Virtual Machines
                  </Link>
                </li>
                <li>
                  <Link href="/services/register" className="hover:text-white">
                    Domain Registration
                  </Link>
                </li>
                <li>
                  <Link href="/services/register" className="hover:text-white">
                    Cloud Hosting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/support/faq" className="hover:text-white">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/support/contact" className="hover:text-white">
                    24/7 Support
                  </Link>
                </li>
                <li>
                  <Link href="/support/guides" className="hover:text-white">
                    Setup Guides
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/about" className="hover:text-white">
                    About ZCHPC
                  </Link>
                </li>
                <li>
                  <Link href="/mission" className="hover:text-white">
                    Our Mission
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="hover:text-white">
                    Partnerships
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Zimbabwe Center For High Performance Computing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
