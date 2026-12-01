import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import type { Customer } from "../types";
import { addCustomer } from "../customerapi";
import CustomerForm from "./CustomerForm";

type addCustomerProps = {
  fetchCustomers: () => void;
};

export default function AddCustomer(props: addCustomerProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [customer, setCustomer] = useState<Customer>({} as Customer);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = () => {
    addCustomer(customer)
      .then(props.fetchCustomers)
      .catch((err) => console.error(err));
    handleClose();
  };

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        New customer
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New customer</DialogTitle>
        <CustomerForm customer={customer} setCustomer={setCustomer} />
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
