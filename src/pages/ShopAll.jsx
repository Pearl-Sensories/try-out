import { useState } from "react";
import { IoPerson, IoCloseCircleOutline } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi";
import { IoMdClose } from "react-icons/io"; // Must come from 'io'

function ShopAll() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCloseCart = () => setIsCartOpen(false);

  const imageData = [
    '/images/image6.png',
    '/images/image7.png',
    '/images/image8.png',
    '/images/image9.png',
    '/images/image10.png',
    '/images/image11.png',
    '/images/image3.png',
    '/images/image5.png',
  ];

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex justify-between m-10 -mt-1 border-b-2 border-gray-200 pb-5">
        <h1 className="font-bold text-4xl mt-5">
          Be Bold <br />
          <span className="text-lg text-gray-400 font-bold">BEAUTY STORE</span>
        </h1>
        <ul className="flex gap-5 items-center mt-10 text-xl">
          <li>SHOP ALL</li>
          <li>MAKEUP</li>
          <li>SKIN CARE</li>
          <li>HAIR CARE</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
        <span
          className="flex gap-5 text-2xl mt-10 cursor-pointer"
          onClick={toggleCart}
        >
          <IoPerson className="mt-1" />
          <h1 className="flex font-bold">
            $0.00 <HiShoppingBag className="mt-1" />
          </h1>
        </span>
      </div>

      <p className="text-xl text-gray-500 px-10">Home / Shop</p>
      <h1 className="text-8xl font-poppins px-10">Shop</h1>

      {/* 8 Images in 2 rows and 4 columns */}
      <div className="mt-10 px-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {imageData.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Product ${idx + 1}`}
              className="w-full h-auto rounded shadow-lg"
            />
          ))}
        </div>
      </div>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* 70% Transparent Overlay */}
          <div
            className="w-[70%] bg-[#777575] opacity-75"
            onClick={handleCloseCart}
          ></div>

          {/* Cart Panel */}
          <div className="w-[30%] bg-white h-full fixed top-0 right-0 border-l border-gray-300 shadow-lg transform transition-transform duration-300">
            <div className="flex justify-between items-center border-b p-5">
              <h2 className="text-2xl font-bold text-gray-600">Shopping Cart</h2>
              <IoMdClose
                className="text-3xl cursor-pointer"
                onClick={toggleCart}
              />
            </div>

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

              <button className="w-full bg-black text-white py-3 mt-5">
                VIEW CART
              </button>
              <button className="w-full bg-black text-white py-3 mt-7">
                CHECKOUT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShopAll;
