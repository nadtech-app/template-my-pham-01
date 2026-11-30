
export default function SanPham() {
  return (
    <>
      <header className="hd">
      <div className="container">
        <a className="logo" href="index.html">
          <img className="logo-img" src="assets/logo.png" alt="" />
        </a>
        <nav className="hd-menu" id="mainNav">
          <a href="index.html" className="">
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
      <div className="container">
      <div className="sec-t">
        <h1>
          {"Cửa hàng Sắc Mộc"}
        </h1>
      </div>
      <div className="searchbar">
        <input aria-label="Tìm sản phẩm" id="q" type="search" placeholder="Tìm sản phẩm…" onInput={function (event) { filterItems(event.currentTarget.value,document.getElementById('catSel').value) }} />
        <select aria-label="Danh mục" id="catSel" onChange={function (event) { filterItems(document.getElementById('q').value,event.currentTarget.value) }}>
          <option value="all">
            {"Tất cả danh mục"}
          </option>
          <option value="cham-soc-da">
            {"Chăm sóc da"}
          </option>
          <option value="trang-diem">
            {"Trang điểm"}
          </option>
          <option value="nuoc-hoa">
            {"Nước hoa"}
          </option>
          <option value="toc">
            {"Chăm sóc tóc"}
          </option>
        </select>
      </div>
      <div className="layout">
        <div>
          <div className="grid">
            <article className="card" data-name="Serum Hoa Anh Đào" data-cat="cham-soc-da">
              <span className="sale-badge">
                {"-15%"}
              </span>
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Serum Hoa Anh Đào 30ml" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-1">
                    {"Serum Hoa Anh Đào 30ml"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,9 "}
                  <small>
                    {"(214)"}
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
            <article className="card" data-name="Kem Dưỡng Ẩm Collagen" data-cat="cham-soc-da">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Kem Dưỡng Ẩm Collagen" src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-2">
                    {"Kem Dưỡng Ẩm Collagen"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,8 "}
                  <small>
                    {"(167)"}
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
            <article className="card" data-name="Sữa Rửa Mặt Dịu Nhẹ" data-cat="cham-soc-da">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Sữa Rửa Mặt Dịu Nhẹ 150ml" src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-3">
                    {"Sữa Rửa Mặt Dịu Nhẹ 150ml"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,8 "}
                  <small>
                    {"(421)"}
                  </small>
                </div>
                <div className="price">
                  {"219.000₫"}
                </div>
                <p>
                  <button className="btn" onClick={function (event) { addCart('Sữa Rửa Mặt Dịu Nhẹ 150ml',219000) }}>
                    {"Thêm giỏ"}
                  </button>
                  {" "}
                  <button className="btn ghost" onClick={function (event) { quickView('Sữa Rửa Mặt Dịu Nhẹ 150ml','Sữa rửa mặt dịu nhẹ 150 ml, làm sạch mà không khô căng, phù hợp da nhạy cảm.') }}>
                    {"Xem nhanh"}
                  </button>
                </p>
              </div>
            </article>
            <article className="card" data-name="Son Môi Lì 04" data-cat="trang-diem">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Son Môi Lì Sắc Mộc 04" src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-4">
                    {"Son Môi Lì Sắc Mộc 04"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★☆ 4,7 "}
                  <small>
                    {"(302)"}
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
            <article className="card" data-name="Phấn Nền Kiềm Dầu" data-cat="trang-diem">
              <span className="sale-badge">
                {"-10%"}
              </span>
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Phấn Nền Kiềm Dầu SPF30" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-5">
                    {"Phấn Nền Kiềm Dầu SPF30"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★☆ 4,6 "}
                  <small>
                    {"(156)"}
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
            <article className="card" data-name="Nước Hoa Hương Mẫu Đơn" data-cat="nuoc-hoa">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Nước Hoa Hương Mẫu Đơn 50ml" src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-6">
                    {"Nước Hoa Hương Mẫu Đơn 50ml"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,9 "}
                  <small>
                    {"(98)"}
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
            <article className="card" data-name="Nước Hoa Cam Bergamot" data-extra="1" data-cat="nuoc-hoa">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Nước Hoa Cam Bergamot 50ml" src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-7">
                    {"Nước Hoa Cam Bergamot 50ml"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,8 "}
                  <small>
                    {"(76)"}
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
            <article className="card" data-name="Tinh Chất Dưỡng Tóc Argan" data-extra="1" data-cat="toc">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Tinh Chất Dưỡng Tóc Argan" src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-8">
                    {"Tinh Chất Dưỡng Tóc Argan"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★☆ 4,7 "}
                  <small>
                    {"(88)"}
                  </small>
                </div>
                <div className="price">
                  {"329.000₫"}
                </div>
                <p>
                  <button className="btn" onClick={function (event) { addCart('Tinh Chất Dưỡng Tóc Argan',329000) }}>
                    {"Thêm giỏ"}
                  </button>
                  {" "}
                  <button className="btn ghost" onClick={function (event) { quickView('Tinh Chất Dưỡng Tóc Argan','Tinh chất dưỡng tóc chiết xuất argan, phục hồi tóc khô xơ, giảm chẻ ngọn.') }}>
                    {"Xem nhanh"}
                  </button>
                </p>
              </div>
            </article>
            <article className="card" data-name="Bộ Pink Queen Mini" data-extra="1" data-cat="cham-soc-da">
              <button className="wish-btn" type="button" aria-pressed="false" aria-label="Thêm vào yêu thích" onClick={function (event) { toggleWish(event.currentTarget) }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20.5C7 16.5 3.5 13.2 3.5 9.6 3.5 7.2 5.4 5.3 7.8 5.3c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.4 0 4.3 1.9 4.3 4.3 0 3.6-3.5 6.9-8.5 10.9z" />
                </svg>
              </button>
              <img alt="Bộ Pink Queen Mini" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              <div className="b">
                <h3>
                  <a href="chi-tiet.html#muc-9">
                    {"Bộ Pink Queen Mini"}
                  </a>
                </h3>
                <div className="rate">
                  {"★★★★★ 4,9 "}
                  <small>
                    {"(64)"}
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
          <div className="l6-more-wrap" id="moreWrap">
            <button className="btn" type="button" id="loadMore">
              {"Tải thêm sản phẩm"}
            </button>
            <p className="ds-note">
              {"Đang hiển thị 6 trong 9 sản phẩm, bấm Tải thêm để xem toàn bộ."}
            </p>
          </div>
        </div>
        <aside className="side">
          <div className="box">
            <h4>
              {"Danh mục"}
            </h4>
            <ul>
              <li>
                {"Chăm sóc da (24)"}
              </li>
              <li>
                {"Trang điểm (31)"}
              </li>
              <li>
                {"Nước hoa (12)"}
              </li>
              <li>
                {"Chăm sóc tóc (9)"}
              </li>
              <li>
                {"Chăm sóc cơ thể (14)"}
              </li>
            </ul>
          </div>
          <div className="box sw-filter">
            <h4>
              {"Lọc theo tông màu"}
            </h4>
            <p style={{"fontSize": "13px", "color": "var(--muted)", "marginBottom": "6px"}}>
              {"Tông son"}
            </p>
            <div className="sw-row2">
              <button className="at-sw" type="button" style={{"background": "#A63D2A"}} aria-pressed="false" aria-label="Tông đỏ gạch" />
              <button className="at-sw" type="button" style={{"background": "#C4748A"}} aria-pressed="false" aria-label="Tông hồng đất" />
              <button className="at-sw" type="button" style={{"background": "#D98E6A"}} aria-pressed="false" aria-label="Tông cam đào" />
              <button className="at-sw" type="button" style={{"background": "#7E2A35"}} aria-pressed="false" aria-label="Tông đỏ rượu" />
              <button className="at-sw" type="button" style={{"background": "#E3A7B8"}} aria-pressed="false" aria-label="Tông hồng phấn" />
            </div>
            <p style={{"fontSize": "13px", "color": "var(--muted)", "marginBottom": "6px"}}>
              {"Sắc độ phấn nền"}
            </p>
            <div className="sw-row2">
              <button className="at-sw" type="button" style={{"background": "#F3DCC3"}} aria-pressed="false" aria-label="Sắc sáng" />
              <button className="at-sw" type="button" style={{"background": "#E7C39A"}} aria-pressed="false" aria-label="Sắc trung bình sáng" />
              <button className="at-sw" type="button" style={{"background": "#D9A878"}} aria-pressed="false" aria-label="Sắc trung bình" />
              <button className="at-sw" type="button" style={{"background": "#B9835A"}} aria-pressed="false" aria-label="Sắc ngăm" />
            </div>
            <p style={{"fontSize": "13px", "color": "var(--muted)"}}>
              {"Bấm vào một tông màu để đánh dấu lựa chọn khi đối chiếu với bảng màu tại cửa hàng."}
            </p>
          </div>
          <div className="box">
            <h4>
              {"Bán chạy"}
            </h4>
            <ul>
              <li>
                {"Serum Hoa Anh Đào, 689.000₫"}
              </li>
              <li>
                {"Sữa Rửa Mặt Dịu Nhẹ, 219.000₫"}
              </li>
              <li>
                {"Son Môi Lì 04, 289.000₫"}
              </li>
            </ul>
          </div>
          <div className="box">
            <h4>
              {"Ưu đãi"}
            </h4>
            <p style={{"fontSize": "14px"}}>
              {"Đơn từ 3.000.000₫: tặng thêm voucher 10% · Miễn phí giao hàng toàn quốc."}
            </p>
          </div>
        </aside>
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
