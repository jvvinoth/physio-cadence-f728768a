import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { siteContent } from '@/lib/siteContent';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#1e3a8a]">{siteContent.businessName}</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
              About
            </a>
            <a href="#process" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
              Process
            </a>
            <a href="#testimonials" className="text-sm font-medium hover:text-[#1e3a8a] transition-colors">
              Testimonials
            </a>
            <a href="#contact">
              <Button className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90">
                {siteContent.hero.ctaText}
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                {siteContent.tagline}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {siteContent.hero.headline}
              </h1>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                {siteContent.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact">
                  <Button size="lg" className="bg-white text-[#1e3a8a] hover:bg-white/90 w-full sm:w-auto">
                    {siteContent.hero.ctaText}
                  </Button>
                </a>
                <a href="#services">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    {siteContent.hero.ctaSecondary}
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.imageUrl}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive physiotherapy solutions tailored to your unique needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.services.map((service, index) => (
              <Card key={index} className="border-2 hover:border-[#1e3a8a] transition-all hover:shadow-lg">
                <CardHeader>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <CardTitle className="text-2xl text-[#1e3a8a]">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#1e3a8a] mt-1">✓</span>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 lg:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] lg:h-[600px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src={siteContent.about.imageUrl}
                alt={siteContent.about.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <Badge className="bg-[#1e3a8a] mb-4">{siteContent.about.subtitle}</Badge>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-6">
                  {siteContent.about.title}
                </h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {siteContent.about.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {siteContent.about.stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-white rounded-lg shadow">
                    <div className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-xl text-[#1e3a8a] mb-4">
                  Certifications & Expertise
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {siteContent.about.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="text-[#1e3a8a]">✓</span>
                      <span className="text-sm">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="bg-[#1e3a8a] mb-4">{siteContent.process.subtitle}</Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
              {siteContent.process.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteContent.process.steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center space-y-4">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-5xl font-bold text-[#1e3a8a]/20">{step.number}</div>
                  <h3 className="text-xl font-bold text-[#1e3a8a]">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < siteContent.process.steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-[#1e3a8a]/20 -translate-x-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              What Our Patients Say
            </h2>
            <p className="text-lg text-white/90">
              Real stories from real people who trusted us with their recovery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 border-white/20 backdrop-blur">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">★</span>
                    ))}
                  </div>
                  <CardDescription className="text-white/90 text-base italic leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-t border-white/20 pt-4">
                    <div className="font-semibold text-white">{testimonial.author}</div>
                    <div className="text-sm text-white/70">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8 bg-white p-12 rounded-2xl shadow-xl border-2 border-[#1e3a8a]/10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a8a]">
              {siteContent.cta.title}
            </h2>
            <p className="text-xl text-gray-600">
              {siteContent.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact">
                <Button size="lg" className="bg-[#1e3a8a] hover:bg-[#1e3a8a]/90 w-full sm:w-auto">
                  {siteContent.cta.primaryText}
                </Button>
              </a>
              <a href={`tel:${siteContent.contact.phone}`}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#1e3a8a] text-[#1e3a8a] hover:bg-[#1e3a8a]/5">
                  {siteContent.cta.secondaryText}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e3a8a] mb-4">
                {siteContent.contact.title}
              </h2>
              <p className="text-lg text-gray-600">
                {siteContent.contact.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-xl text-[#1e3a8a] mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-[#1e3a8a] text-xl">📧</span>
                      <div>
                        <div className="font-medium text-gray-900">Email</div>
                        <a href={`mailto:${siteContent.contact.email}`} className="text-gray-600 hover:text-[#1e3a8a]">
                          {siteContent.contact.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-[#1e3a8a] text-xl">📞</span>
                      <div>
                        <div className="font-medium text-gray-900">Phone</div>
                        <a href={`tel:${siteContent.contact.phone}`} className="text-gray-600 hover:text-[#1e3a8a]">
                          {siteContent.contact.phone}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-[#1e3a8a] text-xl">📍</span>
                      <div>
                        <div className="font-medium text-gray-900">Location</div>
                        <div className="text-gray-600">{siteContent.location}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-xl text-[#1e3a8a] mb-4">Clinic Hours</h3>
                  <div className="space-y-2">
                    {siteContent.footer.hours.map((hour, index) => (
                      <div key={index} className="flex justify-between text-gray-600">
                        <span className="font-medium">{hour.day}</span>
                        <span>{hour.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Send Us a Message</CardTitle>
                  <CardDescription>Fill out the form and we&apos;ll get back to you soon</CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    action={`mailto:${siteContent.contact.email}`}
                    method="post"
                    encType="text/plain"
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        {siteContent.contact.formLabels.name}
                      </label>
                      <Input
                        id="name"
                        name="name"
                        placeholder={siteContent.contact.placeholders.name}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        {siteContent.contact.formLabels.email}
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder={siteContent.contact.placeholders.email}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium">
                        {siteContent.contact.formLabels.phone}
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder={siteContent.contact.placeholders.phone}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        {siteContent.contact.formLabels.message}
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder={siteContent.contact.placeholders.message}
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#1e3a8a] hover:bg-[#1e3a8a]/90">
                      {siteContent.contact.formLabels.submit}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e3a8a] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">{siteContent.businessName}</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {siteContent.footer.description}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {siteContent.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-white/80 hover:text-white text-sm transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>{siteContent.location}</li>
                <li>
                  <a href={`mailto:${siteContent.contact.email}`} className="hover:text-white transition-colors">
                    {siteContent.contact.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${siteContent.contact.phone}`} className="hover:text-white transition-colors">
                    {siteContent.contact.phone}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {siteContent.footer.social.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label={social.platform}
                  >
                    <span className="text-sm font-medium">
                      {social.platform.charAt(0)}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/60 text-sm">
            <p>&copy; {new Date().getFullYear()} {siteContent.businessName}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
