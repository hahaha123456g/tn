import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-serif text-lg font-light mb-4 tracking-wide">ABC HOTEL</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Khách sạn 5 sao sang trọng với dịch vụ cao cấp và tiện nghi đẳng cấp thế giới.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-light mb-4 tracking-wide">Liên Kết</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link href="/rooms" className="hover:text-accent transition-colors">
                  Phòng
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">
                  Dịch Vụ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Liên Hệ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-light mb-4 tracking-wide">Liên Hệ</h4>
            <ul className="space-y-2 text-sm">
              <li>Điện thoại: +84 (0) 123 456 789</li>
              <li>Email: info@abchotel.com</li>
              <li>Địa chỉ: 123 Đường Lê Lợi, TP.HCM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-light mb-4 tracking-wide">Theo Dõi</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 Khách Sạn ABC. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
