"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import RoomGallery from "@/components/room-gallery"

export default function RoomsPage() {
  const [selectedRoom, setSelectedRoom] = useState(0)

  const rooms = [
    {
      id: 1,
      name: "Phòng Deluxe",
      price: "2.500.000 VNĐ/đêm",
      images: [
        "/luxury-deluxe-hotel-room.jpg",
        "/luxury-deluxe-hotel-room-with-gold-accents.jpg",
        "/luxury-deluxe-hotel-room-bathroom.jpg",
        "/luxury-deluxe-hotel-room-view.jpg",
      ],
      description:
        "Phòng Deluxe rộng 40m² với thiết kế hiện đại, giường King size thoải mái, và tầm nhìn thành phố tuyệt đẹp.",
      features: [
        "40m²",
        "Giường King",
        "Tầm nhìn thành phố",
        "Phòng tắm sang trọng",
        "TV 55 inch",
        "WiFi miễn phí",
        "Minibar",
        "Điều hòa thông minh",
      ],
    },
    {
      id: 2,
      name: "Phòng Suite",
      price: "4.500.000 VNĐ/đêm",
      images: [
        "/luxury-suite-hotel-room-elegant.jpg",
        "/luxury-suite-hotel-room-living-area.jpg",
        "/luxury-suite-hotel-room-bedroom.jpg",
        "/luxury-suite-hotel-room-spa-bathroom.jpg",
      ],
      description: "Phòng Suite cao cấp 60m² với phòng khách riêng, phòng ngủ sang trọng, và bồn tắm spa.",
      features: [
        "60m²",
        "Phòng khách riêng",
        "Phòng ngủ riêng",
        "Bồn tắm spa",
        "Vòi sen mưa",
        "Sofa cao cấp",
        "Bàn làm việc",
        "Dịch vụ butler",
      ],
    },
    {
      id: 3,
      name: "Penthouse",
      price: "8.000.000 VNĐ/đêm",
      images: [
        "/luxury-penthouse-suite-with-city-view.jpg",
        "/luxury-penthouse-suite-living-room.jpg",
        "/luxury-penthouse-suite-bedroom.jpg",
        "/luxury-penthouse-suite-private-pool.jpg",
      ],
      description: "Penthouse tầng thượng 120m² với hồ bơi riêng, phòng khách rộng, và tầm nhìn 360 độ thành phố.",
      features: [
        "120m²",
        "Hồ bơi riêng",
        "Phòng khách rộng",
        "Phòng ngủ chính",
        "Phòng ngủ phụ",
        "Bếp đầy đủ",
        "Sân hiên riêng",
        "Dịch vụ VIP",
      ],
    },
  ]

  const currentRoom = rooms[selectedRoom]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-4">Các Phòng Sang Trọng</h1>
            <div className="w-16 h-1 bg-accent mx-auto"></div>
          </div>

          {/* Room Selector and Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Room List */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-serif font-light text-foreground mb-6">Chọn Phòng</h2>
              <div className="space-y-3">
                {rooms.map((room, index) => (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(index)}
                    className={`w-full text-left p-4 rounded-sm border-2 transition-all ${
                      selectedRoom === index ? "border-accent bg-accent/10" : "border-border hover:border-accent/50"
                    }`}
                  >
                    <h3 className="font-serif font-light text-lg text-foreground">{room.name}</h3>
                    <p className="text-accent text-sm font-medium mt-1">{room.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div className="lg:col-span-2">
              <RoomGallery roomName={currentRoom.name} images={currentRoom.images} />
            </div>
          </div>

          {/* Room Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Description */}
            <div className="md:col-span-2">
              <h2 className="text-4xl font-serif font-light text-foreground mb-4">{currentRoom.name}</h2>
              <p className="text-accent text-2xl font-medium mb-6">{currentRoom.price}</p>
              <p className="text-foreground/70 mb-8 leading-relaxed text-lg">{currentRoom.description}</p>

              {/* Features Grid */}
              <div className="mb-8">
                <h3 className="text-xl font-serif font-light text-foreground mb-4">Tiện Nghi</h3>
                <div className="grid grid-cols-2 gap-4">
                  {currentRoom.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="text-accent text-lg">✓</span>
                      <span className="text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <button className="px-8 py-4 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors font-medium tracking-wide text-lg">
                Đặt Phòng Ngay
              </button>
            </div>

            {/* Pricing Summary */}
            <div className="md:col-span-1">
              <div className="bg-muted/50 rounded-sm p-6 sticky top-32">
                <h3 className="text-xl font-serif font-light text-foreground mb-6">Tóm Tắt Giá</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-foreground/70">
                    <span>Giá mỗi đêm:</span>
                    <span className="font-medium">{currentRoom.price}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Số đêm:</span>
                    <span className="font-medium">1</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between text-foreground font-medium text-lg">
                    <span>Tổng cộng:</span>
                    <span>{currentRoom.price}</span>
                  </div>
                </div>
                <button className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors font-medium">
                  Đặt Ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
