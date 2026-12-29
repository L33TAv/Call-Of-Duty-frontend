import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchResource } from "../api/resourceApi";
import useDebounce from "./useDebounce";

const PAGE_SIZE = 15;

const useInfiniteResource = (resource, searchParams) => {
	const nameQuery = searchParams?.get("q")?.trim() || "";

	const debouncedQuery = useDebounce(nameQuery, 300);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteQuery({
		queryKey: [resource, debouncedQuery || ""],
		queryFn: ({ pageParam }) =>
			fetchResource(resource, {
				pageParam,
				pageSize: PAGE_SIZE,
				name: debouncedQuery,
			}),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) =>
			lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
	});

	const filteredItems = data?.pages.flat() || [];

	return {
		nameQuery,
		debouncedQuery,
		filteredItems,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	};
};

export default useInfiniteResource;
