import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Typography,
} from "@mui/material";

const SoldierInfoDialog = ({
	selectedSoldier,
	setSelectedSoldier,
	onDelete,
	deleteMutation,
	isEditDialogOpen,
	setIsEditDialogOpen,
}) => {
	return (
		<Dialog
			open={Boolean(selectedSoldier.isDetailsOpen)}
			onClose={() =>
				setSelectedSoldier({ ...selectedSoldier, isDetailsOpen: false })
			}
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
			<DialogTitle>{selectedSoldier?.name}</DialogTitle>
			<DialogContent dividers>
				<Typography variant="body2" sx={{ mb: 1 }}>
					<strong>ID:</strong> {selectedSoldier?._id}
				</Typography>
				<Typography variant="body2" sx={{ mb: 1 }}>
					<strong>Rank:</strong> {selectedSoldier?.rank?.name || "Unknown"}
				</Typography>
				<Typography variant="body2">
					<strong>Limitations:</strong>
				</Typography>
				<Typography variant="body2" color="text.secondary">
					{selectedSoldier?.limitations?.join(", ") || "None"}
				</Typography>
			</DialogContent>
			<DialogActions>
				<Button
					color="info"
					onClick={() => {
						setIsEditDialogOpen(true);
					}}
					disabled={isEditDialogOpen}
				>
					Edit
				</Button>
				<Button
					color="error"
					onClick={() => {
						onDelete(selectedSoldier._id);
					}}
					disabled={deleteMutation.isPending}
				>
					{deleteMutation.isPending ? "Deleting..." : "Delete"}
				</Button>
				<Button
					onClick={() =>
						setSelectedSoldier({ ...selectedSoldier, isDetailsOpen: false })
					}
				>
					Close
				</Button>
			</DialogActions>
		</Dialog>
	);
};

export default SoldierInfoDialog;
