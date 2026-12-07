import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Typography,
} from "@mui/material";
import useResourceMutations from "../../hooks/useResourceMutation";

const SoldierInfoDialog = ({
	selectedSoldier,
	isEditDialogOpen,
	setIsEditDialogOpen,
	setIsDetailsOpen,
	isDetailsOpen,
	setShowToast,
}) => {
	const { deleteMutation } = useResourceMutations("soldiers");

	const onDelete = (soldierId) => {
		deleteMutation.mutate(soldierId, {
			onSuccess: () => {
				setIsDetailsOpen(false);
				setShowToast({
					isOpen: true,
					message: "Soldier deleted successfully!",
					severity: "success",
					isDelete: true,
				});
			},
			onError: (error) => {
				setShowToast({
					isOpen: true,
					message:
						error.message || "Failed to delete soldier. Please try again.",
					severity: "error",
				});
			},
		});
	};

	return (
		<Dialog
			open={isDetailsOpen}
			onClose={() => setIsDetailsOpen(false)}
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
					onClick={() => setIsEditDialogOpen(true)}
					disabled={isEditDialogOpen}
				>
					Edit
				</Button>
				<Button
					color="error"
					onClick={() => onDelete(selectedSoldier._id)}
					disabled={deleteMutation.isPending}
				>
					{deleteMutation.isPending ? "Deleting..." : "Delete"}
				</Button>
				<Button onClick={() => setIsDetailsOpen(false)}>Close</Button>
			</DialogActions>
		</Dialog>
	);
};

export default SoldierInfoDialog;
