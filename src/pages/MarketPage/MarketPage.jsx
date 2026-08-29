import useDeviceType from "../../hooks/useDeviceType";
import useProducts from "../../hooks/useProducts";
import ItemCard from "./components/ItemCard";
import Pagination from "../../components/UI/Pagination";
import "./MarketPage.css";
import { useEffect, useState } from "react";



//임시연결
const BEST_PAGE_SIZE = {
  mobile: 1,
  tablet: 2,
  desktop: 4,
};

const ALL_PAGE_SIZE = {
  mobile: 4,
  tablet: 6,
  desktop: 10,
};

// const mockItems = [
//   {
//     id: 1,
//     name: "판다 인형",
//     price: 25000,
//     favoriteCount: 12,
//     images: [],
//   },
//   {
//     id: 2,
//     name: "무선 키보드",
//     price: 48000,
//     favoriteCount: 8,
//     images: [],
//   },
//   {
//     id: 3,
//     name: "캠핑 의자",
//     price: 32000,
//     favoriteCount: 21,
//     images: [],
//   },
//   {
//     id: 4,
//     name: "휴대용 스피커",
//     price: 39000,
//     favoriteCount: 15,
//     images: [],
//   },
// ];

function MarketPage() {
  const [currentPage, setCurrentPage] = useState(1);
  //화면 크기 출력 test
  // const deviceType = useDeviceType();

  // console.log("현재 너비:", window.innerWidth)
  // console.log("화면 종류:", deviceType)

  const deviceType = useDeviceType();
  const allProductsPageSize = ALL_PAGE_SIZE[deviceType];
  useEffect(() => {
    setCurrentPage(1);
  }, [allProductsPageSize]);

  // 베스트 상품 요청
  const {
    products: bestProducts,
    isLoading: isBestLoading,
    error: bestError,
  } = useProducts({
    page: 1,
    pageSize: BEST_PAGE_SIZE[deviceType],
    orderBy: "favorite",
  });

  // 판매 중인 상품 요청
  const {
    products: allProducts,
    totalCount: allProductsTotalCount,
    isLoading: isAllLoading,
    error: allError,
  } = useProducts({
    page: currentPage,
    pageSize: allProductsPageSize,
    orderBy: "recent",
  });

  const totalPages = Math.ceil(
    allProductsTotalCount / allProductsPageSize
  )

  // console.log({
  //   deviceType,
  //   bestProducts,
  //   isBestLoading,
  //   bestError,
  // });

  return (
    <main className="market-page">
      <section className="market-section">
        <h1 className="market-section-title">베스트 상품</h1>

        {/* <div className="best-items-grid">
          {mockItems.map((item) => (
            <ItemCard key={`best-${item.id}`} item={item} />
          ))}
        </div> */}

        {isBestLoading ? (
          <p className="market-status">상품을 불러오는 중입니다.</p>
        ) : bestError ? (
          <p className="market-status market-status-error">
            상품을 불러오지 못했습니다.
          </p>
        ) : (
          <div className="best-items-grid">
            {bestProducts.map((item) => (
              <ItemCard key={`best-${item.id}`} item={item} />
            ))}
          </div>
        )}
      </section>

      <section className="market-section">
        <h1 className="market-section-title">판매 중인 상품</h1>

        {isAllLoading ? (
          <p className="market-status">상품을 불러오는 중입니다.</p>
        ) : allError ? (
          <p className="market-status market-status-error">
            상품을 불러오지 못했습니다.
          </p>
        ) : (
          <div className="all-items-grid">
            {allProducts.map((item) => (
              <ItemCard key={`all-${item.id}`} item={item} />
            ))}
          </div>
        )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            disabled={isAllLoading}
          />
      </section>
    </main>
  );
}

export default MarketPage;
