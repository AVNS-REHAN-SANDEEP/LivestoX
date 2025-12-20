"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  HelpCircle, 
  BookOpen, 
  Phone, 
  Mail, 
  MessageCircle, 
  FileText, 
  Video, 
  Download,
  CheckCircle,
  AlertCircle,
  Shield,
  Users
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function HelpPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar isLoggedIn={false} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-700 to-orange-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="max-w-3xl">
              <HelpCircle className="h-16 w-16 mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Help & Guidelines
              </h1>
              <p className="text-xl text-orange-100">
                Everything you need to know about using NLHMS effectively.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Help Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Quick Help</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">24/7 Helpline</h3>
                  <p className="text-2xl font-bold text-blue-600 mb-2">1800-XXX-XXXX</p>
                  <p className="text-sm text-gray-600">Toll-free support</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Mail className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Email Support</h3>
                  <p className="text-sm text-green-600 mb-2 break-all">support@nlhms.gov.in</p>
                  <p className="text-sm text-gray-600">Response in 24 hours</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Live Chat</h3>
                  <p className="text-sm text-purple-600 mb-2">Available 9 AM - 6 PM</p>
                  <p className="text-sm text-gray-600">Instant assistance</p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Video className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Video Tutorials</h3>
                  <p className="text-sm text-orange-600 mb-2">50+ how-to videos</p>
                  <p className="text-sm text-gray-600">Step-by-step guides</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Getting Started Guide */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Getting Started Guide</h2>
            <div className="space-y-6 max-w-4xl mx-auto">
              <Card className="border-l-4 border-l-blue-600">
                <CardContent className="p-6 flex gap-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold text-xl">1</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Register Your Account</h3>
                    <p className="text-gray-700 mb-3">
                      Click on "Get Started" and fill in your basic details including mobile number, village, and district. You'll receive an OTP for verification.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Valid mobile number required</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Keep Aadhaar card handy for verification</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Registration is completely free</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-green-600">
                <CardContent className="p-6 flex gap-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 font-bold text-xl">2</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Register Your Animals</h3>
                    <p className="text-gray-700 mb-3">
                      Add each animal to the system by providing basic details and uploading a photo. RFID tags will be provided by your local veterinary office.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Animal type, breed, age, and gender</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Clear photo from the side</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>RFID tag will be attached by vet</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-600">
                <CardContent className="p-6 flex gap-6">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-purple-600 font-bold text-xl">3</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Scan RFID During Checkups</h3>
                    <p className="text-gray-700 mb-3">
                      Use your smartphone to scan the RFID tag whenever you notice any health concerns. The system will instantly show health records and provide recommendations.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Works with any NFC-enabled smartphone</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Instant access to full health history</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>AI-powered health insights</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-orange-600">
                <CardContent className="p-6 flex gap-6">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-600 font-bold text-xl">4</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Get Alerts & Updates</h3>
                    <p className="text-gray-700 mb-3">
                      Receive SMS and app notifications for vaccination reminders, health alerts, and disease outbreak warnings in your area.
                    </p>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Vaccination schedule reminders</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Early disease outbreak warnings</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>Government scheme notifications</span>
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Is NLHMS free to use?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Yes, NLHMS is completely free for all farmers. It's a government initiative to support livestock health management.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Do I need a smartphone?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    While a smartphone makes it easier, you can also access NLHMS through your local veterinary office or any computer with internet.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    How do I get RFID tags?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Visit your nearest government veterinary hospital or call our helpline. RFID tags are provided free of charge and will be attached by a trained veterinarian.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Is my data secure?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Absolutely. We use bank-level encryption and your data is stored securely on government servers. Only you and authorized veterinarians can access your animal records.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    What if I don't speak English?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    NLHMS is available in Hindi, Telugu, Tamil, and English. You can switch languages anytime from the settings menu.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2 flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Can I use this offline?
                  </h3>
                  <p className="text-gray-700 text-sm">
                    Basic features work offline, but you'll need internet to sync data, get AI recommendations, and receive alerts. Data syncs automatically when you're back online.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Downloadable Resources */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Downloadable Resources</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <FileText className="h-12 w-12 text-blue-600 mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">User Manual</h3>
                  <p className="text-sm text-gray-600 mb-4">Complete guide to using NLHMS (PDF, 5 MB)</p>
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <BookOpen className="h-12 w-12 text-green-600 mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Quick Reference</h3>
                  <p className="text-sm text-gray-600 mb-4">One-page cheat sheet (PDF, 500 KB)</p>
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Video className="h-12 w-12 text-purple-600 mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">Tutorial Videos</h3>
                  <p className="text-sm text-gray-600 mb-4">50+ step-by-step video guides</p>
                  <Button className="w-full" variant="outline">
                    <Video className="h-4 w-4 mr-2" />
                    Watch Videos
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Still Need Help?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Our support team is here to assist you 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Phone className="h-5 w-5 mr-2" />
                Call 1800-XXX-XXXX
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <MessageCircle className="h-5 w-5 mr-2" />
                Start Live Chat
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}