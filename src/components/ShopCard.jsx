export default function ShopCard({ product }) {
    const { name, price, color, img } = product;
    return (
      <div className="shop-card">
        <div className="card-title">{name}</div>
        <div className="card-color">{color}</div>
        <img className="card-img" src={img} alt={name} />
        <div className="card-footer">
          <div className="price">${price}</div>
          <button className="btn">ADD TO CART</button>
        </div>
      </div>
    );
  }
  