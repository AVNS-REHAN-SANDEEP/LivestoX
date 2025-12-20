"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Target, Users, Award, Heart, TrendingUp } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar isLoggedIn={false} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About National Livestock Health Management System
              </h1>
              <p className="text-xl text-blue-100">
                Empowering farmers with technology-driven livestock health management for a healthier, more productive future.
              </p>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">What is NLHMS?</h2>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  The National Livestock Health Management System (NLHMS) is a comprehensive digital platform designed to revolutionize livestock health monitoring and management across India.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  By leveraging RFID technology, AI-powered health analytics, and real-time data tracking, we enable farmers to make informed decisions about their livestock's health and well-being.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our system connects farmers, veterinarians, and government officials in a unified ecosystem, ensuring rapid response to health issues and preventing disease outbreaks.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Card className="border-l-4 border-l-blue-600">
                  <CardContent className="p-6">
                    <Users className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">50,000+</h3>
                    <p className="text-gray-600">Farmers Registered</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-green-600">
                  <CardContent className="p-6">
                    <Heart className="h-12 w-12 text-green-600 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">2.5M+</h3>
                    <p className="text-gray-600">Animals Monitored</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-purple-600">
                  <CardContent className="p-6">
                    <Shield className="h-12 w-12 text-purple-600 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">95%</h3>
                    <p className="text-gray-600">Disease Prevention Rate</p>
                  </CardContent>
                </Card>
                <Card className="border-l-4 border-l-orange-600">
                  <CardContent className="p-6">
                    <TrendingUp className="h-12 w-12 text-orange-600 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">30%</h3>
                    <p className="text-gray-600">Productivity Increase</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-t-4 border-t-blue-600">
                <CardContent className="p-8">
                  <Target className="h-12 w-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation</h3>
                  <p className="text-gray-700">
                    We continuously innovate to bring cutting-edge technology to rural farming communities, making advanced livestock management accessible to all.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-green-600">
                <CardContent className="p-8">
                  <Users className="h-12 w-12 text-green-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Farmer-First Approach</h3>
                  <p className="text-gray-700">
                    Every feature is designed with farmers in mind, ensuring ease of use, practical benefits, and real-world impact on their livelihoods.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-t-4 border-t-purple-600">
                <CardContent className="p-8">
                  <Shield className="h-12 w-12 text-purple-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Animal Welfare</h3>
                  <p className="text-gray-700">
                    We prioritize the health and well-being of livestock, ensuring early detection of diseases and timely veterinary intervention.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Powered by Advanced Technology</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 bg-white rounded-lg border-2 border-blue-100 hover:border-blue-300 transition-colors">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">RFID Tracking</h3>
                <p className="text-sm text-gray-600">
                  Unique identification for every animal with instant health record access
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg border-2 border-green-100 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">AI Health Analytics</h3>
                <p className="text-sm text-gray-600">
                  Predictive algorithms to detect early warning signs of diseases
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg border-2 border-purple-100 hover:border-purple-300 transition-colors">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Vet Assistance</h3>
                <p className="text-sm text-gray-600">
                  24/7 AI-powered veterinary consultation and guidance
                </p>
              </div>

              <div className="p-6 bg-white rounded-lg border-2 border-orange-100 hover:border-orange-300 transition-colors">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Real-time Monitoring</h3>
                <p className="text-sm text-gray-600">
                  Continuous health tracking with instant alerts and notifications
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Government Initiative Section */}
        <section className="py-16 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <Award className="h-16 w-16 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">A Government of India Initiative</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
              NLHMS is proudly developed and maintained by the Ministry of Fisheries, Animal Husbandry & Dairying, Government of India, as part of our commitment to modernizing agriculture and improving farmer welfare across the nation.
            </p>
            <div className="flex justify-center gap-8 flex-wrap">
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">28</p>
                <p className="text-sm text-gray-600">States Covered</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">600+</p>
                <p className="text-sm text-gray-600">Districts</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-600">5,000+</p>
                <p className="text-sm text-gray-600">Veterinarians</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}