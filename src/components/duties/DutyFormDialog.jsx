import {
	Alert,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Stack,
	TextField,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import useResourceMutations from "../../hooks/useResourceMutation";
import { dutyValidation } from "./dutyValidation";

const EMPTY_DUTY_VALUES = {
	name: "",
	description: "",
	location: {
		type: "Point",
		coordinates: "",
	},
	constraints: "",
	startTime: "",
	endTime: "",
	soldiersRequired: "",
	value: "",
	minRank: "",
	maxRank: "",
};

const toDateTimeLocal = (isoString) => {
	if (!isoString) return "";
	const date = new Date(isoString);
	const offsetMs = date.getTimezoneOffset() * 60_000;
	return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
};

const DutyFormDialog = ({
	duty,
	setIsDetailsOpen,
	setIsOpen,
	isOpen,
	setShowToast,
}) => {
	const isEdit = Boolean(duty?._id);

	const {
		register,
		handleSubmit,
		reset,
		setError,
		clearErrors,
		formState: { errors },
	} = useForm({
		defaultValues: EMPTY_DUTY_VALUES,
	});

	const { postMutation, patchMutation } = useResourceMutations("duties");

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
						? "Duty updated successfully!"
						: "Duty added successfully!",
					severity: "success",
				});
			},
			onError: (error) => {
				setError("root", {
					type: "server",
					message:
						error.message || "Something went wrong. Please try again later.",
				});
			},
		};
		const formattedData = {
			...data,
			startTime: data.startTime
				? new Date(data.startTime).toISOString()
				: undefined,
			endTime: data.endTime ? new Date(data.endTime).toISOString() : undefined,
		};

		const payload = Object.fromEntries(
			Object.entries(formattedData).filter(
				([_, value]) => value !== "" && value !== undefined && value !== null,
			),
		);

		if (isEdit) {
			patchMutation.mutate({ data: payload, id: duty?._id }, mutationOptions);
		} else {
			postMutation.mutate(payload, mutationOptions);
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
				name: duty.name ?? "",
				description: duty.description ?? "",
				location: {
					type: "Point",
					coordinates: duty.location?.coordinates?.join(", ") ?? "",
				},
				constraints: duty.constraints?.join(", ") ?? "",
				startTime: toDateTimeLocal(duty.startTime) || "",
				endTime: toDateTimeLocal(duty.endTime) || "",
				soldiersRequired: duty.soldiersRequired ?? "",
				value: duty.value ?? "",
				minRank: duty.minRank ?? "",
				maxRank: duty.maxRank ?? "",
			});
		} else {
			reset(EMPTY_DUTY_VALUES);
		}
	}, [isOpen, isEdit, duty, reset]);

	return (
		<Dialog open={isOpen} onClose={handleClose} maxWidth="xs" fullWidth>
			<DialogTitle>{isEdit ? "Edit Duty" : "Add a New Duty"}</DialogTitle>
			<form onSubmit={handleSubmit(onSubmit)}>
				<DialogContent>
					<Stack spacing={3}>
						{errors.root && (
							<Alert severity="error">{errors.root.message}</Alert>
						)}

						<TextField
							label="Name"
							fullWidth
							{...register("name", dutyValidation.name)}
							error={!!errors.name}
							helperText={errors.name?.message}
						></TextField>

						<TextField
							label="Description"
							fullWidth
							multiline
							rows={4}
							{...register("description", dutyValidation.description)}
							error={!!errors.description}
							helperText={errors.description?.message}
						></TextField>

						<TextField
							label="Coordinates"
							fullWidth
							{...register(
								"location.coordinates",
								dutyValidation.locationCoordinates,
							)}
							error={!!errors.location?.coordinates}
							helperText={errors.location?.coordinates?.message}
						></TextField>

						<TextField
							label="Value"
							fullWidth
							type="number"
							slotProps={{
								htmlInput: {
									min: 1,
									step: 1,
								},
							}}
							{...register("value", dutyValidation.value)}
							error={!!errors.value}
							helperText={errors.value?.message}
						></TextField>

						<TextField
							label="Constraints"
							fullWidth
							{...register("constraints", dutyValidation.constraints)}
							error={!!errors.constraints}
							helperText={errors.constraints?.message}
						></TextField>

						<TextField
							label="Soldiers required"
							fullWidth
							type="number"
							slotProps={{
								htmlInput: {
									min: 1,
									step: 1,
								},
							}}
							{...register("soldiersRequired", dutyValidation.soldiersRequired)}
							error={!!errors.soldiersRequired}
							helperText={errors.soldiersRequired?.message}
						></TextField>

						<TextField
							label="Start Time"
							type="datetime-local"
							fullWidth
							slotProps={{
								inputLabel: {
									shrink: true,
								},
							}}
							{...register("startTime", dutyValidation.startTime)}
							error={!!errors.startTime}
							helperText={errors.startTime?.message}
						></TextField>

						<TextField
							label="End Time"
							type="datetime-local"
							fullWidth
							slotProps={{
								inputLabel: {
									shrink: true,
								},
							}}
							{...register("endTime", dutyValidation.endTime)}
							error={!!errors.endTime}
							helperText={errors.endTime?.message}
						></TextField>

						<TextField
							label="Minimum rank"
							fullWidth
							type="number"
							slotProps={{
								htmlInput: {
									min: 0,
									max: 6,
									step: 1,
								},
							}}
							{...register("minRank", dutyValidation.minRank)}
							error={!!errors.minRank}
							helperText={errors.minRank?.message}
						></TextField>

						<TextField
							label="Maximum rank"
							fullWidth
							type="number"
							slotProps={{
								htmlInput: {
									min: 0,
									max: 6,
									step: 1,
								},
							}}
							{...register("maxRank", dutyValidation.maxRank)}
							error={!!errors.maxRank}
							helperText={errors.maxRank?.message}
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

export default DutyFormDialog;
