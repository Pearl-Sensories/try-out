import { useState } from "react";
import { IoPerson } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi";
import { IoMdClose } from "react-icons/io"; 
import { IoCloseCircleOutline } from "react-icons/io5";
import { Link } from "react-router";

function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const imageData = [
    '/images/image2.png', '/images/image3.png', '/images/image4.png', '/images/image5.png',
    '/images/image4.png', '/images/image2.png', '/images/image5.png', '/images/image3.png',
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const imagesPerPage = 4;
  const totalPages = Math.ceil(imageData.length / imagesPerPage);
  const indexOfLastImage = currentPage * imagesPerPage;
  const indexOfFirstImage = indexOfLastImage - imagesPerPage;
  const currentImages = imageData.slice(indexOfFirstImage, indexOfLastImage);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex justify-between m-10">
        <h1 className="font-bold text-4xl mt-5">
          Be Bold <br />
          <span className="text-lg text-gray-400 font-bold">BEAUTY STORE</span>
        </h1>

        <ul className="flex gap-5 items-center mt-10 text-xl">
         <Link to= "/shop"> <li>SHOP ALL</li> </Link>
          <li>MAKEUP</li>
          <li>SKIN CARE</li>
          <li>HAIR CARE</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>

        <span className="flex gap-5 text-2xl mt-10 cursor-pointer" onClick={toggleCart}>
          <IoPerson className="mt-1" />
          <h1 className="flex font-bold">
            $0.00 <HiShoppingBag className="mt-1" />
          </h1>
        </span>
      </div>

      {/* Hero Section */}
      <div className="bg-[url('/images/image1.png')] bg-cover bg-center h-screen flex flex-col justify-center items-start text-white px-20">
        <p className="font-serif text-xl font-bold">New in town</p>
        <h1 className="font-serif text-8xl mt-5">The new beauty <br />collection</h1>
        <h1 className="font-serif text-4xl mt-10">
          This new collection brings with it the most <br /> exciting lorem ipsum dolor sit amet.
        </h1>
        <button className="mt-10 bg-white text-black px-6 py-3 text-2xl hover:text-[#aa8688ff]">
          SHOP NOW
        </button>
      </div>

      {/* Image Grid */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-6 text-center">Featured Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {currentImages.map((img, idx) => (
            <img key={idx} src={img} alt={`product ${idx}`} className="w-full h-auto rounded shadow-md" />
          ))}
        </div>

        <div className="flex justify-center gap-2">
          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Prev</button>

          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            return (
              <button key={page} onClick={() => goToPage(page)}
                className={`px-4 py-2 rounded ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-gray-100 text-black'}`}>
                {page}
              </button>
            );
          })}

          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50">Next</button>
        </div>
      </div>

      {/* Cart Sidebar (Conditional) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* 70% Transparent Overlay */}
          <div className="w-[70%] bg-[#777575] opacity-75" onClick={toggleCart}></div>

          {/* 30% Cart Drawer */}
          <div className="h-full w-[30%] bg-white border-l border-gray-300 shadow-lg transform transition-transform duration-300 translate-x-0">
            <div className="flex justify-between items-center border-b p-5">
              <h2 className="text-2xl font-bold text-gray-600">Shopping Cart</h2>
              <IoMdClose className="text-3xl cursor-pointer" onClick={toggleCart} />
            </div>

            {/* Cart Content */}
            <div className="p-5">
              <div className="flex justify-between items-start border-b py-4">
                <img src="/images/image6.png" alt="product" width={80} />
                <div className="ml-4 flex-1 mb-80">
                  <p className="text-gray-700">Product Name 1</p>
                  <p className="text-sm text-gray-500">1 × $59.00</p>
                </div>
                <IoCloseCircleOutline className="text-2xl text-gray-400 cursor-pointer" />
              </div>

              <div className="flex justify-between mt-5 border-b pt-4 text-xl">
                <span>Subtotal:</span>
                <span className="text-gray-600">$59.00</span>
              </div>

              <button className="w-full bg-black text-white py-3 mt-10">VIEW CART</button>
              <button className="w-full bg-black text-white py-3 mt-4">CHECKOUT</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
