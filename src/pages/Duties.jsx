import {
	Alert,
	Box,
	CircularProgress,
	Container,
	Typography,
} from "@mui/material";
import {
	useInfiniteQuery,
	useMutation,
	useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { deleteResource, fetchResource } from "../api/resourceApi";
import AddDutiesButton from "../components/AddDutiesButton";
import { DutyCard } from "../components/Card";
import DutyInfoDialog from "../components/DutyInfoDialog";
import FeedbackSnackbar from "../components/FeedbackSnackbar";
import { DutyFormDialog } from "../components/FormDialog";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

const PAGE_SIZE = 15;

export default function DutiesPage() {
	const [selectedDuty, setSelectedDuty] = useState({ isDetailsOpen: false });
	const [showToast, setShowToast] = useState({ isOpen: false });
	const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteQuery({
		queryKey: ["duties"],
		queryFn: ({ pageParam }) =>
			fetchResource("duties", { pageParam, pageSize: PAGE_SIZE }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) => {
			if (lastPage.length < PAGE_SIZE) return undefined;

			return allPages.length + 1;
		},
	});

	const queryClient = useQueryClient();

	const deleteMutation = useMutation({
		mutationFn: deleteResource,

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["duties"] });

			setSelectedDuty({ isDetailsOpen: false });

			setShowToast({
				isOpen: true,
				message: "Duty deleted successfully!",
				severity: "success",
				isDelete: true,
			});
		},

		onError: (error) => {
			setShowToast({
				isOpen: true,
				message: error.message || "Failed to delete duty. Please try again.",
				severity: "error",
			});
		},
	});

	const [searchParams] = useSearchParams();

	const dutyQuery = searchParams.get("q") || "";

	const allDuties = data?.pages.flat() || [];

	const filteredDuties = allDuties.filter((duty) =>
		duty.name.toLowerCase().includes(dutyQuery.toLowerCase()),
	);

	const onDelete = (dutyId) => {
		deleteMutation.mutate({ resource: "duties", id: dutyId });
	};

	const loadMoreRef = useInfiniteScroll({
		hasNextPage,
		isFetchingNextPage,
		fetchNextPage,
	});

	if (isLoading) return <LoadingSpinner />;

	if (isError)
		return (
			<Container sx={{ py: 4 }}>
				<Alert severity="error">Failed to load duties: {error.message}</Alert>
			</Container>
		);

	return (
		<Container sx={{ py: 2 }}>
			<Box
				sx={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					flexDirection: {
						xs: "column",
						sm: "row",
					},
					gap: 2,
					mb: 3,
				}}
			>
				<SearchBar label="Search for a duty" />
				<AddDutiesButton />
			</Box>
			<Box
				sx={{
					gap: 2,
					display: "grid",
					gridTemplateColumns: {
						xs: "repeat(1, 1fr)",
						sm: "repeat(2, 1fr)",
						md: "repeat(3, 1fr)",
						lg: "repeat(4, 1fr)",
					},
				}}
			>
				{filteredDuties.map((duty) => (
					<DutyCard key={duty._id} duty={duty} onSelect={setSelectedDuty} />
				))}
			</Box>
			{filteredDuties.length === 0 && !isLoading && (
				<Box sx={{ textAlign: "center", py: 6 }}>
					<Typography color="text.secondary">
						{dutyQuery
							? `No duties found matching ${dutyQuery}`
							: "No duties found."}
					</Typography>
				</Box>
			)}
			<div ref={loadMoreRef} style={{ height: "20px", visibility: "hidden" }} />
			{isFetchingNextPage && (
				<Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
					<CircularProgress size={28} color="primary" />
				</Box>
			)}

			<DutyInfoDialog
				selectedDuty={selectedDuty}
				setSelectedDuty={setSelectedDuty}
				onDelete={onDelete}
				deleteMutation={deleteMutation}
				isEditDialogOpen={isEditDialogOpen}
				setIsEditDialogOpen={setIsEditDialogOpen}
			/>

			<DutyFormDialog
				isOpen={isEditDialogOpen}
				setIsOpen={setIsEditDialogOpen}
				duty={selectedDuty}
				setDuty={setSelectedDuty}
				setShowToast={setShowToast}
			/>

			<FeedbackSnackbar showToast={showToast} handleShowToast={setShowToast} />
		</Container>
	);
}
