import React, { useState } from "react";
import BannerSection from "../Home/HomeSections/bannerSection";
import ScrollToTop from "../../ExternalMethods/ScrollToTop";
import { Box, Button, Typography, TextField } from "@mui/material";
import PaddingOutlinedIcon from "@mui/icons-material/PaddingOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Link, useNavigate } from "react-router-dom";
import WestOutlinedIcon from "@mui/icons-material/WestOutlined";
import { useSelector } from "react-redux";
import FormDialog from "./confirm";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { Helmet } from "react-helmet";

// NEW IMPORTS
import jwtDecode from "jwt-decode";
import { usePlaceOrderMutation } from "../../services/orderApi";
import { toast } from "react-toastify";

const Check = () => {
  const Navigate = useNavigate();

  // form states
  const [paymentvalue, setpaymentvalue] = useState("Cash");
  const [Country, setCountry] = useState("");
  const [Town, setTown] = useState("");
  const [firstName, setfirstName] = useState("");
  const [LastName, setLastName] = useState("");
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState("");
  const [address, setaddress] = useState("");
  const [Code, setCode] = useState("");
  const [billingValid, setBillingValid] = useState(false);

  // Get cart
  const { SelectedProducts, disable } = useSelector((state) => state.Cart);

  // Get logged in user
  const token = localStorage.getItem("token");
  const user = token ? jwtDecode(token) : null;

  // API HOOK
  const [placeOrder] = usePlaceOrderMutation();

  // Total price handler
  let total = 0;
  function TotalPrice(product) {
    let subtotal = Math.floor(
      product.quantity * (product.discount ? product.sale : product.price)
    );
    total += subtotal;
    return subtotal;
  }

  // VALIDATE BILLING FUNCTION
  const validateBilling = () => {
    return (
      firstName.trim() &&
      LastName.trim() &&
      Email.trim() &&
      Phone.trim() &&
      Country &&
      address.trim() &&
      Town.trim() &&
      Code.trim()
    );
  };

  // SUBMIT ORDER FUNCTION
  const submitOrder = async () => {
    if (!user) {
      toast.error("Please login to place order!");
      Navigate("/Sign");
      return;
    }

    if (!validateBilling()) {
      toast.error("Please fill in all billing details!");
      return;
    }

    const finalTotal = disable ? Math.floor(total * 0.8 + 20) : total + 20;

    const orderData = {
      userId: user._id,
      items: SelectedProducts.map((item) => ({
        productId: item.id.toString(),
        name: item.Name,
        qty: item.quantity,
        price: item.discount ? item.sale : item.price,
        image: item.image,
        category: item.category,
      })),
      totalAmount: finalTotal,
      paymentMethod: paymentvalue,
      shippingAddress: {
        firstName,
        LastName,
        Email,
        Phone,
        Country,
        Town,
        address,
        Code,
      },
    };

    const res = await placeOrder(orderData);

    if (res.error) {
      toast.error("Order failed!");
    } else {
      toast.success("Order placed successfully!");
      Navigate("/profile");
    }
  };

  return (
    <>
      <Helmet>
        <title>Check Out</title>
      </Helmet>

      <ScrollToTop />
      <BannerSection PageName="CheckOut" />

      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Box sx={{ my: "50px", width: { xs: "90%", md: "75%" } }}>
          {/* Banners */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "#E9E7DB",
              borderRadius: "25px",
              my: "15px",
              p: "12px",
            }}
          >
            <PaddingOutlinedIcon
              sx={{ color: "#ac8c5b", fontSize: "18px", mx: "10px" }}
            />
            <Typography sx={{ fontSize: "14px" }}>Have a Coupon?</Typography>
            <input
              className="colorPlaceholder"
              type="text"
              placeholder="Enter your code"
              style={{
                marginLeft: 8,
                border: "none",
                background: "transparent",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "#E9E7DB",
              borderRadius: "25px",
              my: "15px",
              p: "12px",
            }}
          >
            <InfoOutlinedIcon
              sx={{ color: "#ac8c5b", fontSize: "18px", mx: "10px" }}
            />
            <Typography sx={{ fontSize: "14px" }}>
              Returning Customer?
            </Typography>
            <Link to="/" style={{ marginLeft: 6 }}>
              Click here to login
            </Link>
          </Box>
        </Box>

        {/* MAIN WRAPPER */}
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <Box
            sx={{
              width: { xs: "90%", md: "75%" },
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
            }}
          >
            {/* LEFT BILLING SECTION */}
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                border: "1px solid #E9E7DB",
                borderRadius: "15px",
                my: "30px",
              }}
            >
              <Box sx={{ m: "10px" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", m: "10px" }}>
                  Billing Details
                </Typography>

                <form style={{ width: "100%" }}>
                  {/* NAME */}
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <TextField
                      required
                      onChange={(e) => setfirstName(e.target.value)}
                      label="First Name"
                      sx={{
                        width: "49%",
                        backgroundColor: "#E9E7DB",
                        m: "10px",
                      }}
                    />

                    <TextField
                      required
                      onChange={(e) => setLastName(e.target.value)}
                      label="Last Name"
                      sx={{
                        width: "49%",
                        backgroundColor: "#E9E7DB",
                        m: "10px",
                      }}
                    />
                  </Box>

                  {/* EMAIL + PHONE */}
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <TextField
                      required
                      onChange={(e) => setEmail(e.target.value)}
                      label="Email"
                      sx={{
                        width: "49%",
                        backgroundColor: "#E9E7DB",
                        m: "10px",
                      }}
                    />

                    <TextField
                      required
                      onChange={(e) => setPhone(e.target.value)}
                      label="Phone"
                      type="number"
                      sx={{
                        width: "49%",
                        backgroundColor: "#E9E7DB",
                        m: "10px",
                      }}
                    />
                  </Box>

                  {/* COUNTRY */}
                  <Box sx={{ p: "10px" }}>
                    <FormControl
                      required
                      fullWidth
                      sx={{ backgroundColor: "#E9E7DB", borderRadius: "30px" }}
                    >
                      <InputLabel>Country</InputLabel>
                      <Select
                        value={Country}
                        label="Country"
                        onChange={(eo) => setCountry(eo.target.value)}
                      >
                        <MenuItem value="India">India</MenuItem>
                        <MenuItem value="USA">USA</MenuItem>
                        <MenuItem value="Canada">Canada</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>

                  {/* ADDRESS */}
                  <Box sx={{ p: "10px" }}>
                    <TextField
                      required
                      onChange={(e) => setaddress(e.target.value)}
                      label="Address"
                      sx={{ width: "100%", backgroundColor: "#E9E7DB" }}
                    />
                  </Box>

                  {/* TOWN + ZIP */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      p: "10px",
                    }}
                  >
                    <TextField
                      required
                      onChange={(e) => setTown(e.target.value)}
                      label="Town"
                      sx={{ width: "48%", backgroundColor: "#E9E7DB" }}
                    />

                    <TextField
                      required
                      onChange={(e) => setCode(e.target.value)}
                      label="Zip Code"
                      sx={{ width: "48%", backgroundColor: "#E9E7DB" }}
                    />
                  </Box>

                  {/* BUTTONS */}
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Button
                      sx={{ color: "#ac8c5b" }}
                      onClick={() => Navigate("/cart")}
                    >
                      <WestOutlinedIcon sx={{ mx: "5px" }} /> Return to Cart
                    </Button>

                    <Button
                      onClick={() => {
                        if (validateBilling()) {
                          // Proceed to order summary or enable order button
                          setBillingValid(true);
                          toast.success("Billing details saved!");
                        } else {
                          toast.error("Please fill in all billing details!");
                        }
                      }}
                      sx={{
                        backgroundColor: "#AC8C5B",
                        color: "#FFF",
                        p: "10px 40px",
                        borderRadius: "20px",
                        ":hover": {
                          color: "#AC8C5B",
                          outline: "1px solid #AC8C5B",
                        },
                      }}
                    >
                      Submit Billing Details
                    </Button>
                  </Box>
                </form>
              </Box>
            </Box>

            {/* RIGHT ORDER SUMMARY */}
            <Box
              sx={{
                width: { xs: "100%", md: "40%" },
                border: "1px solid #E9E7DB",
                borderRadius: "15px",
                my: "30px",
              }}
            >
              <Box sx={{ m: "20px" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Order Summary
                </Typography>

                {/* HEADERS */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>Product</Typography>
                  <Typography>Total</Typography>
                </Box>

                <Box sx={{ height: "1px", bgcolor: "#E9E7DB", my: 1 }} />

                {/* PRODUCTS */}
                {SelectedProducts.map((Product) => (
                  <Box
                    key={Product.id}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      color: "gray",
                    }}
                  >
                    <Box
                      sx={{
                        minWidth: "40%",
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <Typography>{Product.Name}</Typography>
                      <Typography>{Product.quantity}</Typography>
                    </Box>
                    <Typography>
                      ₹{Math.round(TotalPrice(Product) * 83)}
                    </Typography>
                  </Box>
                ))}

                <Box sx={{ height: "1px", bgcolor: "#E9E7DB", my: 1 }} />

                {/* SUMMARY */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>SubTotal</Typography>
                  <Typography>₹{Math.round(total * 83)}</Typography>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>Shipping</Typography>
                  <Typography>Free Shipping</Typography>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>Tax</Typography>
                  <Typography>₹00</Typography>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>Local Delivery</Typography>
                  <Typography>₹1660</Typography>
                </Box>

                {disable && (
                  <Box
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <Typography>Coupon Code</Typography>
                    <Typography>-20%</Typography>
                  </Box>
                )}

                <Box sx={{ height: "1px", bgcolor: "#E9E7DB", my: 1 }} />

                {/* TOTAL */}
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography>Total</Typography>
                  <Typography sx={{ color: "#ac8c5b", fontWeight: "bold" }}>
                    ₹
                    {Math.round(
                      (disable ? Math.floor(total * 0.8 + 20) : total + 20) * 83
                    )}
                  </Typography>
                </Box>

                {/* PAYMENT */}
                <FormControl sx={{ mt: 2 }}>
                  <FormLabel>Payment</FormLabel>
                  <RadioGroup defaultValue={paymentvalue}>
                    <FormControlLabel
                      value="Cash"
                      control={<Radio />}
                      label="Cash on delivery"
                      onClick={() => setpaymentvalue("Cash")}
                    />
                    <FormControlLabel
                      value="Credit"
                      control={<Radio />}
                      label="Credit/Visa/Paypal"
                      onClick={() => setpaymentvalue("Credit")}
                    />
                  </RadioGroup>
                </FormControl>

                {/* CONFIRM BUTTON */}
                {billingValid && (
                  <FormDialog
                    onConfirm={submitOrder}
                    {...{
                      paymentvalue,
                      Code,
                      address,
                      Phone,
                      Email,
                      LastName,
                      firstName,
                      Town,
                      Country,
                    }}
                  />
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default Check;
