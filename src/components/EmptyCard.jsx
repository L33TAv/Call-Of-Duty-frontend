import { Card } from "@mui/material";

const CARD_SX = {
	width: "100%",
	mx: "auto",
	cursor: "pointer",
	minHeight: 200,
	height: "100%",
	display: "flex",
	flexDirection: "column",
	color: "text.secondary",
	borderRadius: 3,
	borderColor: "divider",
	transition: "transform 0.25s ease, border-color 0.25s ease",
	"&:hover": {
		transform: "translateY(-2px)",
		borderColor: "primary.main",
	},
};

const EmptyCard = ({ children, onSelect, additionalStyle }) => {
	return (
		<Card
			variant="outlined"
			onClick={() => onSelect?.(true)}
			sx={[CARD_SX, additionalStyle]}
		>
			{children}
		</Card>
	);
};

export default EmptyCard;
