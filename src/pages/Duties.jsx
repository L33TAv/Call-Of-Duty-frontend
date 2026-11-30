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
import { DutyCard } from "../components/Card";
import DutyInfoDialog from "../components/DutyInfoDialog";
import FeedbackSnackbar from "../components/FeedbackSnackbar";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import AddDutiesButton from "../features/AddDutiesButton";
import { DutyFormDialog } from "../features/DutyFormDialog";
import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

const PAGE_SIZE = 15;

export default function DutiesPage() {
	const [selectedDuty, setSelectedDuty] = useState({ isDetailsOpen: false });
	const [showToast, setShowToast] = useState({ open: false });
	const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

	const [searchParams] = useSearchParams();

	const dutyQuery = searchParams.get("q") || "";

	const debouncedQuery = useDebounce(dutyQuery, 300);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isFetching,
		isError,
		error,
	} = useInfiniteQuery({
		queryKey: ["duties", debouncedQuery.trim()],
		queryFn: ({ pageParam }) =>
			fetchResource("duties", {
				pageParam,
				pageSize: PAGE_SIZE,
				name: debouncedQuery,
			}),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) => {
			if (lastPage.length < PAGE_SIZE) return undefined;

			return allPages.length + 1;
		},
	});

	const dutiesData = data?.pages.flat() || [];

	const queryClient = useQueryClient();

	const deleteMutation = useMutation({
		mutationFn: deleteResource,

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["duties"] });

			setSelectedDuty({ isDetailsOpen: false });

			setShowToast({
				open: true,
				message: "Duty deleted successfully!",
				severity: "success",
				isDelete: true,
			});
		},

		onError: (error) => {
			setShowToast({
				open: true,
				message: error.message || "Failed to delete duty. Please try again.",
				severity: "error",
			});
		},
	});

	const onDelete = (dutyId) => {
		deleteMutation.mutate({ resource: "duties", id: dutyId });
	};

	const loadMoreRef = useInfiniteScroll({
		hasNextPage,
		isFetchingNextPage,
		fetchNextPage,
	});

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

			{isLoading ? (
				<LoadingSpinner />
			) : isError ? (
				<Alert severity="error">Failed to load duties: {error.message}</Alert>
			) : (
				<>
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
						{dutiesData.map((duty) => (
							<DutyCard key={duty._id} duty={duty} onSelect={setSelectedDuty} />
						))}
					</Box>
					{dutiesData.length === 0 &&
						!isLoading &&
						!isFetching &&
						dutyQuery === debouncedQuery && (
							<Box sx={{ textAlign: "center", py: 6 }}>
								<Typography color="text.secondary">
									{debouncedQuery
										? `No duties found matching ${debouncedQuery.trim()}`
										: "No duties found."}
								</Typography>
							</Box>
						)}
					<div
						ref={loadMoreRef}
						style={{ height: "20px", visibility: "hidden" }}
					/>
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
					/>
				</>
			)}
			<FeedbackSnackbar showToast={showToast} handleShowToast={setShowToast} />
		</Container>
	);
}
