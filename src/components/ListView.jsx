import ShopItem from './ShopItem';

export default function ListView({ products }) {
  return (
    <div className="list-view">
      {products.map((p) => (
        <ShopItem key={p.name + p.img} product={p} />
      ))}
    </div>
  );
}
