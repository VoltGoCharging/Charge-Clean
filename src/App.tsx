import React, { useState } from 'react';
import { 
  Zap, 
  Shield, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle, 
  Star,
  Sparkles,
  Calendar,
  DollarSign
} from 'lucide-react';

function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  // Stripe Buy Button Component
  const StripeBuyButton = () => {
    React.useEffect(() => {
      const script = document.createElement('script');
      script.src = 'https://js.stripe.com/v3/buy-button.js';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }, []);

    return (
      <div className="flex justify-center">
        <stripe-buy-button
          buy-button-id="buy_btn_1RpevbR7XwgycaedihQaQdXr"
          publishable-key="pk_live_51RpdUzR7XwgycaedVRQx4jDMmgEqH82HSmLONQZNkH3noZQySbNKTnKmHpVPCFzFUBOYzBac9WEvHg8iYD6if2kx00gv9Z1R8k"
        />
      </div>
    );
  };

  const PrivacyModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Privacy Policy</h2>
          <button 
            onClick={() => setShowPrivacy(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        <div className="prose max-w-none">
          <p><strong>Effective Date:</strong> July 27, 2025</p>
          <p><strong>Business Name:</strong> VoltGo Mobile Charging LLC</p>
          <p><strong>Service Name:</strong> VoltGo ChargeClean</p>
          <p><strong>Contact:</strong> info@voltgocharging.com | 619-791-3864</p>

          <h3>1. Information We Collect</h3>
          <p>We collect personal information (name, email, phone, address), payment data via Stripe, charger location data, and website usage information.</p>

          <h3>2. How We Use Your Information</h3>
          <p>We use your data to process subscriptions, schedule cleanings, communicate with you, improve our service, and comply with laws.</p>

          <h3>3. Sharing Your Information</h3>
          <p>We do not sell or rent your data. We only share with trusted partners (Stripe, employees/contractors) or when required by law.</p>

          <h3>4. Data Security</h3>
          <p>Your data is protected with standard security protocols. However, no online system is 100% secure.</p>

          <h3>5. Your Rights</h3>
          <p>You may request, correct, or delete your data anytime by contacting us.</p>

          <h3>6. Cookies and Tracking</h3>
          <p>We may use basic cookies or analytics tools. You can disable cookies in your browser.</p>

          <h3>7. Third-Party Links</h3>
          <p>We are not responsible for the privacy practices of other sites linked from ours.</p>

          <h3>8. Changes to This Policy</h3>
          <p>We may update this policy anytime. Updates will be posted here.</p>

          <h3>9. Contact Us</h3>
          <p>Email: info@voltgocharging.com<br/>Phone: 619-791-3864</p>
        </div>
      </div>
    </div>
  );

  const TermsModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Terms of Service</h2>
          <button 
            onClick={() => setShowTerms(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>
        <div className="prose max-w-none">
          <p><strong>Effective Date:</strong> July 27, 2025</p>
          <p><strong>Business Name:</strong> VoltGo Mobile Charging LLC</p>
          <p><strong>Service Name:</strong> VoltGo ChargeClean</p>
          <p><strong>Contact:</strong> info@voltgocharging.com | 619-791-3864</p>

          <h3>1. Service Overview</h3>
          <p>VoltGo ChargeClean is a subscription-based EV charger cleaning service. Each subscriber site receives one on-site professional cleaning per week, totaling four cleanings per month. Service includes surface wipe-down, stain and debris removal, and visible grime cleaning on chargers and immediate surrounding areas.</p>

          <h3>2. Billing and Payments</h3>
          <ul>
            <li>Subscriptions are billed at $299/month per site, plus applicable taxes.</li>
            <li>Payments are automatically charged monthly on the subscription start date.</li>
            <li>Stripe is used as the secure payment processor.</li>
            <li>All sales are final and non-refundable once a billing cycle begins.</li>
            <li>Customers must maintain valid payment details for uninterrupted service.</li>
          </ul>

          <h3>3. Free Trial</h3>
          <p>If a free trial is offered, it is limited to the number of days shown at signup. If no cancellation is made before the end of the trial, the subscription will automatically convert to a paid plan.</p>

          <h3>4. Cancellation Policy</h3>
          <ul>
            <li>You may cancel your subscription at any time before the next billing cycle to avoid being charged.</li>
            <li>Cancellations take effect at the end of the current billing period.</li>
            <li>No partial refunds are issued for unused days within a billing cycle.</li>
          </ul>

          <h3>5. Rescheduling or Missed Visits</h3>
          <ul>
            <li>If a cleaning cannot be completed due to site inaccessibility, construction, or other on-site conditions, we will attempt to reschedule once.</li>
            <li>If rescheduling is not possible within the same week, that week's cleaning may be forfeited.</li>
            <li>Customers must notify VoltGo at least 24 hours in advance to reschedule a cleaning.</li>
          </ul>

          <h3>6. Scope of Work</h3>
          <ul>
            <li>Service is limited to exterior surface cleaning only.</li>
            <li>We do not perform technical maintenance, repairs, software support, or electrical inspections.</li>
            <li>Additional detailing or emergency cleanings may be available at extra cost by request.</li>
          </ul>

          <h3>7. Limitation of Liability</h3>
          <p>VoltGo ChargeClean is not liable for any:</p>
          <ul>
            <li>Pre-existing damage to chargers or surrounding property</li>
            <li>Loss of revenue due to charger downtime</li>
            <li>Electrical or mechanical malfunctions</li>
          </ul>
          <p>Customers agree to hold VoltGo Mobile Charging LLC harmless against any claims resulting from the use of this service.</p>

          <h3>8. Service Area</h3>
          <p>Currently available only in select areas within San Diego County. If a customer location falls outside the active service zone, VoltGo may cancel or deny service with a full refund.</p>

          <h3>9. Changes to Service or Terms</h3>
          <ul>
            <li>VoltGo reserves the right to modify pricing with 30 days' notice.</li>
            <li>VoltGo may update these terms at any time.</li>
            <li>VoltGo may cancel or suspend service to any customer for abuse, nonpayment, or violations of these terms.</li>
          </ul>

          <h3>10. Contact</h3>
          <p>For questions, cancellations, or support:</p>
          <p>📧 info@voltgocharging.com<br/>📞 619-791-3864</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-emerald-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">VoltGo</h1>
                <p className="text-sm text-emerald-600 font-medium">ChargeClean</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#services" className="text-gray-600 hover:text-emerald-600 transition-colors">Services</a>
              <a href="#pricing" className="text-gray-600 hover:text-emerald-600 transition-colors">Pricing</a>
              <a href="#contact" className="text-gray-600 hover:text-emerald-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
     <section
  className="relative py-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: "url('https://ecrenewable.com/wp-content/uploads/2025/07/57bb95b8-698e-4d2a-8ac5-1107045e0f79-1.jpg')"
  }}
>
  <div className="absolute inset-0 bg-black bg-opacity-60"></div>
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-4xl mx-auto text-white">
      <div className="flex justify-center mb-8">
        <div className="bg-emerald-100 p-4 rounded-full">
          <Sparkles className="h-12 w-12 text-emerald-600" />
        </div>
      </div>
      <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
        Keep Your EV Chargers
        <span className="text-emerald-400 block">Spotlessly Clean</span>
      </h1>
      <p className="text-xl text-gray-200 mb-8 leading-relaxed">
        Professional weekly cleaning service for your EV charging stations.
        Maintain a pristine appearance and ensure optimal customer experience with our reliable subscription service.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a 
          href="#pricing" 
          className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Start Your Subscription
        </a>
        <a 
          href="#contact" 
          className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-all duration-300"
        >
          Get a Quote
        </a>
      </div>
      <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-300">
        <div className="flex items-center space-x-2">
          <MapPin className="h-4 w-4" />
          <span>San Diego County</span>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4" />
          <span>Weekly Service</span>
        </div>
        <div className="flex items-center space-x-2">
          <Shield className="h-4 w-4" />
          <span>Fully Insured</span>
        </div>
      </div>
    </div>
  </div>
</section>


      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose VoltGo ChargeClean?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our professional cleaning service ensures your EV chargers always make the best first impression
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-emerald-50 to-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-emerald-100 p-3 rounded-lg w-fit mb-6">
                <Clock className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Weekly Professional Service</h3>
              <p className="text-gray-600 leading-relaxed">
                Consistent weekly cleanings ensure your chargers always look professional and welcoming to customers.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-blue-100 p-3 rounded-lg w-fit mb-6">
                <Sparkles className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Comprehensive Cleaning</h3>
              <p className="text-gray-600 leading-relaxed">
                Surface wipe-down, stain removal, debris cleaning, and maintenance of surrounding areas for complete care.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="bg-purple-100 p-3 rounded-lg w-fit mb-6">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Reliable & Insured</h3>
              <p className="text-gray-600 leading-relaxed">
                Professional service with full insurance coverage and flexible rescheduling options for your peace of mind.
              </p>
            </div>
          </div>

          <div className="mt-16 bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Service Includes</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Complete exterior surface cleaning</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Stain and debris removal</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Visible grime elimination</span>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">Surrounding area maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">Professional cleaning service with no hidden fees</p>
          </div>
          
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-emerald-600 text-white px-4 py-2 text-sm font-semibold rounded-bl-lg">
                Most Popular
              </div>
              
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <DollarSign className="h-8 w-8 text-emerald-600" />
                  <span className="text-5xl font-bold text-gray-900">299</span>
                  <span className="text-xl text-gray-600">/month</span>
                </div>
                <p className="text-gray-600">Per charging site</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-700">4 professional cleanings per month</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-700">Weekly scheduled service</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-700">Complete surface cleaning</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-700">Flexible rescheduling</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-700">Fully insured service</span>
                </div>
              </div>
              
              <StripeBuyButton />
              
              <p className="text-center text-sm text-gray-500 mt-6">
                Cancel anytime before next billing cycle. Secure payment via Stripe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Get Started Today</h2>
              <p className="text-xl text-gray-600 mb-8">
                Ready to keep your EV chargers in pristine condition? Contact us to discuss your cleaning needs and schedule your first service.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Phone className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <a href="tel:619-791-3864" className="text-emerald-600 hover:text-emerald-700">619-791-3864</a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Mail className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a href="mailto:info@voltgocharging.com" className="text-emerald-600 hover:text-emerald-700">info@voltgocharging.com</a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Service Area</p>
                    <p className="text-gray-600">San Diego County, California</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Star className="h-5 w-5 text-emerald-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Professional Team</p>
                    <p className="text-gray-600">Trained cleaning specialists with EV charger expertise</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="h-5 w-5 text-emerald-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Reliable Schedule</p>
                    <p className="text-gray-600">Same day each week with 24-hour rescheduling notice</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Star className="h-5 w-5 text-emerald-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Quality Guarantee</p>
                    <p className="text-gray-600">Satisfaction guaranteed with every cleaning service</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Zap className="h-6 w-6 text-emerald-400" />
                <div>
                  <h3 className="text-lg font-bold">VoltGo</h3>
                  <p className="text-emerald-400 text-sm">ChargeClean</p>
                </div>
              </div>
              <p className="text-gray-300 mb-4">
                Professional EV charger cleaning service keeping your stations spotless and customer-ready.
              </p>
              <p className="text-gray-400 text-sm">
                VoltGo Mobile Charging LLC
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-gray-300">
                <p>📞 619-791-3864</p>
                <p>📧 info@voltgocharging.com</p>
                <p>📍 San Diego County, CA</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <div className="space-y-2">
                <button 
                  onClick={() => setShowPrivacy(true)}
                  className="text-gray-300 hover:text-emerald-400 transition-colors block"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setShowTerms(true)}
                  className="text-gray-300 hover:text-emerald-400 transition-colors block"
                >
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 VoltGo Mobile Charging LLC. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showPrivacy && <PrivacyModal />}
      {showTerms && <TermsModal />}
    </div>
  );
}

export default App;