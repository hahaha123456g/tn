"use client"

import type React from "react"
import { useState, useMemo } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Calendar, Users, DoorOpen } from "lucide-react"

export default function BookingPage() {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: "1",
    roomType: "deluxe",
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const roomPrices: Record<string, number> = {
    deluxe: 2500000,
    suite: 4500000,
    penthouse: 8000000,
  }

  const roomNames: Record<string, string> = {
    deluxe: "Phòng Deluxe",
    suite: "Phòng Suite",
    penthouse: "Penthouse",
  }

  const calculatedDays = useMemo(() => {
    if (!formData.checkIn || !formData.checkOut) return 0
    const checkIn = new Date(formData.checkIn)
    const checkOut = new Date(formData.checkOut)
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }, [formData.checkIn, formData.checkOut])

  const totalPrice = useMemo(() => {
    return roomPrices[formData.roomType] * calculatedDays
  }, [formData.roomType, calculatedDays])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Booking submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        checkIn: "",
        checkOut: "",
        guests: "1",
        roomType: "deluxe",
        name: "",
        email: "",
        phone: "",
        specialRequests: "",
      })
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-serif font-light text-foreground mb-4">Đặt Phòng Ngay</h1>
            <p className="text-foreground/60 text-lg">Trải nghiệm sang trọng chỉ cách bạn vài bước</p>
            <div className="w-16 h-1 bg-accent mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-card p-8 rounded-sm border border-border space-y-6">
                {submitted && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-sm text-green-800">
                    Cảm ơn bạn! Chúng tôi sẽ liên hệ với bạn sớm nhất.
                  </div>
                )}

                {/* Check-in and Check-out */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide flex items-center gap-2">
                      <Calendar size={16} />
                      Ngày Nhận Phòng
                    </label>
                    <input
                      type="date"
                      name="checkIn"
                      value={formData.checkIn}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide flex items-center gap-2">
                      <Calendar size={16} />
                      Ngày Trả Phòng
                    </label>
                    <input
                      type="date"
                      name="checkOut"
                      value={formData.checkOut}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>

                {/* Guests and Room Type */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide flex items-center gap-2">
                      <Users size={16} />
                      Số Khách
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="1">1 Khách</option>
                      <option value="2">2 Khách</option>
                      <option value="3">3 Khách</option>
                      <option value="4">4 Khách</option>
                      <option value="5">5+ Khách</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2 text-sm tracking-wide flex items-center gap-2">
                      <DoorOpen size={16} />
                      Loại Phòng
                    </label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                      <option value="deluxe">Phòng Deluxe - 2.500.000 VNĐ/đêm</option>
                      <option value="suite">Phòng Suite - 4.500.000 VNĐ/đêm</option>
                      <option value="penthouse">Penthouse - 8.000.000 VNĐ/đêm</option>
                    </select>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="border-t border-border pt-6">
                  <h3 className="text-lg font-serif font-light text-foreground mb-4">Thông Tin Cá Nhân</h3>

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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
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

                    <div>
                      <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">
                        Số Điện Thoại
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                        placeholder="+84 (0) 123 456 789"
                      />
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-foreground font-medium mb-2 text-sm tracking-wide">
                    Yêu Cầu Đặc Biệt
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    rows={4}
                    placeholder="Chia sẻ bất kỳ yêu cầu đặc biệt nào..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent text-accent-foreground rounded-sm hover:bg-accent/90 transition-colors font-medium tracking-wide text-lg"
                >
                  Xác Nhận Đặt Phòng
                </button>
              </form>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-muted/50 rounded-sm p-6 sticky top-32 border border-border">
                <h3 className="text-2xl font-serif font-light text-foreground mb-6">Tóm Tắt Đặt Phòng</h3>

                <div className="space-y-4 mb-6">
                  {/* Room Type */}
                  <div>
                    <p className="text-foreground/60 text-sm">Loại Phòng</p>
                    <p className="text-foreground font-medium">{roomNames[formData.roomType]}</p>
                  </div>

                  {/* Check-in Date */}
                  <div>
                    <p className="text-foreground/60 text-sm">Ngày Nhận Phòng</p>
                    <p className="text-foreground font-medium">
                      {formData.checkIn ? new Date(formData.checkIn).toLocaleDateString("vi-VN") : "Chưa chọn"}
                    </p>
                  </div>

                  {/* Check-out Date */}
                  <div>
                    <p className="text-foreground/60 text-sm">Ngày Trả Phòng</p>
                    <p className="text-foreground font-medium">
                      {formData.checkOut ? new Date(formData.checkOut).toLocaleDateString("vi-VN") : "Chưa chọn"}
                    </p>
                  </div>

                  {/* Number of Nights */}
                  <div>
                    <p className="text-foreground/60 text-sm">Số Đêm</p>
                    <p className="text-foreground font-medium">{calculatedDays > 0 ? calculatedDays : "0"} đêm</p>
                  </div>

                  {/* Number of Guests */}
                  <div>
                    <p className="text-foreground/60 text-sm">Số Khách</p>
                    <p className="text-foreground font-medium">{formData.guests} khách</p>
                  </div>
                </div>

                {/* Pricing Breakdown */}
                <div className="border-t border-border pt-6 space-y-3 mb-6">
                  <div className="flex justify-between text-foreground/70">
                    <span>Giá mỗi đêm:</span>
                    <span className="font-medium">{roomPrices[formData.roomType].toLocaleString("vi-VN")} VNĐ</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Số đêm:</span>
                    <span className="font-medium">{calculatedDays}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between text-foreground font-medium text-lg">
                    <span>Tổng Cộng:</span>
                    <span className="text-accent">{totalPrice.toLocaleString("vi-VN")} VNĐ</span>
                  </div>
                </div>

                {/* Info */}
                <div className="bg-primary/5 rounded-sm p-4 text-sm text-foreground/70">
                  <p>Giá bao gồm thuế và phí dịch vụ. Không có phí hủy trong vòng 48 giờ trước khi nhận phòng.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
