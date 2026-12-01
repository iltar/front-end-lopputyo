import { useEffect, useState } from "react";
import type { Customer } from "../types";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { deleteCustomer, getCustomers } from "../customerapi";
import AddCustomer from "./AddCustomer";
import type { GridRenderCellParams } from "@mui/x-data-grid";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Snackbar from "@mui/material/Snackbar";
import EditCustomer from "./EditCustomer";
import AddTraining from "./AddTraining";
import Tooltip from "@mui/material/Tooltip";

export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [showDeleteMessage, setShowDeleteMessage] = useState<boolean>(false);

  const columns: GridColDef[] = [
    { field: "firstname", headerName: "First Name", flex: 2, hideable: false },
    { field: "lastname", headerName: "Last Name", flex: 2, hideable: false },
    { field: "email", headerName: "Email", flex: 3 },
    { field: "phone", headerName: "Phone", flex: 2 },
    { field: "streetaddress", headerName: "Street Address", flex: 3 },
    { field: "postcode", headerName: "Post Code", flex: 2 },
    { field: "city", headerName: "City", flex: 2 },
    {
      field: "_links.self.href",
      headerName: "",
      flex: 3,
      sortable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) => (
        <>
          <EditCustomer fetchCustomers={fetchCustomers} customer={params.row} />
          <Tooltip title="Delete">
            <IconButton
              onClick={() => handleDelete(params.row._links.self.href)}
            >
              <DeleteIcon color="error" />
            </IconButton>
          </Tooltip>
          <AddTraining fetchCustomers={fetchCustomers} customer={params.row} />
        </>
      )
    }
  ];

  const fetchCustomers = () => {
    getCustomers()
      .then((data) => setCustomers(data._embedded.customers))
      .catch((err) => console.error(err));
  };

  const handleDelete = (url: string) => {
    if (window.confirm("Are you sure?")) {
      deleteCustomer(url)
        .then(() => {
          fetchCustomers();
          setShowDeleteMessage(true);
        })
        .catch((err) => console.error(err));
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <>
      <AddCustomer fetchCustomers={fetchCustomers} />
      <div style={{ width: "100%", marginTop: 5 }}>
        <DataGrid
          rows={customers}
          columns={columns}
          getRowId={(row) => row._links.self.href}
        />
      </div>
      <Snackbar
        open={showDeleteMessage}
        message="Customer deleted"
        autoHideDuration={3000}
        onClose={() => setShowDeleteMessage(false)}
      />
    </>
  );
}
