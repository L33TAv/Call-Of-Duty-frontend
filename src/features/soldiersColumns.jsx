import LabelByChips from "../components/LabelByChips";
import RowActions from "../components/RowActions";

const soldiersColumns = [
	{
		id: "actions",
		header: "Actions",
		enableSorting: false,
		cell: ({ row, table }) => (
			<RowActions
				row={row}
				onEdit={table.options.meta.onEdit}
				onDelete={table.options.meta.onDelete}
				type="soldier"
			/>
		),
	},
	{
		accessorKey: "_id",
		header: "ID",
	},
	{
		accessorKey: "name",
		header: "Name",
	},
	{
		id: "limitations",
		accessorFn: (row) => row.limitations ?? [],
		header: "Limitations",
		cell: (info) => <LabelByChips info={info} />,
		enableSorting: false,
	},
	{
		id: "rank.name",
		accessorKey: "rank.name",
		header: "Rank name",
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

export default soldiersColumns;
