import {
	Alert,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	MenuItem,
	Stack,
	TextField,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { RANK_NAMES } from "../../constants";
import useResourceMutations from "../../hooks/useResourceMutation";
import { soldierValidation } from "./soldierValidation";

const EMPTY_SOLDIER_VALUES = {
	_id: "",
	name: "",
	rankName: "",
	limitations: "",
};

const SoldierFormDialog = ({
	soldier,
	setIsDetailsOpen,
	setIsOpen,
	isOpen,
	setShowToast,
}) => {
	const isEdit = Boolean(soldier?._id);

	const {
		register,
		handleSubmit,
		reset,
		setError,
		watch,
		clearErrors,
		formState: { errors },
	} = useForm({
		defaultValues: EMPTY_SOLDIER_VALUES,
	});

	const { postMutation, patchMutation } = useResourceMutations("soldiers");

	const onSubmit = (data) => {
		const mutationOptions = {
			onSuccess: () => {
				if (isEdit && setIsDetailsOpen) {
					setIsDetailsOpen(false);
				}

				setIsOpen(false);

				reset();

				setShowToast({
					isOpen: true,
					message: isEdit
						? "Soldier updated successfully!"
						: "Soldier added successfully!",
					severity: "success",
				});
			},
			onError: (error) => {
				if (error.message === "Resource already exists") {
					setError("_id", {
						type: "server",
						message: "This ID is already registered in the system.",
					});
				} else if (error.message === "Validation error has occurred") {
					setError("root", {
						type: "server",
						message: "There was a validation error. Please try again later.",
					});
				} else {
					setError("root", {
						type: "server",
						message: "Something went wrong. Please try again later.",
					});
				}
			},
		};

		if (isEdit) {
			patchMutation.mutate({ data, id: soldier?._id }, mutationOptions);
		} else {
			postMutation.mutate(data, mutationOptions);
		}
	};

	const handleClose = () => {
		clearErrors();
		reset();
		setIsOpen(false);
	};

	useEffect(() => {
		if (!isOpen) return;
		if (isEdit) {
			reset({
				name: soldier.name ?? "",
				rankName: soldier.rank?.name ?? "",
				limitations: soldier.limitations?.join(", ") ?? "",
			});
		} else {
			reset(EMPTY_SOLDIER_VALUES);
		}
	}, [isOpen, isEdit, soldier, reset]);

	return (
		<Dialog open={isOpen} onClose={handleClose} maxWidth="xs" fullWidth>
			<DialogTitle>{isEdit ? "Edit Soldier" : "Add a New Soldier"}</DialogTitle>
			<form onSubmit={handleSubmit(onSubmit)}>
				<DialogContent>
					<Stack spacing={3}>
						{errors.root && (
							<Alert severity="error">{errors.root.message}</Alert>
						)}

						<TextField
							label="Name"
							fullWidth
							{...register("name", soldierValidation.name)}
							error={!!errors.name}
							helperText={errors.name?.message}
						></TextField>

						<TextField
							{...register("rankName", soldierValidation.rankName)}
							select
							value={watch("rankName") ?? ""}
							label="Rank"
							error={!!errors.rankName}
							helperText={errors.rankName?.message}
						>
							<MenuItem value="" disabled>
								Select a rank
							</MenuItem>
							{RANK_NAMES.map((rank) => {
								return (
									<MenuItem key={rank} value={rank}>
										{rank}
									</MenuItem>
								);
							})}
						</TextField>

						{!isEdit && (
							<TextField
								label="Id"
								fullWidth
								{...register("_id", soldierValidation.id)}
								error={!!errors._id}
								helperText={errors._id?.message}
							></TextField>
						)}

						<TextField
							label="Limitations"
							fullWidth
							{...register(
								"limitations",
								soldierValidation.limitations(isEdit),
							)}
						></TextField>
					</Stack>
				</DialogContent>
				<DialogActions>
					<Button
						type="submit"
						variant="contained"
						color="primary"
						disabled={postMutation.isPending}
					>
						{postMutation.isPending ? "Saving..." : "Submit"}
					</Button>
					<Button onClick={handleClose} color="inherit">
						Cancel
					</Button>
				</DialogActions>
			</form>
		</Dialog>
	);
};

export default SoldierFormDialog;
