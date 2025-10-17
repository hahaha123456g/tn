"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Space as Spa, UtensilsCrossed, Users, Waves, Dumbbell, ConciergeBell as Concierge } from "lucide-react"

export default function ServicesPage() {
  const [expandedService, setExpandedService] = useState<number | null>(null)

  const services = [
    {
      title: "Spa & Wellness",
      description:
        "Trải nghiệm thư giãn tuyệt đối với các liệu pháp spa cao cấp từ các chuyên gia quốc tế. Chúng tôi cung cấp massage truyền thống, liệu pháp đá nóng, và các dịch vụ chăm sóc da cao cấp.",
      details: [
        "Massage truyền thống Việt Nam",
        "Liệu pháp đá nóng",
        "Chăm sóc da cao cấp",
        "Yoga và thiền",
        "Tư vấn sức khỏe",
      ],
      icon: Spa,
      color: "text-pink-500",
    },
    {
      title: "Nhà Hàng Gourmet",
      description:
        "Ẩm thực đẳng cấp thế giới với các đầu bếp Michelin. Thực đơn đa dạng từ ẩm thực Việt Nam đến các món ăn quốc tế, được chế biến từ những nguyên liệu tươi ngon nhất.",
      details: [
        "Ẩm thực Việt Nam truyền thống",
        "Ẩm thực Pháp cao cấp",
        "Ẩm thực Á Đông",
        "Rượu vang thế giới",
        "Phục vụ riêng tư",
      ],
      icon: UtensilsCrossed,
      color: "text-amber-600",
    },
    {
      title: "Phòng Họp & Sự Kiện",
      description:
        "Không gian sang trọng và linh hoạt cho các hội nghị, hội thảo, tiệc cưới, và các sự kiện đặc biệt. Đội ngũ chuyên nghiệp sẵn sàng hỗ trợ mọi chi tiết.",
      details: [
        "Hội nghị và hội thảo",
        "Tiệc cưới sang trọng",
        "Sự kiện công ty",
        "Triển lãm và hội chợ",
        "Hỗ trợ kỹ thuật đầy đủ",
      ],
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Hồ Bơi Vô Cực",
      description:
        "Hồ bơi tầng thượng với tầm nhìn toàn cảnh thành phố. Nước ấm được duy trì ở nhiệt độ lý tưởng, với các ghế nằm sang trọng và dịch vụ bar bên hồ.",
      details: ["Hồ bơi tầng thượng", "Tầm nhìn 360 độ", "Nước ấm điều chỉnh", "Bar bên hồ", "Ghế nằm sang trọng"],
      icon: Waves,
      color: "text-cyan-500",
    },
    {
      title: "Phòng Gym Hiện Đại",
      description:
        "Trang thiết bị fitness cao cấp từ các thương hiệu nổi tiếng thế giới. Huấn luyện viên chuyên nghiệp sẵn sàng giúp bạn đạt được mục tiêu sức khỏe.",
      details: [
        "Trang thiết bị cao cấp",
        "Huấn luyện viên chuyên nghiệp",
        "Lớp yoga và pilates",
        "Phòng xông hơi",
        "Tư vấn dinh dưỡng",
      ],
      icon: Dumbbell,
      color: "text-red-500",
    },
    {
      title: "Dịch Vụ Concierge",
      description:
        "Hỗ trợ 24/7 cho mọi nhu cầu của bạn. Từ đặt bàn nhà hàng, mua vé máy bay, đến sắp xếp các chuyến tham quan, chúng tôi luôn sẵn sàng.",
      details: ["Hỗ trợ 24/7", "Đặt bàn nhà hàng", "Mua vé máy bay", "Sắp xếp chuyến tham quan", "Dịch vụ vận chuyển"],
      icon: Concierge,
      color: "text-purple-500",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-4">Dịch Vụ Cao Cấp</h1>
            <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
              Khám phá bộ sưu tập dịch vụ toàn diện được thiết kế để làm cho kỳ nghỉ của bạn trở nên hoàn hảo
            </p>
            <div className="w-16 h-1 bg-accent mx-auto mt-6"></div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((service, index) => {
              const IconComponent = service.icon
              const isExpanded = expandedService === index

              return (
                <div
                  key={index}
                  className="group cursor-pointer"
                  onClick={() => setExpandedService(isExpanded ? null : index)}
                >
                  <div
                    className={`h-full p-8 border-2 rounded-sm transition-all duration-300 ${
                      isExpanded ? "border-accent bg-accent/5" : "border-border hover:border-accent/50 bg-card"
                    }`}
                  >
                    {/* Icon */}
                    <div className={`${service.color} mb-4 transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent size={40} />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-serif font-light text-foreground mb-3">{service.title}</h3>

                    {/* Description */}
                    <p className="text-foreground/70 leading-relaxed text-sm mb-4">{service.description}</p>

                    {/* Expandable Details */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-border/50 animate-in fade-in duration-300">
                        <h4 className="text-sm font-medium text-accent mb-3">Bao gồm:</h4>
                        <ul className="space-y-2">
                          {service.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-foreground/60">
                              <span className="text-accent mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Expand Indicator */}
                    <div className="mt-4 text-accent text-sm font-medium">
                      {isExpanded ? "Ẩn chi tiết" : "Xem chi tiết"}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* CTA Section */}
          <div className="bg-primary/5 border-2 border-primary/20 rounded-sm p-12 text-center">
            <h2 className="text-3xl font-serif font-light text-foreground mb-4">Trải Nghiệm Dịch Vụ Cao Cấp</h2>
            <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
              Liên hệ với đội ngũ concierge của chúng tôi để tùy chỉnh gói dịch vụ hoàn hảo cho kỳ nghỉ của bạn
            </p>
            <button className="px-8 py-3 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors font-medium tracking-wide">
              Liên Hệ Ngay
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
