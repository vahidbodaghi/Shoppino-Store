
import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  FiHeart,
  FiShoppingCart,
  FiStar,
  FiMinus,
  FiPlus,
  FiChevronRight,
} from "react-icons/fi";

import products from "../../Data/products";

function Product() {
  const { productID } = useParams();

  const product = products.find(
    (item) => String(item.id) === String(productID),
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Product not found
          </h1>

          <p className="mt-4 text-gray-500">
            The product you are looking for does not exist.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex rounded-xl bg-[#6425ff] px-6 py-3 font-semibold text-white transition hover:bg-[#4b16d6]"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const {
    image,
    name,
    category,
    rating,
    reviews,
    price,
    oldPrice,
    badge,
  } = product;

  const hasDiscount = oldPrice > price;

  const discountPercentage = hasDiscount
    ? Math.round(((oldPrice - price) / oldPrice) * 100)
    : 0;

  const handleQuantityChange = (value) => {
    setQuantity(Math.max(1, value));
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-400">
        <Link to="/" className="transition hover:text-[#6425ff]">
          Home
        </Link>

        <FiChevronRight size={14} />

        <Link
          to="/products"
          className="transition hover:text-[#6425ff]"
        >
          Products
        </Link>

        <FiChevronRight size={14} />

        <span className="text-gray-700">{name}</span>
      </nav>

      {/* Product Overview */}
      <section className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Product Image */}
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gray-50 p-8 sm:p-12">
          {badge && (
            <span className="absolute left-5 top-5 z-10 rounded-full bg-[#6425ff] px-4 py-2 text-sm font-semibold text-white">
              {badge}
            </span>
          )}

          {hasDiscount && (
            <span className="absolute right-5 top-5 z-10 rounded-full bg-[#ffe5a5] px-3 py-1.5 text-sm font-bold text-gray-800">
              -{discountPercentage}%
            </span>
          )}

          <img
            src={image}
            alt={name}
            className="h-full w-full object-contain transition duration-500 hover:scale-105"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-medium text-[#6425ff]">
            {category}
          </p>

          <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            {name}
          </h1>

          {/* Rating */}
          <div className="mt-5 flex items-center gap-2">
            <FiStar className="fill-[#fbbf24] text-[#fbbf24]" />

            <span className="font-semibold text-gray-800">
              {rating}
            </span>

            <span className="text-sm text-gray-400">
              ({reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold text-gray-900">
              ${price.toLocaleString("en-US")}
            </span>

            {hasDiscount && (
              <span className="text-lg text-gray-400 line-through">
                ${oldPrice.toLocaleString("en-US")}
              </span>
            )}

            {hasDiscount && (
              <span className="rounded-lg bg-green-50 px-3 py-1 text-sm font-medium text-green-600">
                Save {discountPercentage}%
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-6 leading-7 text-gray-500">
            Discover this product and enjoy its quality, modern design,
            and reliable performance. A great choice for your everyday
            needs.
          </p>

          {/* Quantity */}
          <div className="mt-8">
            <label className="mb-3 block text-sm font-semibold text-gray-800">
              Quantity
            </label>

            <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => handleQuantityChange(quantity - 1)}
                className="flex h-12 w-12 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiMinus size={16} />
              </button>

              <span className="flex h-12 w-12 items-center justify-center border-x border-gray-200 text-sm font-semibold text-gray-900">
                {quantity}
              </span>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => handleQuantityChange(quantity + 1)}
                className="flex h-12 w-12 items-center justify-center text-gray-600 transition hover:bg-gray-50"
              >
                <FiPlus size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#6425ff] px-6 py-4 font-semibold text-white transition hover:bg-[#4b16d6]"
            >
              <FiShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              type="button"
              aria-label="Add to wishlist"
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:border-[#6425ff] hover:text-[#6425ff]"
            >
              <FiHeart size={20} />
            </button>
          </div>

          {/* Availability */}
          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-sm font-medium text-green-600">
              ● In Stock
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Free shipping on eligible orders
            </p>
          </div>
        </div>
      </section>

      {/* Product Description */}
      <section className="mt-16 border-t border-gray-100 pt-10">
        <h2 className="text-2xl font-bold text-gray-900">
          Product Description
        </h2>

        <p className="mt-4 max-w-3xl leading-7 text-gray-500">
          Explore the details of this product and find out why it
          could be the right choice for your needs.
        </p>
      </section>
    </main>
  );
}

export default Product;
