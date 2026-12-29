import { Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import { useState } from "react";
import LocationMap from "../LocationMap";

const GoToMapButton = ({ selectedDuty }) => {
	const [isMapDialogOpen, setIsMapDialogOpen] = useState(false);

	const [lon, lat] = selectedDuty?.location?.coordinates ?? [];

	return (
		<>
			<Button
				color="warning"
				onClick={() => {
					setIsMapDialogOpen(true);
				}}
			>
				Show On Map
			</Button>
			<Dialog
				open={isMapDialogOpen}
				onClose={() => setIsMapDialogOpen(false)}
				fullWidth
				sx={{
					"& .MuiDialog-paper": {
						maxWidth: {
							xs: "95%",
							sm: "500px",
							md: "700px",
						},
					},
				}}
			>
				<DialogTitle>{selectedDuty?.name} in Map view</DialogTitle>
				<DialogContent>
					<LocationMap lon={lon} lat={lat} />
				</DialogContent>
				<Button
					onClick={() => setIsMapDialogOpen(false)}
					sx={{
						alignSelf: "flex-end",
						mr: 3,
						mb: 1,
					}}
				>
					Close
				</Button>
			</Dialog>
		</>
	);
};

export default GoToMapButton;
