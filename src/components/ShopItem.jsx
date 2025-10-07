export default function ShopItem({ product }) {
    const { name, price, color, img } = product;
    return (
      <div className="shop-item">
        <img className="item-img" src={img} alt={name} />
        <div className="item-title">{name}</div>
        <div className="item-color">{color}</div>
        <div className="item-price">${price}</div>
        <button className="btn">ADD TO CART</button>
      </div>
    );
  }
  