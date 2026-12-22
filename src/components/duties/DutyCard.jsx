import { Box, CardContent, Chip, Stack, Typography } from "@mui/material";
import { useState } from "react";
import EmptyCard from "../EmptyCard";
import DutyFormDialog from "./DutyFormDialog";
import DutyInfoDialog from "./DutyInfoDialog";

const DutyCard = ({ duty, setShowToast }) => {
	const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
	const [isDetailsOpen, setIsDetailsOpen] = useState(false);

	const onSuccess = (toastOptions) => {
		setIsDetailsOpen(false);
		setShowToast(toastOptions);
		setIsEditDialogOpen(false);
	};

	return (
		<>
			<EmptyCard
				onSelect={setIsDetailsOpen}
				cardInfo={duty}
				additionalStyle={{
					"&:hover": {
						borderColor:
							duty.status === "scheduled" ? "primary.main" : "error.main",
					},
				}}
			>
				<CardContent
					sx={{
						display: "flex",
						flexDirection: "column",
						flexGrow: 1,
						gap: 1.5,
						textAlign: { xs: "center", lg: "left" },
					}}
				>
					<Box
						sx={{
							display: "flex",
							flexDirection: { xs: "column", sm: "row" },
							justifyContent: "space-between",
							alignItems: "center",
						}}
					>
						<Typography variant="h4" sx={{ fontWeight: "medium" }}>
							{duty.name}
						</Typography>

						<Chip
							label={duty.status || "Unknown"}
							size="small"
							variant="filled"
							color={duty.status === "scheduled" ? "primary" : "error"}
							sx={{
								fontSize: "0.75rem",
								textTransform: "capitalize",
								width: "fit-content",
							}}
						/>
					</Box>
					<Stack spacing={0.5}>
						<Typography>
							Description: {duty.description || "unknown"}
						</Typography>
						<Typography>
							Location: {duty.location?.coordinates.join(",") || "Unknown"}
						</Typography>
					</Stack>
				</CardContent>
			</EmptyCard>

			{isDetailsOpen && (
				<DutyInfoDialog
					selectedDuty={duty}
					setIsDetailsOpen={setIsDetailsOpen}
					isEditDialogOpen={isEditDialogOpen}
					setIsEditDialogOpen={setIsEditDialogOpen}
					isDetailsOpen={isDetailsOpen}
					onSuccess={() =>
						onSuccess({
							isOpen: true,
							message: "Duty deleted successfully!",
							severity: "success",
							isDelete: true,
						})
					}
					onError={(error) => {
						setShowToast({
							isOpen: true,
							message:
								error.message || "Failed to delete duty. Please try again.",
							severity: "error",
						});
					}}
				/>
			)}

			{isEditDialogOpen && (
				<DutyFormDialog
					isOpen={isEditDialogOpen}
					setIsOpen={setIsEditDialogOpen}
					duty={duty}
					onSuccess={onSuccess}
				/>
			)}
		</>
	);
};

export default DutyCard;
