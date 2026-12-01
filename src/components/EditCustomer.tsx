import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import type { Customer } from "../types";
import { updateCustomer } from "../customerapi";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import CustomerForm from "./CustomerForm";
import Tooltip from "@mui/material/Tooltip";

type editCustomerProps = {
  fetchCustomers: () => void;
  customer: Customer;
};

export default function EditCustomer(props: editCustomerProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [customer, setCustomer] = useState<Customer>({} as Customer);

  const handleClickOpen = () => {
    setOpen(true);
    setCustomer({
      firstname: props.customer.firstname,
      lastname: props.customer.lastname,
      email: props.customer.email,
      phone: props.customer.phone,
      streetaddress: props.customer.streetaddress,
      postcode: props.customer.postcode,
      city: props.customer.city
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = () => {
    updateCustomer(customer, props.customer._links?.self.href || "")
      .then(props.fetchCustomers)
      .catch((err) => console.error(err));
    handleClose();
  };

  return (
    <>
      <Tooltip title="Edit">
        <IconButton onClick={handleClickOpen}>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Edit customer</DialogTitle>
        <CustomerForm customer={customer} setCustomer={setCustomer} />
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
