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
	onSuccess,
	onError,
}) => {
	const { deleteMutation, isMutating } = useResourceMutations("soldiers");

	const onDelete = (soldierId) => {
		deleteMutation.mutate(soldierId, {
			onSuccess: () => {
				onSuccess?.();
			},
			onError: (error) => {
				onError?.(error);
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
					disabled={isMutating}
				>
					{isMutating ? "Deleting..." : "Delete"}
				</Button>
				<Button onClick={() => setIsDetailsOpen(false)}>Close</Button>
			</DialogActions>
		</Dialog>
	);
};

export default SoldierInfoDialog;
