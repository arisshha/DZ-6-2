import ShopCard from './ShopCard';

export default function CardsView({ products }) {
  return (
    <div className="cards-view">
      {products.map((p) => (
        <ShopCard key={p.name + p.img} product={p} />
      ))}
    </div>
  );
}
