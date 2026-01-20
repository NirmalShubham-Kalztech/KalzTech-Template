import { 
  Code, 
  Smartphone, 
  Database, 
  Palette, 
  HeadphonesIcon, 
  Cog,
  ArrowRight,
  Lightbulb,
  PenTool,
  Rocket,
  CheckCircle
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: Code,
      title: 'Website Development',
      description: 'Custom, responsive websites built with modern technologies like React, Next.js, and Tailwind CSS. We create fast, scalable, and SEO-optimized websites that deliver exceptional user experiences.',
      features: ['Responsive Design', 'SEO Optimization', 'Fast Performance', 'CMS Integration'],
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android. From concept to deployment, we build apps that users love with intuitive interfaces and powerful functionality.',
      features: ['iOS & Android', 'Cross-Platform', 'Push Notifications', 'App Store Deployment'],
    },
    {
      icon: Database,
      title: 'ERP Solutions',
      description: 'Comprehensive enterprise resource planning systems that streamline your business operations. Integrate finance, HR, supply chain, and more into one powerful platform.',
      features: ['Custom Modules', 'Cloud-Based', 'Data Analytics', 'Third-party Integration'],
    },
    {
      icon: Cog,
      title: 'Software Development',
      description: 'Tailored software solutions designed to solve your unique business challenges. We build scalable, secure, and maintainable software that grows with your business.',
      features: ['Custom Solutions', 'API Development', 'Database Design', 'Cloud Deployment'],
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive designs that captivate users and drive engagement. Our design process focuses on user research, prototyping, and creating delightful experiences.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
    {
      icon: HeadphonesIcon,
      title: 'IT Consulting',
      description: 'Expert guidance to help you make informed technology decisions. From digital transformation to technology strategy, we provide the insights you need to succeed.',
      features: ['Technology Strategy', 'Digital Transformation', 'Process Optimization', 'Tech Stack Selection'],
    },
  ];

  const process = [
    {
      icon: Lightbulb,
      title: 'Discovery',
      description: 'We start by understanding your business goals, challenges, and requirements.',
    },
    {
      icon: PenTool,
      title: 'Design',
      description: 'Our team creates detailed designs and prototypes for your approval.',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'We build your solution using best practices and cutting-edge technologies.',
    },
    {
      icon: Rocket,
      title: 'Launch',
      description: 'After rigorous testing, we deploy your solution and provide ongoing support.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0a0e27] via-[#141b3d] to-[#0a0e27] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6B35] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full px-4 py-2 mb-6">
            <span className="text-[#FF6B35]">Our Services</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Comprehensive IT Solutions
            <span className="block text-[#FF6B35]">For Every Business Need</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From web development to enterprise solutions, we provide end-to-end technology services that drive business growth and innovation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2 border border-gray-100"
                >
                  <div className="bg-[#FF6B35]/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#FF6B35] transition-colors">
                    <Icon className="text-[#FF6B35] group-hover:text-white transition-colors" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0a0e27] mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle size={16} className="text-[#FF6B35] flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="text-[#FF6B35] hover:text-[#ff5722] font-semibold flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full px-4 py-2 mb-4">
              <span className="text-[#FF6B35]">Our Process</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0a0e27] mb-4">
              How We Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-[#FF6B35]/20 -translate-x-1/2 z-0"></div>
                  )}
                  <div className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                    <div className="bg-gradient-to-br from-[#FF6B35] to-[#ff5722] w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Icon className="text-white" size={28} />
                    </div>
                    <div className="bg-[#FF6B35] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-4 mx-auto">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-bold text-[#0a0e27] mb-3 text-center">{step.title}</h3>
                    <p className="text-gray-600 text-sm text-center">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0a0e27] mb-4">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We leverage the latest and most reliable technologies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {['React', 'Node.js', 'Python', 'AWS', 'MongoDB', 'Docker', 'Next.js', 'TypeScript', 'PostgreSQL', 'Kubernetes', 'Flutter', 'GraphQL'].map((tech, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 text-center hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] border border-gray-200 transition-all"
              >
                <p className="text-[#0a0e27] font-semibold">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#0a0e27] via-[#141b3d] to-[#0a0e27] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss your requirements and create a solution that exceeds your expectations
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-[#FF6B35] hover:bg-[#ff5722] text-white px-10 py-4 rounded-full transition-all transform hover:scale-105 font-semibold inline-flex items-center gap-2"
            >
              Get a Free Consultation
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
