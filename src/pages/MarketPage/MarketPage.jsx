import ItemCard from "./components/ItemCard";
import "./MarketPage.css";

const mockItems = [
  {
    id: 1,
    name: "판다 인형",
    price: 25000,
    favoriteCount: 12,
    images: [],
  },
  {
    id: 2,
    name: "무선 키보드",
    price: 48000,
    favoriteCount: 8,
    images: [],
  },
  {
    id: 3,
    name: "캠핑 의자",
    price: 32000,
    favoriteCount: 21,
    images: [],
  },
  {
    id: 4,
    name: "휴대용 스피커",
    price: 39000,
    favoriteCount: 15,
    images: [],
  },
];

function MarketPage() {
  return (
    <main className="market-page">
      <section className="market-section">
        <h1 className="market-section-title">베스트 상품</h1>

        <div className="best-items-grid">
          {mockItems.map((item) => (
            <ItemCard key={`best-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      <section className="market-section">
        <h1 className="market-section-title">판매 중인 상품</h1>

        <div className="all-items-grid">
          {mockItems.map((item) => (
            <ItemCard key={`all-${item.id}`} item={item} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default MarketPage;