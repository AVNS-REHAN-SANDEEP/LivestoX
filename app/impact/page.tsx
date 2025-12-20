"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Heart, Shield, Award, MapPin, Calendar, CheckCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function ImpactPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar isLoggedIn={false} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-700 to-purple-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl">
              <TrendingUp className="h-16 w-16 mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Our Impact Across India
              </h1>
              <p className="text-xl text-purple-100">
                Transforming livestock health management and improving the lives of millions of farmers nationwide.
              </p>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Impact by Numbers</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-4xl font-bold text-blue-600 mb-2">2.8M+</h3>
                  <p className="text-gray-700 font-semibold">Animals Registered</p>
                  <p className="text-sm text-gray-500 mt-2">Across all states</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-4xl font-bold text-green-600 mb-2">95%</h3>
                  <p className="text-gray-700 font-semibold">Disease Prevention</p>
                  <p className="text-sm text-gray-500 mt-2">Early detection success</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-4xl font-bold text-purple-600 mb-2">65,000+</h3>
                  <p className="text-gray-700 font-semibold">Farmers Empowered</p>
                  <p className="text-sm text-gray-500 mt-2">Active users daily</p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-4xl font-bold text-orange-600 mb-2">35%</h3>
                  <p className="text-gray-700 font-semibold">Productivity Boost</p>
                  <p className="text-sm text-gray-500 mt-2">Average increase</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Real Success Stories */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Real Farmer Success Stories</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-t-4 border-t-blue-600">
                <CardContent className="p-6">
                  <Award className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ramesh Kumar</h3>
                  <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Guntur, Andhra Pradesh
                  </p>
                  <p className="text-gray-700 mb-4">
                    "NLHMS saved 15 of my cattle from a potential Foot & Mouth Disease outbreak. The early alert system detected symptoms before they became critical."
                  </p>
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-blue-900 font-semibold">Impact: ₹4.5 Lakhs saved</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-green-600">
                <CardContent className="p-6">
                  <Award className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Lakshmi Devi</h3>
                  <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Visakhapatnam, Andhra Pradesh
                  </p>
                  <p className="text-gray-700 mb-4">
                    "The AI vet assistant helped me diagnose mastitis in my buffalo immediately. Quick treatment prevented it from spreading to my entire herd."
                  </p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-green-900 font-semibold">Impact: 20 animals protected</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-purple-600">
                <CardContent className="p-6">
                  <Award className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Krishna Reddy</h3>
                  <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Chittoor, Andhra Pradesh
                  </p>
                  <p className="text-gray-700 mb-4">
                    "Digital health records helped me track vaccination schedules perfectly. My milk production increased by 40% in just 6 months!"
                  </p>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <p className="text-purple-900 font-semibold">Impact: 40% productivity boost</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* State-wise Impact */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">State-wise Coverage</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { state: "Andhra Pradesh", farmers: "12,500", animals: "485,000", districts: 13 },
                { state: "Telangana", farmers: "9,800", animals: "352,000", districts: 10 },
                { state: "Karnataka", farmers: "11,200", animals: "420,000", districts: 12 },
                { state: "Tamil Nadu", farmers: "10,500", animals: "398,000", districts: 11 },
                { state: "Maharashtra", farmers: "8,900", animals: "310,000", districts: 9 },
                { state: "Gujarat", farmers: "7,600", animals: "285,000", districts: 8 },
              ].map((state) => (
                <Card key={state.state} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{state.state}</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Farmers</span>
                        <span className="font-semibold text-blue-600">{state.farmers}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Animals</span>
                        <span className="font-semibold text-green-600">{state.animals}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Districts</span>
                        <span className="font-semibold text-purple-600">{state.districts}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Monthly Impact Timeline */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Recent Achievements (2024)</h2>
            <div className="space-y-6 max-w-3xl mx-auto">
              <Card className="border-l-4 border-l-blue-600">
                <CardContent className="p-6 flex items-start gap-4">
                  <Calendar className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">December 2024</p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Successfully prevented major FMD outbreak in 3 districts
                    </h3>
                    <p className="text-gray-700">
                      Early detection system identified potential outbreak patterns, enabling rapid vaccination drives that protected over 50,000 animals.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600">
                <CardContent className="p-6 flex items-start gap-4">
                  <Calendar className="h-8 w-8 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">November 2024</p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Reached 2.5 million animals registered milestone
                    </h3>
                    <p className="text-gray-700">
                      Crossing this major milestone makes NLHMS the largest livestock health database in India, empowering data-driven policy decisions.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-600">
                <CardContent className="p-6 flex items-start gap-4">
                  <Calendar className="h-8 w-8 text-purple-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">October 2024</p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Launched AI Vet Assistant in 4 regional languages
                    </h3>
                    <p className="text-gray-700">
                      Now available in Hindi, Telugu, Tamil, and English, making expert veterinary guidance accessible to farmers across linguistic barriers.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6 flex items-start gap-4">
                  <Calendar className="h-8 w-8 text-orange-600 flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500 mb-1">September 2024</p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      95% accuracy achieved in disease prediction models
                    </h3>
                    <p className="text-gray-700">
                      Our AI models now predict disease outbreaks with 95% accuracy, giving farmers and veterinarians crucial lead time for prevention.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Impact Categories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Areas of Impact</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                    Economic Impact
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>₹1,250 Crores saved through disease prevention</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>35% average increase in milk production</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Reduced veterinary costs by 40% per farmer</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span>Enhanced market value through health certification</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <CheckCircle className="h-8 w-8 text-blue-600" />
                    Social Impact
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Empowered 65,000+ farmers with digital tools</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Reduced farmer stress through early disease alerts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Connected farmers with 5,000+ veterinarians</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>Improved farmer-vet communication by 10x</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Be Part of This Impact</h2>
            <p className="text-xl text-purple-100 mb-8">
              Join thousands of farmers who are already transforming their livestock management practices.
            </p>
            <a href="/" className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
              Get Started Now
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}