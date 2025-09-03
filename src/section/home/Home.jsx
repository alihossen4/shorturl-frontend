import Navbar from "../navbar/Navbar";
import UrlGenerator from "../url_Section/UrlGenerator";

const Home = () => {

  return (
  <>
    <div className="home-container">
        <Navbar />
        <UrlGenerator />
    </div>
    </>
  );
}
export default Home;