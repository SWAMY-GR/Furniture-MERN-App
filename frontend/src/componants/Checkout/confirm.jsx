import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import { Box, DialogTitle, Typography } from "@mui/material";
import { useState } from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";

export default function FormDialog({
  paymentvalue,
  onConfirm, // ⭐ This is the function we call to place an order
}) {
  const [open, setOpen] = useState(false);
  const [paymentmethod, setpaymentmethod] = useState("");
  const [cardInput, setCardInput] = useState("");
  const [loading, setLoading] = useState(false);

  let maxLength = 16;

  const Years = [
    "2024",
    "2025",
    "2026",
    "2027",
    "2028",
    "2029",
    "2030",
    "2031",
    "2032",
    "2033",
  ];

  const Months = [
    "1","2","3","4","5","6","7","8","9","10","11","12",
  ];

  // Limit Credit/Visa number
  const handleCardInput = (e) => {
    let value = e.target.value;
    if (value.length <= maxLength) setCardInput(value);
  };

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => {
    if (!loading) setOpen(false);
  };

  // ⭐ FINAL confirm button → calls parent submitOrder()
  const handleFinalConfirm = async () => {
    setLoading(true);

    // SIMPLE validation for card
    if (paymentvalue === "Credit") {
      if (paymentmethod === "") {
        alert("Select a payment method");
        setLoading(false);
        return;
      }

      // For credit/visa, validate card
      if (paymentmethod !== "Paypal") {
        if (cardInput.length < 16) {
          alert("Enter full card number (16 digits)");
          setLoading(false);
          return;
        }
      }
    }

    // ⭐ Call parent order submit
    await onConfirm();

    setLoading(false);
    setOpen(false); // close only after order is placed
  };

  return (
    <Box>
      <Button
        sx={{
          fontSize: "12px",
          mx: "10px",
          backgroundColor: "#AC8C5B",
          fontWeight: "200",
          cursor: "pointer",
          color: "#FFF",
          padding: "5px 20px",
          borderRadius: "20px",
          ":hover": {
            color: "#AC8C5B",
            outline: "1px solid #AC8C5B",
          },
        }}
        onClick={handleClickOpen}
      >
        Place Order Now
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle sx={{ width: { xs: "fit-content", md: "500px" } }}>
          Confirm Order Payment
        </DialogTitle>

        <DialogContent>
          {/* CASH METHOD */}
          {paymentvalue === "Cash" && (
            <>
              <Typography fontWeight="500">
                Do you want to pay Cash on Delivery?
              </Typography>
              <Typography fontWeight="500">
                Additional ₹12 will be added for COD service.
              </Typography>
            </>
          )}

          {/* CREDIT / VISA / PAYPAL */}
          {paymentvalue === "Credit" && (
            <>
              <FormControl>
                <FormLabel>Select Payment Method</FormLabel>
                <RadioGroup defaultValue={paymentmethod} row>
                  <FormControlLabel
                    value="Credit"
                    control={<Radio />}
                    label="Credit"
                    onClick={() => setpaymentmethod("Credit")}
                  />
                  <FormControlLabel
                    value="Visa"
                    control={<Radio />}
                    label="Visa"
                    onClick={() => setpaymentmethod("Visa")}
                  />
                  <FormControlLabel
                    value="Paypal"
                    control={<Radio />}
                    label="Paypal"
                    onClick={() => setpaymentmethod("Paypal")}
                  />
                </RadioGroup>
              </FormControl>

              {/* CREDIT / VISA FORM */}
              {(paymentmethod === "Credit" || paymentmethod === "Visa") && (
                <>
                  <Box display="flex" alignItems="center">
                    <Typography>
                      Enter your {paymentmethod} card details
                    </Typography>
                  </Box>

                  <TextField
                    autoFocus
                    margin="dense"
                    placeholder="Card Holder Name"
                    fullWidth
                    variant="standard"
                  />

                  <TextField
                    value={cardInput}
                    onChange={handleCardInput}
                    margin="dense"
                    placeholder="xxxx-xxxx-xxxx-xxxx"
                    type="number"
                    fullWidth
                    variant="standard"
                  />

                  <Box display="flex" width="100%">
                    <select
                      style={{
                        width: "50%",
                        fontSize: "12px",
                        margin: "10px",
                        padding: "12px",
                      }}
                    >
                      {Months.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>

                    <select
                      style={{
                        width: "50%",
                        fontSize: "12px",
                        margin: "10px",
                        padding: "12px",
                      }}
                    >
                      {Years.map((y) => (
                        <option key={y}>{y}</option>
                      ))}
                    </select>
                  </Box>
                </>
              )}

              {/* PAYPAL */}
              {paymentmethod === "Paypal" && (
                <>
                  <Typography>Enter your PayPal Email</Typography>
                  <TextField
                    margin="dense"
                    placeholder="Email"
                    type="email"
                    fullWidth
                    variant="standard"
                  />
                </>
              )}
            </>
          )}
        </DialogContent>

        <DialogActions>
          <Button disabled={loading} onClick={handleClose}>
            Cancel
          </Button>

          <Button disabled={loading} onClick={handleFinalConfirm}>
            {loading ? "Processing..." : "Confirm"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
