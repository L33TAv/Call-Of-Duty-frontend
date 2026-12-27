import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchResource } from "../api/resourceApi";

const PAGE_SIZE = 15;

const useInfiniteResource = (resource, searchParams) => {
	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteQuery({
		queryKey: [resource],
		queryFn: ({ pageParam }) =>
			fetchResource(resource, { pageParam, pageSize: PAGE_SIZE }),
		initialPageParam: 1,
		getNextPageParam: (lastPage, allPages) =>
			lastPage.length < PAGE_SIZE ? undefined : allPages.length + 1,
	});

	const nameQuery = searchParams?.get("q") || "";

	const allItem = data?.pages.flat() || [];

	const filteredItems = allItem.filter((card) =>
		card.name?.toLowerCase().includes(nameQuery.toLowerCase()),
	);

	return {
		nameQuery,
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
