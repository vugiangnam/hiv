'use client';

import { ChatbotWidget } from '@/components/chatbot-widget';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Shield, Users, FileText, Phone, Mail, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">Chuyên viên tư vấn HIV</span>
          </div>
          <div className="hidden md:flex gap-8">
            <Link href="#services" className="text-foreground hover:text-primary transition-colors">
              Dịch vụ
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition-colors">
              Về chúng tôi
            </Link>
            <Link href="#resources" className="text-foreground hover:text-primary transition-colors">
              Tài nguyên
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition-colors">
              Liên hệ
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
              Phòng ngừa HIV, <span className="text-primary">Chăm sóc và Hỗ trợ</span>
            </h1>
            <p className="text-lg text-foreground/80 leading-relaxed text-pretty">
              Trung tâm hướng dẫn HIV hàng đầu cung cấp các dịch vụ toàn diện, bí mật và hỗ trợ cho cộng đồng. Chúng tôi cam kết giáo dục, phòng ngừa và chăm sóc chất lượng cao.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Đặt lịch tư vấn
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors">
                Tìm hiểu thêm
              </button>
            </div>
          </div>
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/hero-hiv-prevention.jpg"
              alt="HIV Prevention Center"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Dịch vụ của chúng tôi</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
              Chúng tôi cung cấp một loạt dịch vụ toàn diện để giúp bạn phòng ngừa, xét nghiệm và quản lý HIV
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1: Testing */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-testing.jpg"
                  alt="Xét nghiệm HIV"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Xét nghiệm HIV</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Xét nghiệm nhanh, chính xác và bí mật. Kết quả trong vòng 24 giờ với tỷ lệ chính xác 99%.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Xét nghiệm máu toàn diện</li>
                  <li>✓ Xét nghiệm nhanh</li>
                  <li>✓ Hỗ trợ tư vấn trước/sau xét nghiệm</li>
                </ul>
              </div>
            </div>

            {/* Service 2: Education */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-prevention-education.jpg"
                  alt="Giáo dục phòng ngừa"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Giáo dục Phòng ngừa</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Các chương trình giáo dục toàn diện về phòng ngừa HIV, an toàn tình dục và sức khỏe sinh sản.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Workshop cộng đồng</li>
                  <li>✓ Tài liệu giáo dục</li>
                  <li>✓ Tư vấn nhóm</li>
                </ul>
              </div>
            </div>

            {/* Service 3: Counseling */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-counseling.jpg"
                  alt="Tư vấn HIV"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Heart className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Tư vấn & Hỗ trợ</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Tư vấn bí mật một-một-một với các chuyên gia có kinh nghiệm để hỗ trợ tình cảm và sức khỏe tâm thần.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Tư vấn cá nhân</li>
                  <li>✓ Hỗ trợ tâm lý</li>
                  <li>✓ Bí mật được đảm bảo</li>
                </ul>
              </div>
            </div>

            {/* Service 4: Treatment */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-treatment.jpg"
                  alt="Điều trị HIV"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Điều trị & Quản lý</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Chương trình điều trị toàn diện với các loại thuốc mới nhất và giám sát sức khỏe liên tục.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Liệu pháp chống retroviral</li>
                  <li>✓ Giám sát thường xuyên</li>
                  <li>✓ Quản lý tác dụng phụ</li>
                </ul>
              </div>
            </div>

            {/* Service 5: PrEP */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-prevention-education.jpg"
                  alt="PrEP Program"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Chương trình PrEP</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Phòng ngừa trước phơi nhiễm - công nghệ phòng ngừa HIV hàng đầu cho những người có nguy cơ cao.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Tư vấn PrEP</li>
                  <li>✓ Đánh giá suitability</li>
                  <li>✓ Giám sát thường xuyên</li>
                </ul>
              </div>
            </div>

            {/* Service 6: Community Support */}
            <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 bg-white border border-border hover:border-primary/30">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src="/hiv-community.jpg"
                  alt="Hỗ trợ cộng đồng"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold text-foreground">Hỗ trợ Cộng đồng</h3>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  Các nhóm hỗ trợ cộng đồng, sự kiện giáo dục và tài nguyên cho các cá nhân sống với HIV.
                </p>
                <ul className="space-y-2 text-sm text-foreground/60">
                  <li>✓ Nhóm hỗ trợ</li>
                  <li>✓ Sự kiện cộng đồng</li>
                  <li>✓ Tài nguyên kết nối</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/hiv-community.jpg"
              alt="Về chúng tôi"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-foreground text-balance">Về Trung tâm của chúng tôi</h2>
            <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
              Chúng tôi là một tổ chức y tế hàng đầu được cấp phép cam kitted cung cấp các dịch vụ HIV toàn diện, bí mật và không phân biệt.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
              Với hơn 15 năm kinh nghiệm, đội ngũ chuyên gia của chúng tôi bao gồm các bác sĩ, y tá, tư vấn viên và các nhân viên hỗ trợ xã hội, tất cả đều được đào tạo trong dịch vụ HIV.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Bí mật & Ngang hàng</h3>
                  <p className="text-foreground/70">Tất cả dịch vụ được cung cấp với bảo mật hoàn toàn.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Chăm sóc Tôn trọng</h3>
                  <p className="text-foreground/70">Chúng tôi tôn trọng sự đa dạng và đưa ra xét xử để điều trị.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Hỗ trợ Cộng đồng</h3>
                  <p className="text-foreground/70">Chúng tôi được cam kết phục vụ cộng đồng có nguy cơ cao.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Tài nguyên Giáo dục</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
              Truy cập các tài liệu và thông tin quan trọng về phòng ngừa, xét nghiệm và điều trị HIV
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl bg-white border border-border hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
              <h3 className="text-xl font-bold text-foreground mb-3">Hướng dẫn Phòng ngừa HIV</h3>
              <p className="text-foreground/70 mb-4">
                Tìm hiểu các phương pháp hiệu quả để giảm nguy cơ nhiễm HIV bao gồm quan hệ tình dục an toàn, kiểm tra sức khỏe định kỳ.
              </p>
              <button className="text-primary font-semibold hover:underline">Đọc thêm →</button>
            </div>

            <div className="p-8 rounded-xl bg-white border border-border hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
              <h3 className="text-xl font-bold text-foreground mb-3">Hiểu biết về PrEP</h3>
              <p className="text-foreground/70 mb-4">
                Tìm hiểu cách Phòng ngừa trước phơi nhiễm hoạt động, ai nên xem xét nó, và cách lấy được nó.
              </p>
              <button className="text-primary font-semibold hover:underline">Đọc thêm →</button>
            </div>

            <div className="p-8 rounded-xl bg-white border border-border hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
              <h3 className="text-xl font-bold text-foreground mb-3">Sống với HIV</h3>
              <p className="text-foreground/70 mb-4">
                Hỗ trợ và tài nguyên cho những người sống với HIV, bao gồm quản lý điều trị, sức khỏe tâm thần và công việc.
              </p>
              <button className="text-primary font-semibold hover:underline">Đọc thêm →</button>
            </div>

            <div className="p-8 rounded-xl bg-white border border-border hover:border-primary/30 transition-colors shadow-sm hover:shadow-md">
              <h3 className="text-xl font-bold text-foreground mb-3">Câu hỏi thường gặp</h3>
              <p className="text-foreground/70 mb-4">
                Câu trả lời cho các câu hỏi phổ biến về HIV, xét nghiệm, điều trị và hỗ trợ cộng đồng.
              </p>
              <button className="text-primary font-semibold hover:underline">Đọc thêm →</button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Liên hệ với chúng tôi</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-pretty">
              Chúng tôi đây để giúp đỡ. Hãy liên hệ với chúng tôi bất kỳ lúc nào với câu hỏi hoặc lo lắng
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center p-8 bg-white rounded-xl border border-border shadow-sm">
              <Phone className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Điện thoại</h3>
              <p className="text-foreground/70 mb-3">Gọi cho chúng tôi vào giờ làm việc</p>
              <a href="tel:+84123456789" className="text-primary font-semibold hover:underline">
                +84 123 456 789
              </a>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white rounded-xl border border-border shadow-sm">
              <Mail className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Email</h3>
              <p className="text-foreground/70 mb-3">Gửi cho chúng tôi bất cứ lúc nào</p>
              <a href="mailto:contact@hivguide.vn" className="text-primary font-semibold hover:underline">
                contact@hivguide.vn
              </a>
            </div>

            <div className="flex flex-col items-center text-center p-8 bg-white rounded-xl border border-border shadow-sm">
              <MapPin className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Địa chỉ</h3>
              <p className="text-foreground/70">
                123 Đường Sức khỏe<br />
                Hà Nội, Việt Nam
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-6 h-6 text-primary" />
                <span className="font-bold text-foreground">Chuyên viên tư vấn HIV</span>
              </div>
              <p className="text-sm text-foreground/70">
                Cam kết cung cấp dịch vụ HIV toàn diện, bí mật và tôn trọng.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Dịch vụ</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary">Xét nghiệm HIV</a></li>
                <li><a href="#" className="hover:text-primary">Tư vấn</a></li>
                <li><a href="#" className="hover:text-primary">Điều trị</a></li>
                <li><a href="#" className="hover:text-primary">Chương trình PrEP</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Công ty</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary">Về chúng tôi</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#" className="hover:text-primary">Tuyển dụng</a></li>
                <li><a href="#" className="hover:text-primary">Liên hệ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Pháp lý</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li><a href="#" className="hover:text-primary">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:text-primary">Điều khoản dịch vụ</a></li>
                <li><a href="#" className="hover:text-primary">Báo cáo Công ty</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-foreground/60">
              © 2024 Chuyên viên tư vấn HIV. Bản quyền được bảo vệ.
            </p>
            <div className="flex gap-6 text-sm text-foreground/60">
              <a href="#" className="hover:text-primary">Facebook</a>
              <a href="#" className="hover:text-primary">Twitter</a>
              <a href="#" className="hover:text-primary">Instagram</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Chatbot Widget */}
      <ChatbotWidget />
    </>
  );
}
