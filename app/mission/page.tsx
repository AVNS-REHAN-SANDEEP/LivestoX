"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Lightbulb, Zap, Shield, Users, Heart, Globe } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function MissionPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar isLoggedIn={false} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl">
              <Target className="h-16 w-16 mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Our Mission & Vision
              </h1>
              <p className="text-xl text-green-100">
                Building a healthier future for livestock and empowering farmers through technology and innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="border-l-4 border-l-blue-600">
                <CardContent className="p-8">
                  <Target className="h-12 w-12 text-blue-600 mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    To revolutionize livestock health management in India by providing farmers with accessible, technology-driven tools that enable early disease detection, improve animal welfare, and increase agricultural productivity.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    We strive to bridge the gap between traditional farming practices and modern veterinary science, ensuring every farmer has the resources to maintain healthy livestock and sustainable livelihoods.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600">
                <CardContent className="p-8">
                  <Eye className="h-12 w-12 text-green-600 mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    To create a future where every livestock animal in India is monitored, protected, and cared for through a unified digital ecosystem that connects farmers, veterinarians, and government agencies.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    We envision a nation where disease outbreaks are prevented before they spread, where farmers have real-time access to expert veterinary guidance, and where data-driven decisions lead to healthier animals and prosperous farming communities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Strategic Goals */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Strategic Goals for 2025-2030</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-t-4 border-t-blue-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Shield className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Disease Prevention</h3>
                  <p className="text-gray-700 text-sm">
                    Reduce livestock disease outbreaks by 90% through early detection and rapid response mechanisms.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-green-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Users className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Farmer Empowerment</h3>
                  <p className="text-gray-700 text-sm">
                    Onboard 10 million farmers and provide them with digital tools and training for effective livestock management.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-purple-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Heart className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Animal Welfare</h3>
                  <p className="text-gray-700 text-sm">
                    Ensure 100% of registered animals receive timely vaccinations and regular health checkups.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-orange-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Zap className="h-10 w-10 text-orange-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Rapid Response</h3>
                  <p className="text-gray-700 text-sm">
                    Establish a 24-hour emergency response system for critical health situations across all districts.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-pink-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Globe className="h-10 w-10 text-pink-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">National Coverage</h3>
                  <p className="text-gray-700 text-sm">
                    Expand NLHMS to cover all 28 states and 8 union territories with localized language support.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-teal-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Lightbulb className="h-10 w-10 text-teal-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Innovation Hub</h3>
                  <p className="text-gray-700 text-sm">
                    Develop AI-powered predictive models for disease outbreaks and personalized treatment recommendations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Guiding Principles</h2>
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-xl">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Accessibility for All</h3>
                    <p className="text-gray-700">
                      We believe that every farmer, regardless of their location, education level, or economic status, deserves access to world-class livestock health management tools. Our platform is designed to be simple, intuitive, and available in multiple regional languages.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold text-xl">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Data Privacy & Security</h3>
                    <p className="text-gray-700">
                      Farmers' data and livestock health records are sacred. We implement bank-level encryption and strict privacy protocols to ensure all information remains confidential and secure, accessible only to authorized personnel.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-bold text-xl">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Scientific Integrity</h3>
                    <p className="text-gray-700">
                      All health recommendations, diagnostic tools, and treatment protocols are developed in collaboration with leading veterinary scientists and validated through rigorous field testing to ensure accuracy and effectiveness.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-600 font-bold text-xl">4</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Continuous Improvement</h3>
                    <p className="text-gray-700">
                      We actively listen to farmer feedback and continuously refine our platform based on real-world usage. Every update is designed to better serve the needs of our farming community and improve livestock health outcomes.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-pink-600 font-bold text-xl">5</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Collaborative Ecosystem</h3>
                    <p className="text-gray-700">
                      Success in livestock health requires teamwork. We foster collaboration between farmers, veterinarians, researchers, and policymakers to create a comprehensive support network that benefits all stakeholders.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Join Us in Building a Healthier Future</h2>
            <p className="text-xl text-blue-100 mb-8">
              Together, we can transform livestock health management and empower millions of farmers across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                Get Started Today
              </a>
              <a href="/help" className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
                Learn More
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}