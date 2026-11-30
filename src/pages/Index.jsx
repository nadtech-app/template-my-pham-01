
export default function Index() {
  return (
    <>
      <header className="hd">
      <div className="container">
        <a className="logo" href="index.html">
          <img className="logo-img" src="assets/logo.png" alt="" />
        </a>
        <nav className="hd-menu" id="mainNav">
          <a href="index.html" className="on">
            {"Trang chủ"}
          </a>
          <div className="mega-wrap">
            <a href="san-pham.html">
              {"Cửa hàng ▾"}
            </a>
            <div className="mega">
              <div>
                <h5>
                  {"Danh mục"}
                </h5>
                <a href="san-pham.html">
                  {"Chăm sóc da"}
                </a>
                <a href="san-pham.html">
                  {"Trang điểm"}
                </a>
                <a href="san-pham.html">
                  {"Nước hoa"}
                </a>
                <a href="san-pham.html">
                  {"Chăm sóc tóc"}
                </a>
                <a href="san-pham.html">
                  {"Chăm sóc cơ thể"}
                </a>
              </div>
              <div>
                <h5>
                  {"Bộ sưu tập"}
                </h5>
                <a href="san-pham.html">
                  {"Forever Beautiful"}
                </a>
                <a href="san-pham.html">
                  {"Pink Queen"}
                </a>
                <a href="san-pham.html">
                  {"Sắc Hoa Anh Đào"}
                </a>
                <a href="chi-tiet.html">
                  {"Sản phẩm có video"}
                </a>
              </div>
              <div className="feat">
                <img alt="Bán chạy: Serum Hoa Anh Đào" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=70" loading="eager" fetchpriority="high" decoding="async" width="1200" height="675" />
                <b>
                  {"Bán chạy: Serum Hoa Anh Đào"}
                </b>
                <a href="chi-tiet.html">
                  {"Xem & nghe video →"}
                </a>
              </div>
            </div>
          </div>
          <a href="chi-tiet.html" className="">
            {"Chi tiết sản phẩm"}
          </a>
          <a href="gioi-thieu.html" className="">
            {"Giới thiệu"}
          </a>
          <a href="lien-he.html" className="">
            {"Liên hệ"}
          </a>
        </nav>
        <div className="hd-tools">
          <form className="hd-search" action="san-pham.html" method="get" role="search">
            <label className="sr-only" htmlFor="hdq">
              {"Tìm sản phẩm"}
            </label>
            <input id="hdq" name="q" type="search" list="hd-suggest" placeholder="Tìm serum, son, nước hoa..." aria-label="Tìm sản phẩm" />
            <datalist id="hd-suggest">
              <option value="Serum Hoa Anh Đào" />
              <option value="Kem Dưỡng Ẩm Collagen" />
              <option value="Son Môi Lì Sắc Mộc 04" />
              <option value="Nước Hoa Hương Mẫu Đơn" />
              <option value="Bộ Pink Queen Mini" />
            </datalist>
            <button type="submit" aria-label="Tìm kiếm">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.8-3.8" />
              </svg>
            </button>
          </form>
          <a className="hd-ic" href="san-pham.html" aria-label="Danh sách yêu thích">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
            </svg>
            <span className="hd-badge">
              {"3"}
            </span>
          </a>
          <a className="hd-ic" href="lien-he.html" aria-label="Tài khoản của tôi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="8" r="3.6" />
              <path d="M5 20c1.2-3.4 3.9-5 7-5s5.8 1.6 7 5" />
            </svg>
          </a>
          <button className="hd-ic" type="button" onClick={function (event) { openCart() }} aria-label="Mở giỏ hàng">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="20" r="1.6" />
              <circle cx="17" cy="20" r="1.6" />
              <path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6" />
            </svg>
          </button>
        </div>
        <button className="burger" id="burger">
          {"☰"}
        </button>
      </div>
    </header>
      <section className="l6-hero" id="heroSlider" aria-label="Bộ sưu tập Sắc Mộc">
      <div className="l6-slides">
        <article className="l6-slide on" style={{"backgroundImage": "url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1600&q=70')"}}>
          <div className="l6-slide-in">
            <span className="l6-eyebrow">
              {"Bộ sưu tập mới"}
            </span>
            <h1>
              {"Sắc Hoa Anh Đào"}
            </h1>
            <p className="l6-desc">
              {"Dòng dưỡng sáng từ hoa anh đào Yoshino và trà xanh, công bố bảng thành phần của từng lô sản xuất."}
            </p>
            <a className="btn" href="san-pham.html">
              {"Khám phá bộ sưu tập"}
            </a>
          </div>
        </article>
        <article className="l6-slide" style={{"backgroundImage": "url('https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1600&q=70')"}}>
          <div className="l6-slide-in">
            <span className="l6-eyebrow">
              {"Bộ sưu tập nổi bật"}
            </span>
            <p className="l6-stitle">
              {"Pink Queen"}
            </p>
            <p className="l6-desc">
              {"Bộ chăm sóc tập trung vào nếp nhăn và làn da xỉn màu, kết hợp retinol, collagen và peptide."}
            </p>
            <a className="btn" href="san-pham.html">
              {"Xem Pink Queen"}
            </a>
          </div>
        </article>
        <article className="l6-slide" style={{"backgroundImage": "url('https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1600&q=70')"}}>
          <div className="l6-slide-in">
            <span className="l6-eyebrow">
              {"Bài viết mới"}
            </span>
            <p className="l6-stitle">
              {"Da Khỏe Đẹp"}
            </p>
            <p className="l6-desc">
              {"Câu chuyện về chuẩn mực vẻ đẹp đa dạng và hành trình chăm sóc da khỏe từ bên trong của Sắc Mộc."}
            </p>
            <a className="btn" href="chi-tiet.html">
              {"Đọc bài viết"}
            </a>
          </div>
        </article>
      </div>
      <div className="l6-hnav">
        <div className="l6-hnav-in">
          <button className="l6-arrow" type="button" data-hdir="-1" aria-label="Slide trước">
            {"‹"}
          </button>
          <div className="l6-dots">
            <button type="button" className="on" data-hslide="0" aria-label="Đến slide 1" />
            <button type="button" data-hslide="1" aria-label="Đến slide 2" />
            <button type="button" data-hslide="2" aria-label="Đến slide 3" />
          </div>
          <button className="l6-arrow" type="button" data-hdir="1" aria-label="Slide sau">
            {"›"}
          </button>
        </div>
      </div>
    </section>
      <section style={{"background": "var(--surface)"}}>
      <div className="container">
        <div className="grid" style={{"gridTemplateColumns": "repeat(auto-fit,minmax(220px,1fr))"}}>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7h11v9H3z" />
                  <path d="M14 10h4l3 3v3h-7z" />
                  <circle cx="7" cy="18" r="1.7" />
                  <circle cx="17" cy="18" r="1.7" />
                </svg>
                {" Miễn phí giao hàng"}
              </h3>
              <p>
                {"Miễn phí vận chuyển cho mọi đơn hàng, không yêu cầu giá trị tối thiểu."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.3 0-2.6-.3-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8z" />
                </svg>
                {" Tư vấn trực tuyến trong giờ mở cửa"}
              </h3>
              <p>
                {"Đội ngũ tư vấn da liễu trực tuyến sẵn sàng giải đáp mọi thắc mắc."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 14L4 9l5-5" />
                  <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
                </svg>
                {" Hoàn tiền 100%"}
              </h3>
              <p>
                {"Đổi trả trong 30 ngày, hoàn tiền đầy đủ nếu sản phẩm không phù hợp."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 20A7 7 0 0 1 4 13c0-4.5 3.5-8.5 9-9 2.8-.3 5 0 7 0 0 2-.5 4.8-1.2 7-1.2 3.8-4.3 7-8 7z" />
                  <path d="M4 21c3.5-4 7-7.5 11.5-9.5" />
                </svg>
                {" 100% sinh thái"}
              </h3>
              <p>
                {"Bao bì tái chế và thành phần có nguồn gốc thực vật được kiểm chứng."}
              </p>
            </div>
          </div>
        </div>
        <div className="grid l6-svc-desc">
          <div className="card">
            <div className="b">
              <h3>
                {"Giao hàng và đổi trả rõ ràng"}
              </h3>
              <p>
                {"Mọi đơn hàng đều được miễn phí vận chuyển trên toàn quốc. Nếu sản phẩm không phù hợp với làn da, bạn đổi trả trong 30 ngày và được hoàn tiền 100% theo chính sách của Sắc Mộc."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                {"Tư vấn đúng làn da"}
              </h3>
              <p>
                {"Đội ngũ tư vấn trực tuyến trong giờ mở cửa và dịch vụ soi da miễn phí tại cửa hàng Nguyễn Huệ giúp bạn chọn đúng sản phẩm trước khi mua, tránh mua theo cảm tính."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                {"Thành phần công bố từng lô"}
              </h3>
              <p>
                {"Mỗi lô sản phẩm đều qua kiểm nghiệm và công bố đầy đủ bảng thành phần. Bao bì tái chế và chiết xuất thực vật có nguồn gốc được kiểm chứng là cam kết lâu dài của hãng."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
      <div className="l6-marquee" aria-label="Danh mục và thương hiệu">
      <div className="l6-mq-track">
        <span>
          {"Chăm sóc da • Trang điểm • Nước hoa • Chăm sóc tóc • Chăm sóc cơ thể • Sắc Mộc • Paris Beauté • Seoul Glow • Milano • Natura • Herbarium • "}
        </span>
        <span aria-hidden="true">
          {"Chăm sóc da • Trang điểm • Nước hoa • Chăm sóc tóc • Chăm sóc cơ thể • Sắc Mộc • Paris Beauté • Seoul Glow • Milano • Natura • Herbarium • "}
        </span>
      </div>
    </div>
      <div className="container">
      <div className="sec-t">
        <h2>
          {"Sản phẩm theo nhu cầu"}
        </h2>
        <a href="san-pham.html">
          {"Tất cả sản phẩm →"}
        </a>
      </div>
      <div className="l6-tabs" role="tablist" aria-label="Nhóm sản phẩm">
        <button className="l6-tab on" type="button" role="tab" aria-selected="true" data-tab="0">
          {"Chăm sóc da"}
        </button>
        <button className="l6-tab" type="button" role="tab" aria-selected="false" data-tab="1">
          {"Trang điểm"}
        </button>
        <button className="l6-tab" type="button" role="tab" aria-selected="false" data-tab="2">
          {"Nước hoa"}
        </button>
      </div>
      <div className="l6-panel-t on" data-panel="0">
        <div className="grid">
          <article className="card">
            <span className="sale-badge">
              {"-15%"}
            </span>
            <img alt="Serum Hoa Anh Đào 30ml" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <p className="ds-cap">
                {"Serum Hoa Anh Đào 30ml, 689.000₫"}
              </p>
              <span className="badge">
                {"Chăm sóc da"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-1">
                  {"Serum Hoa Anh Đào 30ml"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★★ 4,9 "}
                <small>
                  {"(214) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"689.000₫"}
                <span className="price-old">
                  {"810.000₫"}
                </span>
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Serum Hoa Anh Đào 30ml',689000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Serum Hoa Anh Đào 30ml','Serum dưỡng sáng chiết xuất hoa anh đào và niacinamide 5%. Trang chi tiết có video quy trình chiết xuất.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
          <article className="card">
            <img alt="Kem Dưỡng Ẩm Collagen" src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Chăm sóc da"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-2">
                  {"Kem Dưỡng Ẩm Collagen"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★★ 4,8 "}
                <small>
                  {"(167) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"549.000₫"}
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Kem Dưỡng Ẩm Collagen',549000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Kem Dưỡng Ẩm Collagen','Kem dưỡng phục hồi hàng rào ẩm với collagen thủy phân và ceramide.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
          <article className="card">
            <img alt="Bộ Pink Queen Mini" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Chăm sóc da"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-9">
                  {"Bộ Pink Queen Mini"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★★ 4,9 "}
                <small>
                  {"(64) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"899.000₫"}
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Bộ Pink Queen Mini',899000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Bộ Pink Queen Mini','Bộ sản phẩm mini thuộc dòng Pink Queen, tiện mang theo khi đi xa.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
        </div>
      </div>
      <div className="l6-panel-t" data-panel="1">
        <div className="grid">
          <article className="card">
            <img alt="Son Môi Lì Sắc Mộc 04" src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Trang điểm"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-4">
                  {"Son Môi Lì Sắc Mộc 04"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★☆ 4,7 "}
                <small>
                  {"(302) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"289.000₫"}
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Son Môi Lì Sắc Mộc 04',289000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Son Môi Lì Sắc Mộc 04','Son lì mịn như nhung, màu đỏ gạch hợp mọi tông da, bền màu 8 giờ.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
          <article className="card">
            <span className="sale-badge">
              {"-10%"}
            </span>
            <img alt="Phấn Nền Kiềm Dầu SPF30" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Trang điểm"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-5">
                  {"Phấn Nền Kiềm Dầu SPF30"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★☆ 4,6 "}
                <small>
                  {"(156) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"341.000₫"}
                <span className="price-old">
                  {"379.000₫"}
                </span>
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Phấn Nền Kiềm Dầu SPF30',341000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Phấn Nền Kiềm Dầu SPF30','Phấn nền kiềm dầu có SPF30, lớp nền mỏng nhẹ và bền màu cả ngày.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
        </div>
      </div>
      <div className="l6-panel-t" data-panel="2">
        <div className="grid">
          <article className="card">
            <img alt="Nước Hoa Hương Mẫu Đơn 50ml" src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Nước hoa"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-6">
                  {"Nước Hoa Hương Mẫu Đơn 50ml"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★★ 4,9 "}
                <small>
                  {"(98) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"1.290.000₫"}
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Nước Hoa Hương Mẫu Đơn 50ml',1290000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Nước Hoa Hương Mẫu Đơn 50ml','Hương hoa mẫu đơn và xạ hương trắng, lưu hương 6 đến 8 giờ.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
          <article className="card">
            <img alt="Nước Hoa Cam Bergamot 50ml" src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
            <div className="b">
              <span className="badge">
                {"Nước hoa"}
              </span>
              <h3>
                <a href="chi-tiet.html#muc-7">
                  {"Nước Hoa Cam Bergamot 50ml"}
                </a>
              </h3>
              <div className="rate">
                {"★★★★★ 4,8 "}
                <small>
                  {"(76) đánh giá"}
                </small>
              </div>
              <div className="price">
                {"1.190.000₫"}
              </div>
              <p>
                <button className="btn" onClick={function (event) { addCart('Nước Hoa Cam Bergamot 50ml',1190000) }}>
                  {"Thêm giỏ"}
                </button>
                {" "}
                <button className="btn ghost" onClick={function (event) { quickView('Nước Hoa Cam Bergamot 50ml','Hương cam bergamot tươi mát và thanh lịch, dung tích 50 ml.') }}>
                  {"Xem nhanh"}
                </button>
              </p>
            </div>
          </article>
        </div>
      </div>
      <div className="sec-t">
        <h2>
          {"Bộ sưu tập"}
        </h2>
        <a href="san-pham.html">
          {"Tất cả bộ sưu tập →"}
        </a>
      </div>
      <div className="panel" style={{"marginTop": "26px"}}>
        <div className="hero-grid">
          <div>
            <span className="badge">
              {"Bộ sưu tập mới"}
            </span>
            <h3 style={{"fontSize": "30px", "margin": "8px 0"}}>
              {"Pink Queen, chống lại dấu hiệu tuổi tác"}
            </h3>
            <p>
              {"Bộ sưu tập tập trung vào nếp nhăn, vết chân chim và làn da xỉn màu: serum retinol kết hợp axit hyaluronic, kem dưỡng giàu collagen, peptide, kem mắt caffeine và vitamin C, cùng tẩy tế bào chết dịu nhẹ."}
            </p>
            <p style={{"marginTop": "10px"}}>
              <a className="btn" href="san-pham.html">
                {"Khám phá Pink Queen"}
              </a>
            </p>
          </div>
          <img alt="Pink Queen, chống lại dấu hiệu tuổi tác" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=70" style={{"borderRadius": "10px", "width": "100%"}} loading="lazy" decoding="async" width="800" height="600" />
        </div>
      </div>
      <div className="promo-grid">
        <div className="promo-card">
          <img alt="Bộ sưu tập Sắc Hoa Anh Đào" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <div className="pc">
            <span className="badge">
              {"Bộ sưu tập mới"}
            </span>
            <h3>
              <a href="san-pham.html">
                {"Sắc Hoa Anh Đào"}
              </a>
            </h3>
            <p>
              {"Dưỡng sáng và cấp ẩm từ hoa anh đào Yoshino, dòng sản phẩm làm nên tên tuổi của Sắc Mộc."}
            </p>
          </div>
        </div>
        <div className="promo-card">
          <img alt="Bài viết Đẹp từ thiên nhiên của Sắc Mộc" src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <div className="pc">
            <span className="badge">
              {"Bài viết"}
            </span>
            <h3>
              <a href="chi-tiet.html">
                {"Đẹp Từ Thiên Nhiên"}
              </a>
            </h3>
            <p>
              {"Trang điểm tối giản cho làn da khỏe từ bên trong, đọc bài viết mới nhất của Sắc Mộc."}
            </p>
          </div>
        </div>
      </div>
      <div className="sec-t">
        <h2>
          {"Về Sắc Mộc"}
        </h2>
        <a href="gioi-thieu.html">
          {"Câu chuyện thương hiệu →"}
        </a>
      </div>
      <div className="hero-grid l6-about">
        <div>
          <p>
            <b>
              {"Sứ mệnh của Sắc Mộc"}
            </b>
            {" là mang mỹ phẩm thiên nhiên Việt đến gần hơn với mọi gia đình: sản phẩm hiệu quả, giá hợp lý và thông tin minh bạch, để việc chăm sóc da mỗi ngày trở thành một thói quen dễ dàng và an tâm."}
          </p>
          <p>
            <b>
              {"Thành phần tự nhiên, không thử nghiệm trên động vật:"}
            </b>
            {" chiết xuất hoa anh đào, trà xanh và tảo biển được kiểm chứng nguồn gốc, công thức không paraben và không cồn khô, toàn bộ quy trình sản xuất không thử nghiệm trên động vật ở bất kỳ khâu nào."}
          </p>
          <p>
            <b>
              {"Tôn vinh sự đa dạng:"}
            </b>
            {" Sắc Mộc phát triển bảng màu và công thức cho nhiều tông da, nhiều độ tuổi khác nhau, vì chuẩn mực của vẻ đẹp thuộc về mỗi người, không thuộc về một khuôn mẫu duy nhất."}
          </p>
          <p style={{"marginTop": "12px"}}>
            <a className="btn" href="gioi-thieu.html">
              {"Tìm hiểu thêm về Sắc Mộc"}
            </a>
          </p>
        </div>
        <figure className="ds-fig">
          <img alt="Không gian cửa hàng Sắc Mộc tại Nguyễn Huệ, Quận 1" src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <figcaption className="ds-cap">
            {"Không gian trải nghiệm và soi da miễn phí tại cửa hàng Sắc Mộc, Nguyễn Huệ, Quận 1"}
          </figcaption>
        </figure>
      </div>
      <div className="sec-t">
        <h2>
          {"Khách hàng nói gì"}
        </h2>
      </div>
      <div className="testi-grid">
        <div className="testi">
          <div className="stars">
            {"★★★★★"}
          </div>
          <p>
            {"“Tôi mê sản phẩm của Sắc Mộc! Chất lượng đúng như mô tả mà giá rất hợp lý, từ serum đến son môi chưa món nào làm tôi thất vọng.”"}
          </p>
          <b>
            {"Chị Nguyễn Hải Yến"}
          </b>
          <small>
            {"Khách hàng thân thiết, Hà Nội"}
          </small>
        </div>
        <div className="testi">
          <div className="stars">
            {"★★★★★"}
          </div>
          <p>
            {"“Tìm kem nền hợp da suốt nhiều năm, đến Sắc Mộc mới thấy hợp da thật sự: mỏng, tệp da, không bí.”"}
          </p>
          <b>
            {"Chị Trần Mai Anh"}
          </b>
          <small>
            {"Chuyên viên trang điểm, TP.HCM"}
          </small>
        </div>
        <div className="testi">
          <div className="stars">
            {"★★★★★"}
          </div>
          <p>
            {"“Tôi chọn Sắc Mộc vì cam kết thành phần thiên nhiên và không thử nghiệm trên động vật, đúng giá trị tôi theo đuổi.”"}
          </p>
          <b>
            {"Chị Phạm Thu Hằng"}
          </b>
          <small>
            {"Chủ spa, Đà Nẵng"}
          </small>
        </div>
      </div>
      <div className="grid l6-values">
        <div className="card">
          <div className="b">
            <span className="v-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 20A7 7 0 0 1 4 13c0-4.5 3.5-8.5 9-9 2.8-.3 5 0 7 0 0 2-.5 4.8-1.2 7-1.2 3.8-4.3 7-8 7z" />
                <path d="M4 21c3.5-4 7-7.5 11.5-9.5" />
              </svg>
            </span>
            <h3>
              {"100% Thiên Nhiên"}
            </h3>
            <p>
              {"Chiết xuất thực vật có chứng nhận nguồn gốc, không paraben, không thử nghiệm trên động vật ở mọi khâu sản xuất."}
            </p>
          </div>
        </div>
        <div className="card">
          <div className="b">
            <span className="v-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="9" r="5.5" />
                <path d="M8.8 13.5L7 21l5-2.6L17 21l-1.8-7.5" />
              </svg>
            </span>
            <h3>
              {"Chất Lượng Hàng Đầu"}
            </h3>
            <p>
              {"Kiểm nghiệm da liễu độc lập và kiểm tra từng lô trước khi xuất xưởng, bảng thành phần công bố đầy đủ."}
            </p>
          </div>
        </div>
        <div className="card">
          <div className="b">
            <span className="v-ic">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 14L4 9l5-5" />
                <path d="M4 9h10a6 6 0 0 1 0 12h-3" />
              </svg>
            </span>
            <h3>
              {"Hoàn Lại 10%"}
            </h3>
            <p>
              {"Đơn hàng từ 3.000.000₫ được tặng thêm voucher 10% cho lần mua tiếp theo, áp dụng cùng chính sách đổi trả 30 ngày."}
            </p>
          </div>
        </div>
      </div>
      <div className="news-band">
        <svg className="band-deco" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4.8c1.7 1.9 2.5 4 2.5 5.9 0 2.1-1 3.6-2.5 4.4-1.5-.8-2.5-2.3-2.5-4.4 0-1.9.8-4 2.5-5.9z" />
          <path d="M5 8.4c2.4.2 4.4 1.2 5.7 2.9.9 1.3 1 2.9.3 4.3-2-.1-3.7-1-4.9-2.5C5 11.6 4.6 10 5 8.4z" />
          <path d="M19 8.4c.4 1.6 0 3.2-1.1 4.7-1.2 1.5-2.9 2.4-4.9 2.5-.7-1.4-.6-3 .3-4.3 1.3-1.7 3.3-2.7 5.7-2.9z" />
          <path d="M3.8 18.8c2.7 1.2 5.4 1.8 8.2 1.8s5.5-.6 8.2-1.8" />
        </svg>
        <div className="nb-copy">
          <h3>
            {"Đăng ký nhận tin, ưu đãi và kiến thức chăm sóc da mỗi tuần"}
          </h3>
          <p className="nb-sub">
            {"Ưu đãi thành viên và kiến thức chăm sóc da chọn lọc gửi mỗi tuần, không spam, hủy đăng ký bất cứ lúc nào."}
          </p>
        </div>
        <form data-demo="">
          <input aria-label="Nhập email của bạn" type="email" required placeholder="Nhập email của bạn" />
          <button type="submit">
            {"Đăng ký"}
          </button>
          <span className="form-ok" style={{"background": "var(--primary-dark)", "color": "#fff", "fontWeight": "700"}}>
            {"Đã đăng ký thành công!"}
          </span>
        </form>
      </div>
      <div className="sec-t">
        <h2>
          {"Tin tức làm đẹp"}
        </h2>
      </div>
      <div className="grid">
        <article className="card">
          <img alt="Xu hướng làm đẹp 2027: da khỏe thay vì da trắng" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <div className="b">
            <p>
              {"15/11/2026 · Xu hướng"}
            </p>
            <h3>
              <a href="chi-tiet.html">
                {"Xu hướng làm đẹp 2027: da khỏe thay vì da trắng"}
              </a>
            </h3>
            <p>
              {"Ngành làm đẹp đang dịch chuyển: giảm tác động môi trường và ưu tiên hàng rào bảo vệ da."}
            </p>
          </div>
        </article>
        <article className="card">
          <img alt="Đọc video: quy trình chiết xuất hoa anh đào của Sắc Mộc" src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <div className="b">
            <p>
              {"02/11/2026 · Hướng dẫn"}
            </p>
            <h3>
              <a href="chi-tiet.html">
                {"Đọc video: quy trình chiết xuất hoa anh đào của Sắc Mộc"}
              </a>
            </h3>
            <p>
              {"Video hậu trường tại phòng lab, cách chúng tôi giữ lại hoạt chất trong từng cánh hoa."}
            </p>
          </div>
        </article>
        <article className="card">
          <img alt="Vẻ đẹp đa dạng: khi chuẩn mực thuộc về mỗi người" src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
          <div className="b">
            <p>
              {"20/10/2026 · Câu chuyện"}
            </p>
            <h3>
              <a href="chi-tiet.html">
                {"Vẻ đẹp đa dạng: khi chuẩn mực thuộc về mỗi người"}
              </a>
            </h3>
            <p>
              {"Sắc Mộc và chiến dịch tôn vinh mọi tông da, mọi độ tuổi trong quảng cáo làm đẹp."}
            </p>
          </div>
        </article>
      </div>
      <div className="brands-row">
        <span className="plogo plogo--v0">
          <span className="pl-ic">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <circle cx="20" cy="20" r="15" />
              <text x="20" y="25" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor" stroke="none">
                {"PB"}
              </text>
            </svg>
          </span>
          <span className="plogo-name">
            {"PARIS BEAUTÉ"}
          </span>
        </span>
        <span className="plogo plogo--v1">
          <span className="pl-ic">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="4" width="32" height="32" rx="3" />
              <rect x="9.5" y="9.5" width="21" height="21" rx="2" />
              <text x="20" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" stroke="none">
                {"SG"}
              </text>
            </svg>
          </span>
          <span className="plogo-name">
            {"SEOUL GLOW"}
          </span>
        </span>
        <span className="plogo plogo--v2">
          <span className="pl-ic">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 4.5 35.5 20 20 35.5 4.5 20z" />
              <text x="20" y="25" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor" stroke="none">
                {"MI"}
              </text>
            </svg>
          </span>
          <span className="plogo-name">
            {"MILANO"}
          </span>
        </span>
        <span className="plogo plogo--v3">
          <span className="pl-ic">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 35V21a14 14 0 0 1 28 0v14z" />
              <text x="20" y="25" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor" stroke="none">
                {"NA"}
              </text>
            </svg>
          </span>
          <span className="plogo-name">
            {"NATURA"}
          </span>
        </span>
        <span className="plogo plogo--v4">
          <span className="pl-ic">
            <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="4" width="32" height="32" rx="3" />
              <rect x="9.5" y="9.5" width="21" height="21" rx="2" />
              <text x="20" y="25" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" stroke="none">
                {"HE"}
              </text>
            </svg>
          </span>
          <span className="plogo-name">
            {"HERBARIUM"}
          </span>
        </span>
      </div>
    </div>
      <button className="cart-fab" onClick={function (event) { openCart() }}>
      <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="9" cy="20" r="1.6" />
        <circle cx="17" cy="20" r="1.6" />
        <path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6" />
      </svg>
      {" Giỏ ("}
      <span id="cartCount">
        {"0"}
      </span>
      {")"}
    </button>
      <div className="drawer" id="cartDrawer">
      <h3>
        {"Giỏ hàng"}
      </h3>
      <div id="cartItems">
        <p>
          {"Giỏ đang trống."}
        </p>
      </div>
      <p style={{"marginTop": "12px"}}>
        {"Tổng: "}
        <b id="cartTotal">
          {"0₫"}
        </b>
      </p>
      <form data-demo="">
        <p>
          <label>
            {"Họ tên"}
          </label>
          <input aria-label="Họ tên" required />
        </p>
        <p style={{"marginTop": "10px", "marginBottom": "12px"}}>
          <label>
            {"Số điện thoại"}
          </label>
          <input aria-label="Số điện thoại" required />
        </p>
        <button className="btn">
          {"Thanh toán"}
        </button>
        <p className="form-ok">
          {"Đã ghi nhận đơn hàng, Sắc Mộc sẽ liên hệ xác nhận."}
        </p>
      </form>
      <button className="btn" onClick={function (event) { closeCart() }}>
        {"Đóng"}
      </button>
    </div>
      <div className="modal" id="qvModal">
      <div className="box">
        <button className="x" onClick={function (event) { closeModal('qvModal') }}>
          {"✕"}
        </button>
        <h3 id="qvTitle" />
        <p id="qvDesc" style={{"margin": "8px 0 14px", "color": "var(--muted)"}} />
        <a className="btn" href="chi-tiet.html">
          {"Xem chi tiết & video"}
        </a>
      </div>
    </div>
      <footer>
      <div className="ft">
        <div>
          <div className="logo" style={{"color": "#fff"}}>
            <img loading="lazy" decoding="async" className="logo-img" src="assets/logo.png" alt="" />
          </div>
          <p style={{"marginTop": "10px", "fontSize": "13.5px"}}>
            {"Sắc Mộc (website demo do HeySoft dựng, nội dung mẫu, thương hiệu giả lập) · Liên hệ HeySoft: sales@heysoft.vn · 0979 584 728 / 0344 057 017 · 48 Street 13, Lakeview City, TP. Hồ Chí Minh."}
          </p>
        </div>
        <div>
          <h4>
            {"Khám phá"}
          </h4>
          <ul>
            <li>
              <a href="index.html">
                {"Trang chủ"}
              </a>
            </li>
            <li>
              <a href="san-pham.html">
                {"Cửa hàng"}
              </a>
            </li>
            <li>
              <a href="chi-tiet.html">
                {"Chi tiết sản phẩm"}
              </a>
            </li>
            <li>
              <a href="gioi-thieu.html">
                {"Giới thiệu"}
              </a>
            </li>
            <li>
              <a href="lien-he.html">
                {"Liên hệ"}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>
            {"Hỗ trợ"}
          </h4>
          <ul>
            <li>
              <a href="lien-he.html">
                {"Chính sách giao hàng"}
              </a>
            </li>
            <li>
              <a href="lien-he.html">
                {"Đổi trả 30 ngày, hoàn tiền 100%"}
              </a>
            </li>
            <li>
              <a href="lien-he.html">
                {"Đơn từ 3 triệu: tặng thêm voucher 10%"}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>
            {"Liên hệ"}
          </h4>
          <p style={{"fontSize": "13.5px"}}>
            {"48 Street 13, Lakeview City, TP. Hồ Chí Minh"}
            <br />
            {"Email: sales@heysoft.vn"}
            <br />
            {"Hotline: 0979 584 728"}
            <br />
            {"Thứ 2 đến Thứ 6: 10:00 đến 18:00"}
            <br />
            {"Thứ 7: 10:00 đến 14:00"}
          </p>
        </div>
      </div>
      <div className="fbot">
        {"© "}
        <span id="year">
          {"2026"}
        </span>
        {" SẮC MỘC."}
      </div>
    <p style={{ padding: "12px 16px", textAlign: "center", fontSize: 14 }}><a href="https://nadtech.app/">Design &amp; development by NAD</a> · <a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></p>
      </footer>
      <button className="sw-fab" onClick={function (event) { togglePanel() }}>
      <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="8.2" cy="10" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="12" cy="7.6" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="15.8" cy="10" r="1.15" fill="currentColor" stroke="none" />
        <circle cx="10" cy="15" r="1.15" fill="currentColor" stroke="none" />
      </svg>
      {" Đổi màu"}
    </button>
      <div className="sw-panel" id="swPanel">
      <h5>
        {"Đổi tông màu giao diện"}
      </h5>
      <p>
        {"Chọn tông màu hợp với thương hiệu của bạn: bấm vào một màu, toàn bộ trang đổi ngay, không cần tải lại."}
      </p>
      <div className="sw-row">
        <button className="sw-dot on" style={{"background": "#000000"}} onClick={function (event) { applyTone(0) }} aria-label="Mặc định gốc" />
        <button className="sw-dot" style={{"background": "#9E4F63"}} onClick={function (event) { applyTone(1) }} aria-label="Hồng đất" />
        <button className="sw-dot" style={{"background": "#2B2320"}} onClick={function (event) { applyTone(2) }} aria-label="Đen tối giản" />
        <button className="sw-dot" style={{"background": "#5F7050"}} onClick={function (event) { applyTone(3) }} aria-label="Xanh sage" />
        <button className="sw-dot" style={{"background": "#9A7B24"}} onClick={function (event) { applyTone(4) }} aria-label="Vàng champagne" />
      </div>
      <div className="sw-name" id="swName">
        {"Tông hiện tại: Mặc định gốc"}
      </div>
    </div>
    </>
  );
}
