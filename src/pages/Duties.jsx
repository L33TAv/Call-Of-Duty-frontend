import {
	Alert,
	Box,
	CircularProgress,
	Container,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { useSearchParams } from "react-router";
import DutyCard from "../components/duties/DutyCard";
import FeedbackSnackbar from "../components/FeedbackSnackbar";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import AddDutiesButton from "../features/AddDutiesButton";

import useInfiniteResource from "../hooks/useInfiniteResource";

import useInfiniteScroll from "../hooks/useInfiniteScroll";

export default function DutiesPage() {
	const [searchParams] = useSearchParams();

	const {
		nameQuery,
		filteredItems,
		debouncedQuery,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteResource("duties", searchParams);

	const [showToast, setShowToast] = useState({ isOpen: false });

	const loadMoreRef = useInfiniteScroll({
		hasNextPage,
		isFetchingNextPage,
		fetchNextPage,
	});

	const loadPageContent = () => {
		if (isLoading) return <LoadingSpinner />;
		else if (isError)
			return (
				<Container sx={{ py: 4 }}>
					<Alert severity="error">Failed to load duties: {error.message}</Alert>
				</Container>
			);
		else {
			return (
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
						{filteredItems.map((duty) => (
							<DutyCard
								key={duty._id}
								duty={duty}
								setShowToast={setShowToast}
							/>
						))}
					</Box>
					{filteredItems.length === 0 && nameQuery === debouncedQuery && (
						<Box sx={{ textAlign: "center", py: 6 }}>
							<Typography color="text.secondary">
								{debouncedQuery
									? `No duties found matching ${debouncedQuery}`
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
				</>
			);
		}
	};

	return (
		<>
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
					<AddDutiesButton setShowToast={setShowToast} />
				</Box>

				{loadPageContent()}
			</Container>

			<FeedbackSnackbar showToast={showToast} handleShowToast={setShowToast} />
		</>
	);
}
