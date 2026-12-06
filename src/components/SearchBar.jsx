import SearchIcon from "@mui/icons-material/Search";
import { InputAdornment, TextField } from "@mui/material";
import { useCallback } from "react";
import { useSearchParams } from "react-router";

const SearchBar = ({ label }) => {
	const [searchParams, setSearchParams] = useSearchParams();

	const handleChange = useCallback(
		(e) => {
			const next = new URLSearchParams(searchParams);
			const text = e.target.value;

			if (text) next.set("q", text);
			else next.delete("q");

			setSearchParams(next, { replace: true });
		},
		[searchParams, setSearchParams],
	);

	return (
		<TextField
			id={label}
			label={label}
			variant="outlined"
			size="small"
			slotProps={{
				input: {
					startAdornment: (
						<InputAdornment position="start">
							<SearchIcon fontSize="small" sx={{ color: "#9e9e9e" }} />
						</InputAdornment>
					),
				},
			}}
			sx={{ width: { xs: 180, sm: 220, md: 250 } }}
			value={searchParams.get("q") || ""}
			onChange={(e) => handleChange(e)}
		/>
	);
};

export default SearchBar;
