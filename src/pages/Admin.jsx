import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import DutyFormDialog from "../components/duties/DutyFormDialog";
import ResourceTable from "../components/ResourceTable";
import SoldierFormDialog from "../components/soldiers/SoldierFormDialog";
import { dutiesColumns, soldiersColumns } from "../features/TableColumns";

export default function AdminPage() {
	const [tab, setTab] = useState(0);

	const tableConfig =
		tab === 0
			? {
					type: "soldiers",
					label: "soldier",
					FormDialog: SoldierFormDialog,
					columns: soldiersColumns,
				}
			: {
					type: "duties",
					label: "duty",
					FormDialog: DutyFormDialog,
					columns: dutiesColumns,
				};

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

			<Box
				sx={{
					width: "90%",
					maxWidth: 1400,
					mx: "auto",
					mt: 2,
					overflowX: "auto",
				}}
			>
				<ResourceTable key={tab} {...tableConfig} />
			</Box>
		</Box>
	);
}
