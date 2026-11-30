
export default function GioiThieu() {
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
          <a href="gioi-thieu.html" className="on">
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
          {"Về Sắc Mộc"}
        </h1>
      </div>
      <div className="panel">
        <h3 style={{"marginBottom": "10px"}}>
          {"Câu chuyện thương hiệu"}
        </h3>
        <p>
          {"Sắc Mộc ra đời năm 2018 tại TP.HCM với một niềm tin đơn giản: mỹ phẩm tốt bắt đầu từ nguyên liệu tốt. Chúng tôi hợp tác với các nông trại hoa và trà tại Đà Lạt, Sa Pa và Đồng Tháp để chủ động nguồn chiết xuất, kiểm soát chất lượng từ gốc."}
        </p>
        <p>
          {"Mỗi sản phẩm đều qua kiểm nghiệm da liễu độc lập, công bố đầy đủ bảng thành phần và không thử nghiệm trên động vật. Đến nay Sắc Mộc đã phục vụ hơn 120.000 khách hàng trên toàn quốc."}
        </p>
        <img alt="Câu chuyện thương hiệu" src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=70" style={{"borderRadius": "10px", "width": "100%"}} loading="lazy" decoding="async" width="800" height="600" />
      </div>
      <div className="stats">
        <div className="st">
          <b>
            {"120.000+"}
          </b>
          {"Khách hàng"}
        </div>
        <div className="st">
          <b>
            {"90+"}
          </b>
          {"Sản phẩm thiên nhiên"}
        </div>
        <div className="st">
          <b>
            {"8"}
          </b>
          {"Năm hoạt động"}
        </div>
        <div className="st">
          <b>
            {"4,9/5"}
          </b>
          {"Điểm đánh giá trung bình"}
        </div>
      </div>
      <div className="panel">
        <h3 style={{"marginBottom": "10px"}}>
          {"Phòng lab Sắc Mộc và quy trình kiểm nghiệm"}
        </h3>
        <p>
          {"Mỗi sản phẩm Sắc Mộc đều đi qua phòng lab của hãng và kiểm nghiệm da liễu độc lập trước khi đến tay khách hàng."}
        </p>
        <div className="grid" style={{"gridTemplateColumns": "repeat(auto-fill,minmax(210px,1fr))"}}>
          <div className="card">
            <div className="b">
              <h3>
                {"Kiểm nghiệm từng lô"}
              </h3>
              <p>
                {"Mỗi lô sản phẩm được kiểm nghiệm trước khi xuất xưởng, đạt chuẩn mới được đóng gói."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                {"Công bố bảng thành phần"}
              </h3>
              <p>
                {"Bảng thành phần đầy đủ được công bố rõ ràng, kèm kết quả kiểm nghiệm da liễu độc lập."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                {"Không thử nghiệm trên động vật"}
              </h3>
              <p>
                {"Sắc Mộc không thử nghiệm trên động vật ở bất kỳ khâu nào của sản xuất."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                {" Kiểm soát độ ổn định"}
              </h3>
              <p>
                {"Mẫu lưu của từng lô được theo dõi độ ổn định trong suốt thời hạn dùng công bố trên bao bì."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                {" Truy xuất nguồn gốc"}
              </h3>
              <p>
                {"Chiết xuất thảo mộc truy xuất được theo từng lô, từ vùng nguyên liệu đến thành phẩm."}
              </p>
            </div>
          </div>
          <div className="card">
            <div className="b">
              <h3>
                <svg className="ds-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
                {" Đánh giá sau khi dùng"}
              </h3>
              <p>
                {"Sắc Mộc ghi nhận phản hồi của khách hàng sau mỗi đợt dùng để cải tiến công thức cho các lô tiếp theo."}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="panel">
        <h3 style={{"marginBottom": "10px"}}>
          {"Giá trị cốt lõi"}
        </h3>
        <p>
          <b>
            {"100% thiên nhiên có kiểm chứng"}
          </b>
          {", mọi chiết xuất đều có chứng nhận nguồn gốc. "}
          <b>
            {"Chất lượng hàng đầu"}
          </b>
          {", kiểm nghiệm từng lô trước khi xuất xưởng. "}
          <b>
            {"Khách hàng trước tiên"}
          </b>
          {", tặng voucher 10% cho đơn lớn và đổi trả trong 30 ngày, hoàn tiền 100%."}
        </p>
        <img alt="Giá trị cốt lõi" src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=70" style={{"borderRadius": "10px", "width": "100%"}} loading="lazy" decoding="async" width="800" height="600" />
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
            {"Nhận ưu đãi khai trương bộ Pink Queen"}
          </h3>
          <p className="nb-sub">
            {"Nhận tin mở bán bộ Pink Queen và ưu đãi riêng cho thành viên, gửi qua email, hủy đăng ký bất cứ lúc nào."}
          </p>
        </div>
        <form data-demo="">
          <input aria-label="Nhập email của bạn" type="email" required placeholder="Nhập email của bạn" />
          <button type="submit">
            {"Đăng ký"}
          </button>
          <span className="form-ok" style={{"background": "var(--primary-dark)", "color": "#fff", "fontWeight": "700"}}>
            {"Đã đăng ký!"}
          </span>
        </form>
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
