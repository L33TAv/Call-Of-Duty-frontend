import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	IconButton,
	Stack,
	Tooltip,
} from "@mui/material";
import { useState } from "react";

const RowActions = ({
	row,
	onEdit,
	onDelete,
	type,
	isDisabled = false,
	disabledReason = "",
}) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Stack direction="row" spacing={1}>
				<Tooltip title={isDisabled ? disabledReason : "Edit"}>
					<span>
						<IconButton
							size="small"
							onClick={() => onEdit(row)}
							disabled={isDisabled}
						>
							<EditIcon fontSize="small" />
						</IconButton>
					</span>
				</Tooltip>

				<Tooltip title={isDisabled ? disabledReason : "Delete"}>
					<span>
						<IconButton
							size="small"
							disabled={isDisabled}
							color="error"
							onClick={() => setIsOpen(true)}
						>
							<DeleteIcon fontSize="small" />
						</IconButton>
					</span>
				</Tooltip>
			</Stack>
			<Dialog
				open={isOpen}
				onClose={() => {
					setIsOpen(false);
				}}
			>
				<DialogTitle sx={{ textAlign: "center" }}>Delete {type}</DialogTitle>

				<DialogContent sx={{ textAlign: "center" }}>
					<DialogContentText>
						You are going to delete {type} {row.original?._id}
					</DialogContentText>
				</DialogContent>

				<DialogActions sx={{ justifyContent: "center" }}>
					<Button onClick={() => setIsOpen(false)}>Cancel</Button>

					<Button
						onClick={() => {
							onDelete(row);
							setIsOpen(false);
						}}
						variant="contained"
						color="error"
						autoFocus
					>
						Delete
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

export default RowActions;
