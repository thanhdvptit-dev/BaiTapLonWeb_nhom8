import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CITIES, vnd } from '../utils/format';

export default function ProductCard({ p }) {
  const city = useSelector(s => s.settings.city);
  const left = p.stock?.[city];
  // CHỖ TRỐNG: nút "Thêm vào giỏ". Thẻ này là <a>, không được lồng <button> vào trong.
  // Khi làm giỏ hàng, bọc thẻ bằng <div className="card-wrap"> rồi đặt nút bên cạnh <Link>.
  return (
    <Link className="card" to={`/products/${p.id}`}>
      {p.discount > 0 && <span className="off">-{p.discount}%</span>}
      <img src={p.image} alt="" loading="lazy" />
      <span className="name">{p.name}</span>
      <span>
        <span className="price">{vnd(p.price)}</span>{' '}
        {p.discount > 0 && <span className="old">{vnd(p.oldPrice)}</span>}
      </span>
      <span className={`stock${left ? '' : ' none'}`}>{left ? 'Còn hàng' : 'Tạm hết'} tại {CITIES[city]}</span>
    </Link>
  );
}
