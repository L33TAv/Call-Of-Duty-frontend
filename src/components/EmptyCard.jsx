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
		borderColor: "primary.dark",
	},
};

const EmptyCard = ({ children, onSelect, cardInfo, isDuty }) => {
	return (
		<Card
			variant="outlined"
			onClick={() => onSelect?.({ ...cardInfo, isDetailsOpen: true })}
			sx={{
				...CARD_SX,
				...(isDuty && {
					"&:hover": {
						transform: "translateY(-2px)",
						borderColor:
							cardInfo.status === "scheduled" ? "primary.main" : "red",
					},
				}),
			}}
		>
			{children}
		</Card>
	);
};

export default EmptyCard;
