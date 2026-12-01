import type { Training } from "../types";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { deleteTraining, getTrainings } from "../trainingapi";
import dayjs from "dayjs";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";

export default function CustomerList() {
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [showDeleteMessage, setShowDeleteMessage] = useState<boolean>(false);

  const columns: GridColDef[] = [
    {
      field: "date",
      headerName: "Date",
      flex: 3,
      renderCell: (params: GridRenderCellParams) => (
        <>{dayjs(params.row.date).format("D.M.YYYY hh:mm")}</>
      )
    },
    { field: "duration", headerName: "Duration", flex: 1 },
    { field: "activity", headerName: "Activity", flex: 2 },
    {
      field: "customer",
      headerName: "Customer",
      flex: 2,
      renderCell: (params: GridRenderCellParams) =>
        params.row.customer.firstname + " " + params.row.customer.lastname
    },
    {
      field: "id",
      headerName: "",
      flex: 1,
      sortable: false,
      hideable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Tooltip title="Delete">
          <IconButton
            aria-label="delete"
            onClick={() => handleDelete(params.row.id)}
          >
            <DeleteIcon color="error" />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  const fetchTrainings = () => {
    getTrainings()
      .then((data) => setTrainings(data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure?")) {
      deleteTraining(id)
        .then(() => {
          fetchTrainings();
          setShowDeleteMessage(true);
        })
        .catch((err) => console.error(err));
    }
  };

  useEffect(() => {
    fetchTrainings();
  }, []);

  return (
    <>
      <div style={{ width: "100%", marginTop: 5 }}>
        <DataGrid
          rows={trainings}
          columns={columns}
          getRowId={(row) => row.id}
        />
      </div>
      <Snackbar
        open={showDeleteMessage}
        message="Training deleted"
        autoHideDuration={3000}
        onClose={() => setShowDeleteMessage(false)}
      />
    </>
  );
}
