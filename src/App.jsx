import Header from "./components/Header";
import Prices from "./components/Prices";
import Works from "./components/Works";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="h-full bg-black">
        <Header/>
        <main>
          <section className="flex  justify-center gap-5">
            <Works></Works>
          </section>
          <section className="mt-15">
            <Prices/>
          </section>
        </main>
        <Footer></Footer>
      </div>
    </>
  );
}
