import {
	Box,
	CardContent,
	Chip,
	Stack,
	Tooltip,
	Typography,
} from "@mui/material";
import { useState } from "react";
import EmptyCard from "../EmptyCard";
import SoldierFormDialog from "./SoldierFormDialog";
import SoldierInfoDialog from "./SoldierInfoDialog";

const SoldierCard = ({ soldier, setShowToast }) => {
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
				cardInfo={soldier}
				hoverBorderColor="primary.main"
			>
				<CardContent
					sx={{
						display: "flex",
						flexDirection: "column",
						flexGrow: 1,
						textAlign: { xs: "center", lg: "left" },
					}}
				>
					<Typography variant="h4" sx={{ fontWeight: "medium" }}>
						{soldier.name}
					</Typography>
					<Typography>ID : {soldier._id || "unknown"}</Typography>
					<Typography>Rank : {soldier.rank?.name || "Unknown rank"}</Typography>
					<Box sx={{ mt: "auto" }}>
						<Typography
							variant="caption"
							sx={{ display: "block", fontWeight: 600, mb: 0.5 }}
						>
							Limitations:
						</Typography>
						{!soldier.limitations?.length ? (
							<Chip
								label="None"
								sx={{ fontSize: "0.75rem" }}
								size="small"
							></Chip>
						) : (
							<Stack
								direction="row"
								spacing={0.5}
								useFlexGap
								sx={{
									justifyContent: { xs: "center", lg: "flex-start" },
									flexWrap: "wrap",
								}}
							>
								{soldier.limitations.slice(0, 2).map((limit) => (
									<Chip
										key={limit}
										label={limit}
										size="small"
										variant="outlined"
										sx={{ fontSize: "0.75rem" }}
									/>
								))}
								{soldier.limitations.length > 2 && (
									<Tooltip
										title={soldier.limitations.slice(2).join(", ")}
										arrow
										enterTouchDelay={0}
										leaveTouchDelay={1500}
									>
										<Chip
											clickable
											label={`+${soldier.limitations.length - 2} more`}
											size="small"
											color="primary"
											sx={{ fontSize: "0.75rem", cursor: "pointer" }}
										/>
									</Tooltip>
								)}
							</Stack>
						)}
					</Box>
				</CardContent>
			</EmptyCard>

			{isDetailsOpen && (
				<SoldierInfoDialog
					selectedSoldier={soldier}
					setIsDetailsOpen={setIsDetailsOpen}
					isEditDialogOpen={isEditDialogOpen}
					setIsEditDialogOpen={setIsEditDialogOpen}
					isDetailsOpen={isDetailsOpen}
					onSuccess={() =>
						onSuccess({
							isOpen: true,
							message: "Soldier deleted successfully!",
							severity: "success",
							isDelete: true,
						})
					}
					onError={(error) => {
						setShowToast({
							isOpen: true,
							message:
								error.message || "Failed to delete soldier. Please try again.",
							severity: "error",
						});
					}}
				/>
			)}

			{isEditDialogOpen && (
				<SoldierFormDialog
					isOpen={isEditDialogOpen}
					setIsOpen={setIsEditDialogOpen}
					soldier={soldier}
					onSuccess={onSuccess}
				/>
			)}
		</>
	);
};

export default SoldierCard;
