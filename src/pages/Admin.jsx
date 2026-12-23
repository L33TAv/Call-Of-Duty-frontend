import { Box, Stack, Tab, Tabs } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import DutiesMap from "../components/duties/DutiesMap";
import DutyFormDialog from "../components/duties/DutyFormDialog";
import ResourceTable from "../components/ResourceTable";
import SoldierFormDialog from "../components/soldiers/SoldierFormDialog";
import dutiesColumns from "../features/dutiesColumns";
import soldiersColumns from "../features/soldiersColumns";

const ADMIN_TABS = [
	{
		type: "soldiers",
		label: "soldier",
		FormDialog: SoldierFormDialog,
		columns: soldiersColumns,
	},
	{
		type: "duties",
		label: "duty",
		FormDialog: DutyFormDialog,
		columns: dutiesColumns,
		ExtraComponent: DutiesMap,
	},
];

export default function AdminPage() {
	const location = useLocation();
	const [tab, setTab] = useState(location.state?.tab ?? 0);
	const { ExtraComponent, ...tableProps } = ADMIN_TABS[tab];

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
				{ADMIN_TABS.map(({ type }) => (
					<Tab key={type} label={type} />
				))}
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
				<ResourceTable key={tableProps.type} {...tableProps} />

				{tab === 1 && (
					<Box ref={mapSectionRef}>
						<DutiesMap />
					</Box>
				)}
			</Stack>
		</Box>
	);
}
