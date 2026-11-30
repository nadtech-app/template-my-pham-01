
export default function ChiTiet() {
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
          <a href="chi-tiet.html" className="on">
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
          {"Chi tiết sản phẩm"}
        </h1>
        <span className="badge">
          {"Có video sản phẩm "}
          <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M10 8.5l6 3.5-6 3.5z" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </div>
      <section id="muc-1">
        <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
          {"Serum Hoa Anh Đào 30ml"}
        </h2>
        <div className="layout">
          <div>
            <div className="article" style={{"padding": "0", "border": "0", "background": "none"}}>
              <img id="galMain" alt="Serum Hoa Anh Đào 30ml: video sản phẩm, ảnh 1" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
              <div className="thumbs">
                <img className="gal-th on" onClick={function (event) { swapGal(event.currentTarget) }} alt="Serum Hoa Anh Đào 30ml: video sản phẩm, ảnh 2" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
                <img className="gal-th" onClick={function (event) { swapGal(event.currentTarget) }} alt="Serum Hoa Anh Đào 30ml: video sản phẩm, ảnh 3" src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
                <img className="gal-th" onClick={function (event) { swapGal(event.currentTarget) }} alt="Serum Hoa Anh Đào 30ml: video sản phẩm, ảnh 4" src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=70" loading="lazy" decoding="async" width="800" height="600" />
              </div>
              <div className="video-wrap">
                <h3>
                  <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M10 8.5l6 3.5-6 3.5z" fill="currentColor" stroke="none" />
                  </svg>
                  {" Video sản phẩm"}
                </h3>
                <p>
                  {"Xem cận cảnh kết cấu serum và quy trình chiết xuất hoa anh đào tại phòng lab Sắc Mộc, tính năng “thêm video vào sản phẩm” giúp khách quyết định nhanh hơn (video minh họa)."}
                </p>
                <video controls preload="none" poster="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=70">
                  <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
                  {"Trình duyệt của bạn không hỗ trợ video."}
                </video>
              </div>
              <h3 style={{"margin": "16px 0 8px"}}>
                {"Mô tả"}
              </h3>
              <p>
                {"Serum dưỡng sáng với chiết xuất hoa anh đào Yoshino, niacinamide 5% và panthenol: làm đều màu da, mờ thâm sau mụn và cấp ẩm sâu mà không gây bết dính. Kết cấu gel nước thấm trong 30 giây, phù hợp khí hậu nóng ẩm Việt Nam."}
              </p>
              <p>
                <b>
                  {"Cách dùng:"}
                </b>
                {" sau bước toner, lấy 2 đến 3 giọt thoa đều mặt và cổ, sáng và tối. Kết hợp kem chống nắng vào ban ngày để đạt hiệu quả tối đa."}
              </p>
              <table className="spec"><tbody>
                <tr>
                  <td>
                    {"Thành phần chính"}
                  </td>
                  <td>
                    {"Chiết xuất hoa anh đào, Niacinamide 5%, Panthenol B5, HA"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {"Dung tích"}
                  </td>
                  <td>
                    {"30 ml"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {"Loại da"}
                  </td>
                  <td>
                    {"Mọi loại da, kể cả da nhạy cảm"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {"Cam kết"}
                  </td>
                  <td>
                    {"Không paraben · Không cồn khô · Không thử nghiệm trên động vật"}
                  </td>
                </tr>
                <tr>
                  <td>
                    {"Hạn sử dụng"}
                  </td>
                  <td>
                    {"24 tháng kể từ ngày sản xuất"}
                  </td>
                </tr>
              </tbody></table>
            </div>
          </div>
          <aside className="side">
            <div className="box">
              <h4>
                {"Serum Hoa Anh Đào 30ml"}
              </h4>
              <div className="rate">
                {"★★★★★ 4,9 "}
                <small>
                  {"(214 đánh giá)"}
                </small>
              </div>
              <div className="price" style={{"fontSize": "22px"}}>
                {"689.000₫"}
                <span className="price-old">
                  {"810.000₫"}
                </span>
              </div>
              <p style={{"fontSize": "14px", "marginBottom": "10px"}}>
                {"Còn hàng · Giao trong 2 đến 4 ngày · Miễn phí vận chuyển"}
              </p>
              <p>
                <label style={{"fontSize": "13px", "fontWeight": "700"}}>
                  {"Dung tích"}
                </label>
                <select aria-label="Dung tích" style={{"margin": "6px 0 12px"}}>
                  <option>
                    {"30 ml, 689.000₫"}
                  </option>
                  <option>
                    {"15 ml, 389.000₫"}
                  </option>
                </select>
              </p>
              <p style={{"marginTop": "4px"}}>
                <label style={{"fontSize": "13px", "fontWeight": "700"}}>
                  {"Biến thể chiết xuất"}
                </label>
              </p>
              <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap", "margin": "6px 0 12px"}}>
                <button className="var-sw on" type="button">
                  {"Hoa Anh Đào"}
                </button>
                <button className="var-sw" type="button">
                  {"Trà Xanh"}
                </button>
                <button className="var-sw" type="button">
                  {"Mẫu Đơn"}
                </button>
              </div>
              <button className="btn" style={{"width": "100%"}} onClick={function (event) { addCart('Serum Hoa Anh Đào 30ml',689000) }}>
                {"Thêm vào giỏ"}
              </button>
            </div>
            <div className="box">
              <h4>
                {"Đánh giá gần đây"}
              </h4>
              <p style={{"fontSize": "14px"}}>
                <b>
                  {"Chị Hải Yến"}
                </b>
                {" ★★★★★"}
                <br />
                {"“Da sáng lên thấy rõ sau 3 tuần, mùi hoa rất dễ chịu.”"}
              </p>
              <p style={{"fontSize": "14px", "marginTop": "10px"}}>
                <b>
                  {"Chị Mai Anh"}
                </b>
                {" ★★★★★"}
                <br />
                {"“Xem video trên trang sản phẩm là chốt đơn luôn, kết cấu đúng như mô tả.”"}
              </p>
            </div>
          </aside>
        </div>
      </section>
      <div className="sec-t">
        <h2>
          {"Thường mua cùng"}
        </h2>
      </div>
      <div className="l6-bundle">
        <div className="mini">
          <img alt="Sữa Rửa Mặt Dịu Nhẹ 150ml" src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=70" loading="lazy" decoding="async" width="400" height="300" />
          <div>
            <h4>
              <a href="chi-tiet.html#muc-3">
                {"Sữa Rửa Mặt Dịu Nhẹ 150ml"}
              </a>
            </h4>
            <div className="price">
              {"219.000₫"}
            </div>
            <button className="btn" onClick={function (event) { addCart('Sữa Rửa Mặt Dịu Nhẹ 150ml',219000) }}>
              {"Thêm giỏ"}
            </button>
          </div>
        </div>
        <div className="mini">
          <img alt="Kem Dưỡng Ẩm Collagen" src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=70" loading="lazy" decoding="async" width="400" height="300" />
          <div>
            <h4>
              <a href="chi-tiet.html#muc-2">
                {"Kem Dưỡng Ẩm Collagen"}
              </a>
            </h4>
            <div className="price">
              {"549.000₫"}
            </div>
            <button className="btn" onClick={function (event) { addCart('Kem Dưỡng Ẩm Collagen',549000) }}>
              {"Thêm giỏ"}
            </button>
          </div>
        </div>
        <div className="mini">
          <img alt="Bộ Pink Queen Mini" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&q=70" loading="lazy" decoding="async" width="400" height="300" />
          <div>
            <h4>
              <a href="chi-tiet.html#muc-9">
                {"Bộ Pink Queen Mini"}
              </a>
            </h4>
            <div className="price">
              {"899.000₫"}
            </div>
            <button className="btn" onClick={function (event) { addCart('Bộ Pink Queen Mini',899000) }}>
              {"Thêm giỏ"}
            </button>
          </div>
        </div>
      </div>
      <section id="muc-2">
        <img alt="Kem Dưỡng Ẩm Collagen" src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Kem Dưỡng Ẩm Collagen"}
          </h2>
          <div className="rate">
            {"★★★★★ 4,8 "}
            <small>
              {"(167 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"549.000₫"}
          </div>
          <p>
            {"Kem dưỡng ẩm thuộc dòng Pink Queen, danh mục chăm sóc da."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Kem Dưỡng Ẩm Collagen',549000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-3">
        <img alt="Sữa Rửa Mặt Dịu Nhẹ 150ml" src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Sữa Rửa Mặt Dịu Nhẹ 150ml"}
          </h2>
          <div className="rate">
            {"★★★★★ 4,8 "}
            <small>
              {"(421 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"219.000₫"}
          </div>
          <p>
            {"Sữa rửa mặt dung tích 150 ml, danh mục chăm sóc da."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Sữa Rửa Mặt Dịu Nhẹ 150ml',219000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-4">
        <img alt="Son Môi Lì Sắc Mộc 04" src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Son Môi Lì Sắc Mộc 04"}
          </h2>
          <div className="rate">
            {"★★★★☆ 4,7 "}
            <small>
              {"(302 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"289.000₫"}
          </div>
          <p>
            {"Màu bán chạy nhất dòng son, danh mục trang điểm."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Son Môi Lì Sắc Mộc 04',289000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-5">
        <img alt="Phấn Nền Kiềm Dầu SPF30" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Phấn Nền Kiềm Dầu SPF30"}
          </h2>
          <div className="rate">
            {"★★★★☆ 4,6 "}
            <small>
              {"(156 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"341.000₫"}
            <span className="price-old">
              {"379.000₫"}
            </span>
          </div>
          <p>
            {"Phấn nền kiềm dầu có SPF30, danh mục trang điểm, đang giảm 10% so với giá gốc 379.000₫."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Phấn Nền Kiềm Dầu SPF30',341000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-6">
        <img alt="Nước Hoa Hương Mẫu Đơn 50ml" src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Nước Hoa Hương Mẫu Đơn 50ml"}
          </h2>
          <div className="rate">
            {"★★★★★ 4,9 "}
            <small>
              {"(98 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"1.290.000₫"}
          </div>
          <p>
            {"Nước hoa dung tích 50 ml, lưu hương 6 đến 8 giờ, danh mục nước hoa."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Nước Hoa Hương Mẫu Đơn 50ml',1290000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-7">
        <img alt="Nước Hoa Cam Bergamot 50ml" src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Nước Hoa Cam Bergamot 50ml"}
          </h2>
          <div className="rate">
            {"★★★★★ 4,8 "}
            <small>
              {"(76 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"1.190.000₫"}
          </div>
          <p>
            {"Nước hoa dung tích 50 ml, danh mục nước hoa."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Nước Hoa Cam Bergamot 50ml',1190000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-8">
        <img alt="Tinh Chất Dưỡng Tóc Argan" src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Tinh Chất Dưỡng Tóc Argan"}
          </h2>
          <div className="rate">
            {"★★★★☆ 4,7 "}
            <small>
              {"(88 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"329.000₫"}
          </div>
          <p>
            {"Tinh chất dưỡng tóc chiết xuất argan, danh mục chăm sóc tóc."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Tinh Chất Dưỡng Tóc Argan',329000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <section id="muc-9">
        <img alt="Bộ Pink Queen Mini" src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=70" style={{"width": "100%", "borderRadius": "12px"}} loading="lazy" decoding="async" width="800" height="600" />
        <div className="panel" style={{"marginTop": "18px"}}>
          <h2 style={{"fontSize": "22px", "marginBottom": "10px"}}>
            {"Bộ Pink Queen Mini"}
          </h2>
          <div className="rate">
            {"★★★★★ 4,9 "}
            <small>
              {"(64 đánh giá)"}
            </small>
          </div>
          <div className="price" style={{"fontSize": "22px"}}>
            {"899.000₫"}
          </div>
          <p>
            {"Bộ sản phẩm mini thuộc dòng Pink Queen, danh mục chăm sóc da."}
          </p>
          <p>
            <button className="btn" onClick={function (event) { addCart('Bộ Pink Queen Mini',899000) }}>
              {"Thêm vào giỏ"}
            </button>
          </p>
        </div>
      </section>
      <div className="sec-t">
        <h2>
          {"Sản phẩm liên quan"}
        </h2>
        <span className="l6-relnav">
          <button type="button" onClick={function (event) { scrollRel(-1) }} aria-label="Cuộn trái">
            {"‹"}
          </button>
          <button type="button" onClick={function (event) { scrollRel(1) }} aria-label="Cuộn phải">
            {"›"}
          </button>
        </span>
      </div>
      <div className="grid l6-rel" id="relTrack">
        <article className="card">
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
            </p>
          </div>
        </article>
        <article className="card">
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
            </p>
          </div>
        </article>
        <article className="card">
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
            </p>
          </div>
        </article>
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
