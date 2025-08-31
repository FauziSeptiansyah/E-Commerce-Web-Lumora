import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "../pages/auth/SignIn";
import SignUp from "../pages/auth/SignUp";
import ForgetPass from "../pages/auth/ForgetPass";
import NewPass from "../pages/auth/NewPass";
import Home from "../pages/Home";
import ListProduct from "../pages/ListProduct";
import DetailProduct from "../pages/DetailProduct";
import Cart from "../pages/Cart";
import Transaction from "../pages/Transaction";
import Account from "../pages/Account";
import AddressBook from "../pages/AddressBook";
import Wishlist from "../pages/Wishlist";
import OrderStatus from "../pages/OrderStatus";
import DetailOrder from "../pages/DetailOrder";
import ListVoucher from "../pages/ListVoucher";
import Stores from "../pages/Stores";
import About from "../pages/About";
import Collection from "../pages/Collection";
import Campaign from "../pages/Campaign";
import DetailCampaignItem from "../pages/DetailCampaign";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import TermsOfService from "../pages/TermsOfService";

const Routers = () => {
  return (
    <Router>
      <Routes>
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/forget-password" element={<ForgetPass />} />
        <Route path="/new-password" element={<NewPass />} />
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<ListProduct />} />
        <Route path="/detail-product" element={<DetailProduct />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/account" element={<Account />} />
        <Route path="/address-book" element={<AddressBook />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/order-status" element={<OrderStatus />} />
        <Route path="/detail-order" element={<DetailOrder />} />
        <Route path="/gift-card-voucher" element={<ListVoucher />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/about" element={<About />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/campaign" element={<Campaign />} />
        <Route path="/detail-campaign" element={<DetailCampaignItem />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
      </Routes>
    </Router>
  );
};

export default Routers;
