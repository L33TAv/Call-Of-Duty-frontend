import AddIcon from "@mui/icons-material/Add";
import { Button } from "@mui/material";
import { useState } from "react";
import DutyFormDialog from "../components/duties/DutyFormDialog";

const AddDutiesButton = ({ setShowToast }) => {
	const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

	return (
		<>
			<Button
				onClick={() => setIsAddDialogOpen(true)}
				variant="contained"
				color="secondary"
				size="small"
				startIcon={<AddIcon />}
				sx={{
					fontSize: "15px",
					px: 2.5,
					py: 1,
					mx: 2,
				}}
			>
				Add a duty
			</Button>

			<DutyFormDialog
				isOpen={isAddDialogOpen}
				setIsOpen={setIsAddDialogOpen}
				setShowToast={setShowToast}
			/>
		</>
	);
};

export default AddDutiesButton;
