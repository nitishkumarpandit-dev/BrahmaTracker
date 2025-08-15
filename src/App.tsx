import React, { useState, useEffect } from "react";
import {
  Smartphone,
  Brain,
  Users,
  Target,
  MessageCircle,
  Timer,
  Book,
  Flame,
  ChevronDown,
  ChevronUp,
  Instagram,
} from "lucide-react";

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-100 via-orange-50 to-white opacity-90"></div>

        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent leading-tight">
              Apni Energy Bachao.
              <br />
              Apna Mind Master Karo.
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
              Join the 21-Day, 90-Day, ya 1-Year Brahmacharya Challenge. Apna
              daily progress track karo, urges control karo, aur discipline ka
              king bano.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeB_nF1WDBpQz8ES6zkhfdy9iLPzjDTnnKP8_8jKFGn3UZ1kw/viewform?usp=sharing&ouid=108394693952119478683"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
              >
                Share Feedback
              </a>
            </div>
          </div>

          {/* Spiritual Background Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem] drop-shadow-2xl">
              {/* SVG Sunrise and Mountains */}
              <svg
                viewBox="0 0 400 400"
                fill="none"
                className="absolute inset-0 w-full h-full"
                style={{
                  filter: "drop-shadow(0 8px 32px rgba(255, 140, 0, 0.18))",
                }}
              >
                <defs>
                  <radialGradient id="sunrise" cx="50%" cy="60%" r="60%">
                    <stop offset="0%" stopColor="#FFD580" stopOpacity="0.95" />
                    <stop offset="80%" stopColor="#FFF7E0" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#FFF" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient
                    id="mountain1"
                    x1="0"
                    y1="350"
                    x2="400"
                    y2="350"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#FB923C" />
                    <stop offset="1" stopColor="#F59E42" />
                  </linearGradient>
                  <linearGradient
                    id="mountain2"
                    x1="0"
                    y1="370"
                    x2="400"
                    y2="370"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#F59E42" stopOpacity="0.8" />
                    <stop offset="1" stopColor="#FDBA74" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                {/* Sunrise */}
                <circle cx="200" cy="260" r="120" fill="url(#sunrise)" />
                {/* Distant mountains */}
                <path
                  d="M0 340 Q100 300 200 340 T400 340 V400 H0 Z"
                  fill="url(#mountain2)"
                  opacity="0.85"
                />
                {/* Foreground mountain */}
                <path
                  d="M0 370 Q120 320 200 370 T400 370 V400 H0 Z"
                  fill="url(#mountain1)"
                  opacity="0.95"
                />
                {/* Sun rays */}
                {[...Array(10)].map((_, i) => (
                  <rect
                    key={i}
                    x={198}
                    y={110}
                    width={4}
                    height={50}
                    rx={2}
                    fill="#FFD580"
                    opacity="0.7"
                    transform={`rotate(${i * 36} 200 200)`}
                  />
                ))}
              </svg>
              {/* Meditating Figure */}
              <div className="absolute left-1/2 bottom-14 transform -translate-x-1/2 flex flex-col items-center">
                {/* Enhanced Aura */}
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-300 via-orange-200 to-transparent opacity-80 animate-pulse absolute -z-10 blur-xl"></div>
                {/* Body */}
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                  {/* Head */}
                  <div className="w-7 h-7 bg-orange-200 rounded-full border-4 border-white shadow-inner"></div>
                </div>
                {/* Arms */}
                <div className="flex space-x-2 mt-[-6px]">
                  <div className="w-4 h-2 bg-orange-400 rounded-b-full rotate-[-20deg]"></div>
                  <div className="w-4 h-2 bg-orange-400 rounded-b-full rotate-[20deg]"></div>
                </div>
                {/* Legs (lotus pose) */}
                <div className="flex space-x-2 mt-[-6px]">
                  <div className="w-7 h-3 bg-orange-400 rounded-b-full"></div>
                  <div className="w-7 h-3 bg-orange-400 rounded-b-full"></div>
                </div>
                {/* Glow */}
                <div className="absolute w-40 h-40 rounded-full bg-yellow-200 opacity-50 blur-2xl -z-20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-16">
            Kya yeh aapke saath hota hai?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Smartphone,
                title: "Time Waste Ho Raha Hai",
                description:
                  "Har din social media & porn par time waste ho raha hai",
              },
              {
                icon: Brain,
                title: "Mind Scattered Hai",
                description: "Mind scattered hai, focus & clarity missing hai",
              },
              {
                icon: Users,
                title: "Support Nahi Milta",
                description:
                  "Supportive environment nahi milta jo motivate rakhe",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group p-8 bg-white/30 backdrop-blur-lg rounded-3xl border border-white/20 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-16">
            Discipline ka easy formula
          </h2>

          <div className="space-y-8">
            {[
              "Choose a Brahmacharya Challenge (21 / 90 / 365 days)",
              "Roz ka progress mark karo & streak maintain karo",
              "Community ke saath connect ho jo same journey par hai",
              "Urge control ke tools use karo (meditation, breathing, journaling)",
            ].map((step, index) => (
              <div
                key={index}
                className="flex items-center bg-gradient-to-r from-orange-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-102"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center font-bold text-lg mr-6 flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg font-medium text-gray-700 text-left">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-100 via-orange-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-16">
            Feature Highlights
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Flame,
                title: "Habit Tracker & Streak Counter",
                subtitle: "Roz ka progress",
              },
              {
                icon: MessageCircle,
                title: "Anonymous Community Feed",
                subtitle: "Safe jagah share karne ki",
              },
              {
                icon: Book,
                title: "Daily Motivation Reminders",
                subtitle: "Morning aur night pep talks",
              },
              {
                icon: Timer,
                title: "Urge Control Toolkit",
                subtitle: "Jab temptation aaye, instant help",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-8 bg-white/40 backdrop-blur-lg rounded-3xl border border-white/30 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-transform duration-300">
                  <feature.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 italic">
                  {feature.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Shuru karo apni self-mastery journey
          </h2>

          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            App abhi build ho rahi hai – tumhare feedback se aur powerful
            banegi.
          </p>

          <div className="flex justify-center">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeB_nF1WDBpQz8ES6zkhfdy9iLPzjDTnnKP8_8jKFGn3UZ1kw/viewform?usp=sharing&ouid=108394693952119478683"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-white text-orange-600 rounded-full font-bold text-xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Share Your Feedback
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 text-center mb-16">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                question: "Kya yeh free hoga?",
                answer:
                  "Haan, beta version free hoga. Tumhare feedback se best experience banayenge.",
              },
              {
                question: "Kya yeh sirf ladkon ke liye hai?",
                answer:
                  "Nahi, discipline sab ke liye hai. Jo bhi self-control aur focus chahta hai, unke liye hai.",
              },
              {
                question: "Launch kab hoga?",
                answer:
                  "Beta 2025 me aayega. Proper time le rahe hain taaki best app bana sake.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white/60 backdrop-blur-lg rounded-2xl border border-white/30 overflow-hidden shadow-lg"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/40 transition-colors duration-300"
                >
                  <span className="font-semibold text-gray-800 text-lg">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp className="w-6 h-6 text-orange-600" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-orange-600" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gradient-to-r from-orange-100 to-orange-200">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Target className="w-8 h-8 text-orange-600" />
            <span className="text-xl font-bold text-gray-800">
              BrahmaTracker
            </span>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="https://www.instagram.com/nitishkumarpandit0/"
              className="flex items-center space-x-2 text-gray-600 hover:text-orange-600 transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
              <span>Follow Us</span>
            </a>
          </div>
        </div>

        <div className="text-center mt-8 pt-8 border-t border-orange-300">
          <p className="text-gray-600">
            © 2025 BrahmaTracker. Discipline aur dedication ke saath banaya
            gaya.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
