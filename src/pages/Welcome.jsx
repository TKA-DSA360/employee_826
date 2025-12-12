import Footer from "../components/Footer";
import Header from "../components/Header";

function Welcome() {
  return (
    <div>
      <Header />

      <div className="w-full">
        <img
          src="src\assets\emp.jpg"
          alt="Welcome hero"
          className="w-full h-auto max-h-120 object-cover"
        />
      </div>
      

      <Footer />
    </div>
  );
}

export default Welcome;
