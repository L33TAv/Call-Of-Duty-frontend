import {
	Box,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Typography,
} from "@mui/material";
import useResourceMutations from "../../hooks/useResourceMutation";
import GoToMapButton from "./GoToMapButton";

const DutyInfoDialog = ({
	selectedDuty,
	isEditDialogOpen,
	setIsEditDialogOpen,
	setIsDetailsOpen,
	isDetailsOpen,
	setShowToast,
}) => {
	const { deleteMutation } = useResourceMutations("duties");

	const onDelete = (dutyId) => {
		deleteMutation.mutate(dutyId, {
			onSuccess: () => {
				setIsDetailsOpen(false);
				setShowToast({
					isOpen: true,
					message: "Duty deleted successfully!",
					severity: "success",
					isDelete: true,
				});
			},
			onError: (error) => {
				setShowToast({
					isOpen: true,
					message: error.message || "Failed to delete duty. Please try again.",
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
			<DialogTitle>{selectedDuty?.name}</DialogTitle>
			<DialogContent dividers>
				<Typography variant="body2" sx={{ mb: 1 }}>
					<strong>ID:</strong> {selectedDuty?._id}
				</Typography>
				<Typography variant="body2" sx={{ mb: 1 }}>
					<strong>Description:</strong> {selectedDuty?.description || "None"}
				</Typography>
				<Typography variant="body2" sx={{ mb: 1 }}>
					<strong>Coordinates: </strong>
					{selectedDuty?.location?.coordinates?.join(", ") || "Unknown"}
				</Typography>
				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Constraints:</strong>{" "}
					{selectedDuty?.constraints?.join(", ") || "None"}
				</Typography>
				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Start Time:</strong>{" "}
					{selectedDuty?.startTime
						? new Date(selectedDuty?.startTime).toLocaleString()
						: "Unknown"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>End Time:</strong>{" "}
					{selectedDuty?.endTime
						? new Date(selectedDuty?.endTime).toLocaleString()
						: "Unknown"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Soldiers Required:</strong>{" "}
					{selectedDuty?.soldiersRequired ?? "Unknown"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Value:</strong> {selectedDuty?.value ?? "Unknown"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Soldiers:</strong>
					{selectedDuty?.soldiers?.length > 0
						? selectedDuty?.soldiers.join(", ")
						: " None assigned"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Minimum Rank:</strong>{" "}
					{selectedDuty?.minRank ?? " Not assigned"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>Maximum Rank:</strong>{" "}
					{selectedDuty?.maxRank ?? " Not assigned"}
				</Typography>

				<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
					<strong>status:</strong> {selectedDuty?.status ?? " Not assigned"}
				</Typography>
			</DialogContent>
			<DialogActions sx={{ justifyContent: "space-between", px: 2 }}>
				<GoToMapButton selectedDuty={selectedDuty} />
				<Box sx={{ display: "flex", gap: 1 }}>
					<Button
						color="info"
						onClick={() => setIsEditDialogOpen(true)}
						disabled={isEditDialogOpen || selectedDuty?.status === "scheduled"}
					>
						Edit
					</Button>
					<Button
						color="error"
						onClick={() => onDelete(selectedDuty._id)}
						disabled={
							deleteMutation.isPending || selectedDuty?.status === "scheduled"
						}
					>
						{deleteMutation.isPending ? "Deleting..." : "Delete"}
					</Button>
					<Button onClick={() => setIsDetailsOpen(false)}>Close</Button>
				</Box>
			</DialogActions>
		</Dialog>
	);
};

export default DutyInfoDialog;
