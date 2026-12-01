import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import type { Customer } from "../types";
import React from "react";

type customerFormProps = {
  customer: Customer;
  setCustomer: React.Dispatch<React.SetStateAction<Customer>>;
};

export default function customerForm(props: customerFormProps) {
  return (
    <>
      <DialogContent>
        <TextField
          required
          margin="dense"
          label="First Name"
          value={props.customer.firstname}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, firstname: e.target.value })
          }
        />
        <TextField
          required
          margin="dense"
          label="Last name"
          value={props.customer.lastname}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, lastname: e.target.value })
          }
        />
        <TextField
          required
          margin="dense"
          label="Email"
          value={props.customer.email}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, email: e.target.value })
          }
        />
        <TextField
          required
          margin="dense"
          label="Phone"
          value={props.customer.phone}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, phone: e.target.value })
          }
        />
        <TextField
          required
          margin="dense"
          label="Street Address"
          value={props.customer.streetaddress}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({
              ...props.customer,
              streetaddress: e.target.value
            })
          }
        />
        <TextField
          required
          margin="dense"
          label="Post code"
          value={props.customer.postcode}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, postcode: e.target.value })
          }
        />
        <TextField
          required
          margin="dense"
          label="City"
          value={props.customer.city}
          fullWidth
          variant="standard"
          onChange={(e) =>
            props.setCustomer({ ...props.customer, city: e.target.value })
          }
        />
      </DialogContent>
    </>
  );
}
