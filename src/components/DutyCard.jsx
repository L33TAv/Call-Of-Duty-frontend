import { Box, CardContent, Chip, Stack, Typography } from "@mui/material";
import EmptyCard from "./EmptyCard";

const DutyCard = ({ duty, onSelect }) => {
	return (
		<EmptyCard onSelect={onSelect} cardInfo={duty} isDuty={true}>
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
					<Typography>Description: {duty.description || "unknown"}</Typography>
					<Typography>
						Location: {duty.location?.coordinates?.join(",") || "Unknown"}
					</Typography>
				</Stack>
			</CardContent>
		</EmptyCard>
	);
};

export default DutyCard;
