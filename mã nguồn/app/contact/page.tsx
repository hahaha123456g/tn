"use client"

import type React from "react"
import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Contact form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Địa Chỉ",
      content: "123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh, Việt Nam",
      color: "text-blue-500",
    },
    {
      icon: Phone,
      title: "Điện Thoại",
      content: "+84 (0) 123 456 789",
      link: "tel:+84123456789",
      color: "text-green-500",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@abchotel.com",
      link: "mailto:info@abchotel.com",
      color: "text-red-500",
    },
    {
      icon: Clock,
      title: "Giờ Làm Việc",
      content: "Thứ Hai - Chủ Nhật: 24/7 | Dịch vụ Concierge: Luôn sẵn sàng",
      color: "text-purple-500",
    },
  ]

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-4">Liên Hệ Với Chúng Tôi</h1>
            <p className="text-foreground/60 text-lg">Chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7</p>
            <div className="w-16 h-1 bg-accent mx-auto mt-6"></div>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-sm p-6 hover:border-accent transition-colors"
                >
                  <div className={`${info.color} mb-4`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-lg font-serif font-light text-foreground mb-2">{info.title}</h3>
                  {info.link ? (
                    <a href={info.link} className="text-foreground/70 hover:text-accent transition-colors">
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-foreground/70 text-sm leading-relaxed">{info.content}</p>
                  )}
                </div>
              )
            })}
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-card p-8 rounded-sm border border-border space-y-6">
                <h2 className="text-2xl font-serif font-light text-foreground mb-6">Gửi Tin Nhắn Cho Chúng Tôi</h2>

                {submitted && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-sm text-green-800">
                    Cảm ơn bạn! Chúng tôi sẽ liên hệ với bạn sớm nhất.
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">Họ Tên</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="Nhập họ tên của bạn"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">Chủ Đề</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Chủ đề của bạn"
                  />
                </div>

                <div>
                  <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">Tin Nhắn</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    placeholder="Nhập tin nhắn của bạn"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors font-medium tracking-wide text-lg"
                >
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Quick Links */}
              <div className="bg-muted/50 rounded-sm p-6 border border-border">
                <h3 className="text-lg font-serif font-light text-foreground mb-4">Liên Kết Nhanh</h3>
                <div className="space-y-3">
                  <a href="/booking" className="block text-accent hover:text-accent/80 transition-colors">
                    → Đặt Phòng Ngay
                  </a>
                  <a href="/rooms" className="block text-accent hover:text-accent/80 transition-colors">
                    → Xem Các Phòng
                  </a>
                  <a href="/services" className="block text-accent hover:text-accent/80 transition-colors">
                    → Dịch Vụ Cao Cấp
                  </a>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-muted/50 rounded-sm p-6 border border-border">
                <h3 className="text-lg font-serif font-light text-foreground mb-4">Theo Dõi Chúng Tôi</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => {
                    const IconComponent = social.icon
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="p-3 bg-background rounded-sm hover:bg-accent hover:text-accent-foreground transition-colors"
                        aria-label={social.label}
                      >
                        <IconComponent size={20} />
                      </a>
                    )
                  })}
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-primary/5 rounded-sm p-6 border border-primary/20">
                <h3 className="text-lg font-serif font-light text-foreground mb-4">Câu Hỏi Thường Gặp</h3>
                <p className="text-foreground/70 text-sm mb-4">
                  Hãy sử dụng chatbot bên dưới để nhận câu trả lời nhanh chóng cho các câu hỏi của bạn.
                </p>
                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors text-sm font-medium">
                  Mở Chatbot
                </button>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="bg-muted/30 rounded-sm overflow-hidden border border-border h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4859137893!2d106.6971!3d10.7769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f3e3e3e3e3d%3A0x3e3e3e3e3e3e3e3e!2s123%20L%C3%AA%20L%E1%BB%A3i%2C%20District%201%2C%20Ho%20Chi%20Minh%20City!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />

      {/* Chatbot Script - Already in layout.tsx */}
    </main>
  )
}
