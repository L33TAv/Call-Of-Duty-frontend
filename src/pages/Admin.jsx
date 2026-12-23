import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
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
	},
];

export default function AdminPage() {
	const [tab, setTab] = useState(0);
	const activeTab = ADMIN_TABS[tab];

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

			<Box
				sx={{
					width: "90%",
					maxWidth: 1400,
					mx: "auto",
					mt: 2,
					overflowX: "auto",
				}}
			>
				<ResourceTable key={activeTab.type} {...activeTab} />
			</Box>
		</Box>
	);
}
