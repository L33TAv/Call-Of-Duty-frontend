const formatDutyPayload = (data) => {
	const formattedData = {
		...data,
		startTime: data.startTime
			? new Date(data.startTime).toISOString()
			: undefined,
		endTime: data.endTime ? new Date(data.endTime).toISOString() : undefined,
	};

	return Object.fromEntries(
		Object.entries(formattedData).filter(
			([, value]) => value !== "" && value !== undefined && value !== null,
		),
	);
};

export default formatDutyPayload;
