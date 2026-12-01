import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import { useState } from "react";
import type { Customer, Training } from "../types";
import { addTraining } from "../trainingapi";
import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimeField } from "@mui/x-date-pickers/DateTimeField";
import dayjs from "dayjs";
import Snackbar from "@mui/material/Snackbar";
import Tooltip from "@mui/material/Tooltip";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";

type addTrainingProps = {
  fetchCustomers: () => void;
  customer: Customer;
};

export default function AddTraining(props: addTrainingProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [showAddedMessage, setShowAddedMessage] = useState<boolean>(false);
  const [training, setTraining] = useState<Training>({} as Training);

  const handleClickOpen = () => {
    setOpen(true);
    setTraining({
      ...training,
      customer: props.customer._links?.self.href
    });
  };

  const handleClose = () => {
    setShowAddedMessage(true);
    setOpen(false);
  };

  const handleSubmit = () => {
    console.log(training.customer);
    addTraining(training)
      .then(props.fetchCustomers)
      .catch((err) => console.error(err));
    handleClose();
  };

  return (
    <>
      <Tooltip title="Add training">
        <IconButton onClick={handleClickOpen}>
          <AddIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          New training for {props.customer.firstname} {props.customer.lastname}
        </DialogTitle>
        <DialogContent>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateTimeField
              required
              disablePast
              margin="dense"
              label="Date and time"
              format="L HH:mm"
              defaultValue={dayjs()}
              onChange={(e) =>
                setTraining({ ...training, date: dayjs(e).toISOString() })
              }
            />
          </LocalizationProvider>
          <TextField
            required
            margin="dense"
            label="Duration (minutes)"
            value={training.duration}
            type="number"
            fullWidth
            variant="standard"
            onChange={(e) =>
              setTraining({ ...training, duration: parseInt(e.target.value) })
            }
          />
          <InputLabel id="activity">Activity</InputLabel>
          <Select
            required
            id="activity"
            margin="dense"
            value={training.activity}
            fullWidth
            variant="standard"
            onChange={(e: SelectChangeEvent) =>
              setTraining({ ...training, activity: e.target.value as string })
            }
          >
            <MenuItem value={"Fitness"}>Fitness</MenuItem>
            <MenuItem value={"Gym Training"}>Gym Training</MenuItem>
            <MenuItem value={"Spinning"}>Spinning</MenuItem>
            <MenuItem value={"Zumba"}>Zumba</MenuItem>
          </Select>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Save</Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={showAddedMessage}
        message="Training added"
        autoHideDuration={3000}
        onClose={() => setShowAddedMessage(false)}
      />
    </>
  );
}
