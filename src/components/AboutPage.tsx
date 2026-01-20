import React from "react";
import {
  Target,
  Eye,
  Heart,
  CheckCircle,
  Users,
  TrendingUp,
  Award,
  Shield,
} from "lucide-react";

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "We constantly push boundaries to deliver cutting-edge solutions",
    },
    {
      icon: Heart,
      title: "Client Focus",
      description: "Your success is our priority, always putting clients first",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Transparent, honest, and ethical in everything we do",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality in every project",
    },
  ];

  const whyChoose = [
    {
      icon: Users,
      title: "Experienced Team",
      description: "50+ certified IT professionals with diverse expertise",
    },
    {
      icon: TrendingUp,
      title: "Proven Track Record",
      description: "500+ successful projects delivered across industries",
    },
    {
      icon: CheckCircle,
      title: "Agile Methodology",
      description: "Fast, flexible, and collaborative development approach",
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous testing ensures flawless product delivery",
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image:
        "https://images.unsplash.com/photo-1530281834572-02d15fa61f64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc2ODA4NzM0OXww&ixlib=rb-4.1.0&q=80&w=400",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "David Kim",
      role: "Lead Developer",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0a0e27] via-[#141b3d] to-[#0a0e27] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-96 h-96 bg-[#FF6B35] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-600 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full px-4 py-2 mb-6">
            <span className="text-[#FF6B35]">About TechNova</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Driven by Innovation.
            <span className="block text-[#FF6B35]">We make your dreams shine.</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're a creative digital agency
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1739298061740-5ed03045b280?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NjgxMzQ0Njl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-[#0a0e27] mb-6">
                Building the Future of Technology
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 2011, TechNova has grown from a small startup to a leading IT services provider. We've helped over 250 businesses across industries modernize their operations and achieve digital transformation.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Our team combines deep technical expertise with business acumen to deliver solutions that not only work flawlessly but also drive real business value. We're not just service providers – we're your technology partners.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-bold text-[#FF6B35] mb-2">15+</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[#FF6B35] mb-2">50+</div>
                  <div className="text-gray-600">Expert Team Members</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#0a0e27] to-[#141b3d] rounded-2xl p-10 text-white">
              <div className="bg-[#FF6B35] w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                To be a global leader in digital transformation by delivering innovative, scalable, and future-ready technology solutions that empower businesses and individuals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#FF6B35] to-[#ff5722] rounded-2xl p-10 text-white">
              <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Eye className="text-[#FF6B35]" size={32} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                We're dedicated to equipping aspiring professionals with cutting-edge skills and hands-on experience, shaping them into industry-ready innovators ready to make meaningful contributions to the world of technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full px-4 py-2 mb-4">
              <span className="text-[#FF6B35]">Our Values</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0a0e27] mb-4">
              What Drives Us Forward
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Core principles that guide every decision and action we take
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#FF6B35]/30"
                >
                  <div className="bg-[#FF6B35]/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-[#FF6B35]" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0a0e27] mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-br from-[#0a0e27] via-[#141b3d] to-[#0a0e27] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Why Choose TechNova</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Compelling reasons to partner with us for your IT needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChoose.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="bg-[#FF6B35] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full px-4 py-2 mb-4">
              <span className="text-[#FF6B35]">Our Team</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0a0e27] mb-4">
              Meet the Experts
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-[#0a0e27] mb-2">{member.name}</h3>
                  <p className="text-[#FF6B35] font-semibold">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#FF6B35] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            We believe in bold ideas and tech that shape the future. Innovation never sleeps! 🚀
          </h2>
          <p className="text-xl text-white/90 mb-8">
            We are passionate about driving digital transformation, helping businesses grow exponentially with excellence in IT solutions.
          </p>
          <button
            onClick={() => onNavigate("contact")}
            className="bg-white hover:bg-gray-100 text-[#FF6B35] px-10 py-4 rounded-full transition-all transform hover:scale-105 font-semibold"
          >
            Get in Touch
          </button>
        </div>
      </section>
    </div>
  );
}
