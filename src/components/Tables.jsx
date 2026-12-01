import {
	Alert,
	CircularProgress,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
} from "@mui/material";
import TableSortLabel from "@mui/material/TableSortLabel";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
	rowSortingFeature,
	tableFeatures,
	useTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useMemo, useRef, useState } from "react";
import { fetchResource } from "../api/resourceApi";
import { dutiesColumns, soldiersColumns } from "../features/TableColumns";
import useInfiniteScroll from "../hooks/useInfiniteScroll";
import useResourceMutations from "../hooks/useResourceMutation";
import DutyFormDialog from "./duties/DutyFormDialog";
import FeedbackSnackbar from "./FeedbackSnackbar";
import LoadingSpinner from "./LoadingSpinner";
import SoldierFormDialog from "./soldiers/SoldierFormDialog";

const PAGE_SIZE = 15;

const features = tableFeatures({ rowSortingFeature });

const DataTable = ({
	columns,
	data = [],
	meta,
	tableContainerRef,
	loadMoreRef,
	isFetchingNextPage,
	sorting,
	onSortingChange,
}) => {
	const table = useTable({
		features,
		columns,
		data,
		meta,
		manualSorting: true,
		state: {
			sorting,
		},
		onSortingChange,
	});

	const rows = table.getRowModel().rows;

	const rowVirtualizer = useVirtualizer({
		count: rows.length,
		getScrollElement: () => tableContainerRef.current,
		estimateSize: () => 75,
		overscan: 5,
	});

	const virtualRows = rowVirtualizer.getVirtualItems();

	const paddingTop = virtualRows.length > 0 ? virtualRows[0].start : 0;

	const paddingBottom =
		virtualRows.length > 0
			? rowVirtualizer.getTotalSize() - virtualRows[virtualRows.length - 1].end
			: 0;

	return (
		<Paper variant="outlined">
			<TableContainer
				ref={tableContainerRef}
				sx={{ maxHeight: 500, overflowY: "auto" }}
			>
				<Table stickyHeader sx={{ width: "100%" }}>
					<TableHead>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow
								key={headerGroup.id}
								sx={{
									fontWeight: 700,
									color: "text.secondary",
									fontSize: "0.75rem",
									textTransform: "uppercase",
									letterSpacing: "0.05em",
								}}
							>
								{headerGroup.headers.map((header) => {
									const sorted = header.column.getIsSorted();

									return (
										<TableCell key={header.id} sx={{ whiteSpace: "nowrap" }}>
											{header.isPlaceholder ? null : (
												<TableSortLabel
													active={!!sorted}
													direction={sorted || "asc"}
													onClick={header.column.getToggleSortingHandler()}
													disabled={!header.column.getCanSort()}
												>
													<table.FlexRender header={header} />
												</TableSortLabel>
											)}
										</TableCell>
									);
								})}
							</TableRow>
						))}
					</TableHead>

					<TableBody>
						{paddingTop > 0 && (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									sx={{ height: paddingTop, padding: 0, border: 0 }}
								/>
							</TableRow>
						)}

						{table.getRowModel().rows.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									align="center"
									sx={{ py: 4 }}
								>
									<Typography color="text.secondary">No data found.</Typography>
								</TableCell>
							</TableRow>
						) : (
							virtualRows.map((virtualRow) => {
								const row = rows[virtualRow.index];

								return (
									<TableRow
										hover
										key={row.original._id}
										ref={rowVirtualizer.measureElement}
										data-index={virtualRow.index}
									>
										{row.getAllCells().map((cell) => (
											<TableCell key={cell.id}>
												<table.FlexRender cell={cell} />
											</TableCell>
										))}
									</TableRow>
								);
							})
						)}

						{paddingBottom > 0 && (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									sx={{ height: paddingBottom, padding: 0, border: 0 }}
								/>
							</TableRow>
						)}

						{isFetchingNextPage && (
							<TableRow>
								<TableCell
									colSpan={columns.length}
									align="center"
									sx={{ py: 1.5, border: 0 }}
								>
									<CircularProgress size={24} />
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
				<div
					ref={loadMoreRef}
					style={{ height: "20px", visibility: "hidden" }}
				/>
			</TableContainer>
		</Paper>
	);
};

const ResourceTable = ({ type }) => {
	const isSoldierTable = type === "soldier";
	const resourceKey = isSoldierTable ? "soldiers" : "duties";

	const [editingTask, setEditingTask] = useState({ isDetailsOpen: false });
	const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
	const [showToast, setShowToast] = useState({ isOpen: false });
	const tableContainerRef = useRef(null);

	const [sorting, setSorting] = useState([]);

	const currentSort = sorting[0];

	const {
		data,
		isLoading,
		isError,
		error,
		hasNextPage,
		fetchNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery({
		queryKey: [resourceKey, "table", sorting],
		queryFn: ({ pageParam }) => {
			const sortBy = currentSort?.id;
			const sortOrder = currentSort
				? currentSort.desc
					? "desc"
					: "asc"
				: undefined;

			if (isSoldierTable) {
				return fetchResource("soldiers", {
					pageParam,
					pageSize: PAGE_SIZE,
					sortBy,
					sortOrder,
				});
			}

			return fetchResource("duties", {
				pageParam,
				pageSize: PAGE_SIZE,
				sortBy,
				sortOrder,
			});
		},
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) => {
			if (lastPage.length < PAGE_SIZE) return undefined;

			return allPages.length + 1;
		},
	});

	const { deleteMutation } = useResourceMutations(resourceKey);

	const loadMoreRef = useInfiniteScroll({
		hasNextPage,
		isFetchingNextPage,
		fetchNextPage,
		rootRef: tableContainerRef,
	});

	const flattenedData = useMemo(() => data?.pages?.flat() ?? [], [data]);

	if (isLoading) return <LoadingSpinner />;
	if (isError)
		return (
			<Alert severity="error">
				Failed to load {resourceKey}: {error.message}
			</Alert>
		);

	return (
		<>
			<DataTable
				data={flattenedData}
				columns={isSoldierTable ? soldiersColumns : dutiesColumns}
				meta={{
					onEdit: (row) => {
						setEditingTask(row.original);
						setIsEditDialogOpen(true);
					},
					onDelete: (row) =>
						deleteMutation.mutate(row.original._id, {
							onSuccess: () => {
								setEditingTask({ isDetailsOpen: false });

								setShowToast({
									isOpen: true,
									message: `${type} deleted successfully!`,
									severity: "success",
									isDelete: true,
								});
							},
							onError: (error) => {
								setShowToast({
									isOpen: true,
									message:
										error.message ||
										`Failed to delete ${type}. Please try again.`,
									severity: "error",
								});
							},
						}),
				}}
				tableContainerRef={tableContainerRef}
				loadMoreRef={loadMoreRef}
				isFetchingNextPage={isFetchingNextPage}
				sorting={sorting}
				onSortingChange={setSorting}
			/>

			{isSoldierTable ? (
				<SoldierFormDialog
					isOpen={isEditDialogOpen}
					soldier={editingTask}
					setIsOpen={setIsEditDialogOpen}
					setShowToast={setShowToast}
				/>
			) : (
				<DutyFormDialog
					isOpen={isEditDialogOpen}
					duty={editingTask}
					setIsOpen={setIsEditDialogOpen}
					setShowToast={setShowToast}
				/>
			)}

			<FeedbackSnackbar handleShowToast={setShowToast} showToast={showToast} />
		</>
	);
};

export default ResourceTable;
