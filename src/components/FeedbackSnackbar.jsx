import DeleteIcon from "@mui/icons-material/Delete";
import { Alert, Snackbar } from "@mui/material";

const FeedbackSnackbar = ({ handleShowToast, showToast }) => {
	return (
		<Snackbar
			open={showToast.isOpen}
			autoHideDuration={2000}
			onClose={() => handleShowToast((prev) => ({ ...prev, isOpen: false }))}
			anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
		>
			<Alert
				onClose={() => handleShowToast((prev) => ({ ...prev, isOpen: false }))}
				severity={showToast?.severity || "info"}
				variant="filled"
				icon={
					showToast?.isDelete ? <DeleteIcon fontSize="inherit" /> : undefined
				}
				sx={{ width: "100%" }}
			>
				{showToast?.message}
			</Alert>
		</Snackbar>
	);
};

export default FeedbackSnackbar;
