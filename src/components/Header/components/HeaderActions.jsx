
import AccountButton from "./AccountButton";
import CartButton from "./CartButton";

function HeaderActions() {
  return (
    <div className="flex shrink-0 items-center gap-3">
      <AccountButton />
      <CartButton />
    </div>
  );
}

export default HeaderActions;
