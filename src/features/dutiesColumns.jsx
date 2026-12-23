import {
	Chip,
	Dialog,
	DialogContent,
	DialogTitle,
	Stack,
	Typography,
} from "@mui/material";
import { useState } from "react";
import LabelByChips from "../components/LabelByChips";
import RowActions from "../components/RowActions";

const ShowHistory = ({ info }) => {
	const [open, setOpen] = useState(false);

	return (
		<>
			<Chip
				clickable
				label={info.getValue()?.length}
				onClick={() => {
					setOpen(true);
				}}
				disabled={!info.getValue()?.length}
			></Chip>

			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle>History of {info.row.getValue("_id")}</DialogTitle>

				<DialogContent>
					<Stack spacing={1}>
						{info.getValue()?.map((history, index) => (
							<Typography key={history.date}>
								{index + 1}: {history.status}{" "}
								{new Date(history.date).toLocaleString()}
							</Typography>
						))}
					</Stack>
				</DialogContent>
			</Dialog>
		</>
	);
};

const dutiesColumns = [
	{
		id: "actions",
		header: "Actions",
		enableSorting: false,
		cell: ({ row, table }) => (
			<RowActions
				row={row}
				onEdit={table.options.meta.onEdit}
				onDelete={table.options.meta.onDelete}
				type="duty"
				isDisabled={row.original.status === "scheduled"}
				disabledReason="A duty scheduled cannot be changed"
			/>
		),
	},
	{
		accessorKey: "_id",
		header: "ID",
	},
	{
		accessorKey: "name",
		header: "Duty Name",
	},
	{
		accessorKey: "description",
		header: "Description",
	},
	{
		id: "location.type",
		accessorKey: "location.type",
		header: "Location Type",
		enableSorting: false,
	},
	{
		id: "location.coordinates",
		accessorKey: "location.coordinates",
		header: "Coordinates",
		cell: (info) => info.getValue()?.join(", "),
	},
	{
		accessorKey: "startTime",
		header: "Start Time",
		cell: (info) =>
			info.getValue() ? new Date(info.getValue()).toLocaleString() : "Unknown",
	},
	{
		accessorKey: "endTime",
		header: "End Time",
		cell: (info) =>
			info.getValue() ? new Date(info.getValue()).toLocaleString() : "Unknown",
	},
	{
		accessorKey: "constraints",
		header: "Constraints",
		cell: (info) => <LabelByChips info={info} />,
		enableSorting: false,
	},
	{
		accessorKey: "soldiersRequired",
		header: "Soldiers Required",
	},
	{
		accessorKey: "value",
		header: "Value",
	},
	{
		accessorKey: "minRank",
		header: "Minimum Rank",
		cell: (info) => info.getValue() ?? "-",
	},
	{
		accessorKey: "maxRank",
		header: "Maximum Rank",
		cell: (info) => info.getValue() ?? "-",
	},
	{
		accessorKey: "soldiers",
		header: "Soldiers",
		cell: (info) => info.getValue()?.length ?? 0,
		enableSorting: false,
	},
	{
		accessorKey: "status",
		header: "Status",
	},
	{
		accessorKey: "statusHistory",
		header: "Status History",
		cell: (info) => {
			return <ShowHistory info={info} />;
		},
		enableSorting: false,
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
		cell: (info) =>
			info.getValue() ? new Date(info.getValue()).toLocaleString() : "-",
	},
	{
		accessorKey: "updatedAt",
		header: "Updated At",
		cell: (info) =>
			info.getValue() ? new Date(info.getValue()).toLocaleString() : "-",
	},
];

export default dutiesColumns;
