import './styles/base.css';
import { mount } from './mount.jsx';

// The legacy site-enhance.js keys off the file name, so every page keeps its .html URL.
const PAGES = {
  'index.html': ['Index', 'Trang chủ', 'Sắc Mộc, mỹ phẩm thiên nhiên Việt: 90+ sản phẩm từ hoa anh đào và trà xanh, công bố bảng thành phần từng lô. Xem chi tiết và liên hệ ngay trên trang.', 'ds-pat'],
  'san-pham.html': ['SanPham', 'Cửa hàng', 'Danh mục sản phẩm của Sắc Mộc, mỹ phẩm thiên nhiên Việt: Serum Hoa Anh Đào 30ml, Kem Dưỡng Ẩm Collagen, Sữa Rửa Mặt Dịu Nhẹ 150ml.'],
  'chi-tiet.html': ['ChiTiet', 'Chi tiết sản phẩm', 'Serum Hoa Anh Đào 30ml tại Sắc Mộc, mỹ phẩm thiên nhiên Việt: xem cận cảnh kết cấu serum và quy trình chiết xuất hoa anh đào tại phòng lab của hãng.'],
  'gioi-thieu.html': ['GioiThieu', 'Giới thiệu', 'Giới thiệu Sắc Mộc, mỹ phẩm thiên nhiên Việt. Sắc Mộc ra đời năm 2018 tại TP.HCM với một niềm tin đơn giản: mỹ phẩm tốt bắt đầu từ nguyên liệu tốt.'],
  'lien-he.html': ['LienHe', 'Liên hệ', 'Liên hệ Sắc Mộc, mỹ phẩm thiên nhiên Việt tại 48 Street 13, Lakeview City, TP. Hồ Chí Minh. Đặt lịch qua hotline 0979 584 728 hoặc biểu mẫu trên trang.'],
};

const components = import.meta.glob('./pages/*.jsx');
const styles = import.meta.glob('./styles/*.css');

const file = location.pathname.split('/').pop() || 'index.html';
const [comp, title, desc, bodyClass = ''] = PAGES[file] || PAGES['index.html'];
const slug = Object.keys(PAGES).find((k) => PAGES[k][0] === comp).replace('.html', '');

document.title = `${title} | SẮC MỘC`;
const meta = document.createElement('meta');
meta.name = 'description'; meta.content = desc;
document.head.appendChild(meta);
document.body.className = bodyClass;

Promise.all([components[`./pages/${comp}.jsx`](), styles[`./styles/${slug}.css`]()]).then(([m]) => mount(m.default));
