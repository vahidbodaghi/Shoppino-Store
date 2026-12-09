
import { FiTruck, FiPhone, FiTag } from "react-icons/fi";

import useFetch from "../../Lib/Hooks/useFetch";

function Topbar() {
  const {
    data: shipping,
    loading: shippingLoading,
    error: shippingError,
  } = useFetch("settings/shipping");

  const { data: discount, loading: discountLoading } =
    useFetch("settings/discount");

  const { data: store } = useFetch("settings/general");

  const shippingMinimum = shipping?.freeShippingMinimum ?? 50;

  const showDiscount =
    !discountLoading &&
    discount?.enabled &&
    discount?.isActive &&
    discount?.showInTopbar;

  const discountMessage = () => {
    if (!discount) return "";

    const value =
      discount.discountType === "percentage"
        ? `${discount.discountValue}% OFF`
        : `$${discount.discountValue} OFF`;

    return discount.code
      ? `${value} - Use code ${discount.code}`
      : value;
  };

  return (
    <div className="bg-[#6425ff] text-white">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">

        <div className="flex items-center gap-2 text-xs sm:text-sm">
          {showDiscount ? (
            <>
              <FiTag className="shrink-0 text-[#ffe5a5]" />
              <span>
                {discount.title}: {discountMessage()}
              </span>
            </>
          ) : (
            <>
              <FiTruck className="shrink-0 text-[#a6f7e2]" />
              <span>
                {shippingLoading
                  ? "Loading shipping information..."
                  : shippingError
                    ? "Shipping information unavailable"
                    : shipping?.enabled
                      ? `Free shipping on orders over $${shippingMinimum}`
                      : "Shipping information"}
              </span>
            </>
          )}
        </div>

        {store?.phone && (
          <div className="hidden items-center gap-2 text-sm sm:flex">
            <FiPhone className="text-[#ffe5a5]" />
            <span>{store.phone}</span>
          </div>
        )}

      </div>
    </div>
  );
}

export default Topbar;
