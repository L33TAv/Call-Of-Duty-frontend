import {
	Alert,
	Box,
	CircularProgress,
	Container,
	Typography,
} from "@mui/material";
import { useState } from "react";
import { useSearchParams } from "react-router";
import FeedbackSnackbar from "../components/FeedbackSnackbar";
import LoadingSpinner from "../components/LoadingSpinner";
import SearchBar from "../components/SearchBar";
import SoldierCard from "../components/soldiers/SoldierCard";
import AddSoldierButton from "../features/AddSoldierButton";
import useDebounce from "../hooks/useDebounce";
import useInfiniteResource from "../hooks/useInfiniteResource";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

export default function SoldiersPage() {
	const [showToast, setShowToast] = useState({ isOpen: false });

	const [searchParams] = useSearchParams();

	const soldierQuery = searchParams.get("q") || "";

	const debouncedQuery = useDebounce(soldierQuery, 300);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isFetching,
		isError,
		error,
	} = useInfiniteResource("soldiers", debouncedQuery);

	const soldiersData = data?.pages.flat() || [];

	const loadMoreRef = useInfiniteScroll({
		hasNextPage,
		isFetchingNextPage,
		fetchNextPage,
	});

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
					<SearchBar label="Search for a soldier" />
					<AddSoldierButton setShowToast={setShowToast} />
				</Box>
				{isLoading ? (
					<LoadingSpinner />
				) : isError ? (
					<Alert severity="error">
						Failed to load soldiers: {error.message}
					</Alert>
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
									lg: "repeat(5, 1fr)",
								},
							}}
						>
							{soldiersData.map((soldier) => (
								<SoldierCard
									key={soldier._id}
									soldier={soldier}
									setShowToast={setShowToast}
								/>
							))}
						</Box>
						{soldiersData.length === 0 &&
							!isLoading &&
							!isFetching &&
							soldierQuery === debouncedQuery && (
								<Box sx={{ textAlign: "center", py: 6 }}>
									<Typography color="text.secondary">
										{debouncedQuery
											? `No soldiers found matching ${debouncedQuery.trim()}`
											: "No soldiers found."}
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
				)}
			</Container>

			<FeedbackSnackbar showToast={showToast} handleShowToast={setShowToast} />
		</>
	);
}
