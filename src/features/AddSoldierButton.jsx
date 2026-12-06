import AddIcon from "@mui/icons-material/Add";
import { Button } from "@mui/material";
import { useState } from "react";
import SoldierFormDialog from "../components/soldiers/SoldierFormDialog";

const AddSoldierButton = ({ setShowToast }) => {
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
				Add a soldier
			</Button>

			<SoldierFormDialog
				isOpen={isAddDialogOpen}
				setIsOpen={setIsAddDialogOpen}
				setShowToast={setShowToast}
			/>
		</>
	);
};

export default AddSoldierButton;
