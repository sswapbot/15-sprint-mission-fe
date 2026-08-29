import Header from "./components/Layout/Header";
import MarketPage from "./pages/MarketPage/MarketPage";

function App() {
  return (
    <>
      <Header />

      <div className="with-header">
        <MarketPage />
      </div>
    </>
  );
}

export default App;