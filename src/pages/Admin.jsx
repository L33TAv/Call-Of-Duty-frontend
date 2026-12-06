import { Box, Stack, Tab, Tabs } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import DutiesMap from "../components/duties/DutiesMap";
import ResourceTable from "../components/Tables";

export default function AdminPage() {
	const location = useLocation();
	const [tab, setTab] = useState(location.state?.tab ?? 0);

	const mapSectionRef = useRef(null);

	useEffect(() => {
		if (location.state?.scrollToMap && tab === 1) {
			mapSectionRef.current?.scrollIntoView({ behavior: "smooth" });
		}
	}, [location.state, tab]);

	return (
		<Box>
			<Tabs
				value={tab}
				onChange={(_, newValue) => setTab(newValue)}
				sx={{ mb: 2 }}
				centered
			>
				<Tab label="Soldiers" />
				<Tab label="Duties" />
			</Tabs>

			<Stack
				spacing={4}
				sx={{
					width: "90%",
					maxWidth: 1400,
					mx: "auto",
					mt: 2,
				}}
			>
				<ResourceTable key={tab} type={tab === 0 ? "soldier" : "duty"} />

				{tab === 1 && (
					<Box ref={mapSectionRef}>
						<DutiesMap />
					</Box>
				)}
			</Stack>
		</Box>
	);
}
