
export default function LienHe() {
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
          <a href="lien-he.html" className="on">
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
          {"Liên hệ Sắc Mộc"}
        </h1>
      </div>
      <div className="layout">
        <div className="panel">
          <h3 style={{"marginBottom": "12px"}}>
            {"Gửi tin nhắn cho chúng tôi"}
          </h3>
          <form data-demo="">
            <p>
              <input aria-label="Họ và tên" required placeholder="Họ và tên *" />
            </p>
            <p>
              <input aria-label="Số điện thoại" required placeholder="Số điện thoại *" />
            </p>
            <p>
              <input aria-label="Email" type="email" placeholder="Email" />
            </p>
            <p>
              <select aria-label="Chủ đề">
                <option>
                  {"Chủ đề: Tư vấn chọn sản phẩm"}
                </option>
                <option>
                  {"Chủ đề: Hỏi về đơn hàng"}
                </option>
                <option>
                  {"Chủ đề: Đổi trả / bảo hành"}
                </option>
                <option>
                  {"Chủ đề: Hợp tác đại lý"}
                </option>
              </select>
            </p>
            <p>
              <textarea aria-label="Nội dung tin nhắn" rows="4" placeholder="Nội dung tin nhắn…" />
            </p>
            <p>
              <button className="btn" type="submit">
                {"Gửi tin nhắn"}
              </button>
            </p>
            <span className="form-ok">
              {"Đã gửi! Sắc Mộc phản hồi trong giờ làm việc."}
            </span>
          </form>
        </div>
        <aside className="side">
          <div className="box">
            <h4>
              {"Thông tin liên hệ"}
            </h4>
            <p style={{"fontSize": "14px"}}>
              <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.6" />
              </svg>
              {" 48 Street 13, Lakeview City, TP. Hồ Chí Minh"}
              <br />
              <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
              {" Hotline: 0979 584 728"}
              <br />
              <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              {" sales@heysoft.vn"}
              <br />
              <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {" Thứ 2 đến Thứ 6: 10:00 đến 18:00"}
              <br />
              <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              {" Thứ 7: 10:00 đến 14:00"}
            </p>
          </div>
          <div className="box">
            <h4>
              {"Cửa hàng trải nghiệm"}
            </h4>
            <img alt="Cửa hàng trải nghiệm" src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=800&q=70" style={{"borderRadius": "8px", "width": "100%"}} loading="lazy" decoding="async" width="800" height="600" />
            <p style={{"fontSize": "13px", "color": "var(--muted)", "marginTop": "8px"}}>
              {"Ghé cửa hàng để soi da miễn phí và thử toàn bộ dòng sản phẩm Sắc Mộc."}
            </p>
          </div>
          <div className="box">
            <h4>
              {"Chính sách nhanh"}
            </h4>
            <ul>
              <li>
                {"Miễn phí giao hàng mọi đơn"}
              </li>
              <li>
                {"Đổi trả 30 ngày, hoàn tiền 100%"}
              </li>
              <li>
                {"Đơn từ 3 triệu: tặng thêm voucher 10%"}
              </li>
            </ul>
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
