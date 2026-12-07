export const soldierValidation = {
	name: {
		required: "Name is required",
		minLength: {
			value: 3,
			message: "Must be at least 3 characters",
		},
		maxLength: {
			value: 50,
			message: "Must be shorter than 50 characters",
		},
	},
	rankName: {
		required: "Rank is required",
	},
	id: {
		required: "Id is required",
		validate: (value) => {
			if (!/^\d+$/.test(value)) {
				return "The ID must contain only numbers.";
			}

			if (value.length !== 7) {
				return "The ID must be exactly 7 digits long.";
			}

			return true;
		},
	},
	limitations: (isEdit) => ({
		setValueAs: (value) => {
			if (!value || value.trim() === "") {
				return isEdit ? [] : undefined;
			}

			const parsedLimitation = value
				.split(",")
				.map((item) => item.trim())
				.filter((item) => item !== "");

			return parsedLimitation.length > 0
				? parsedLimitation
				: isEdit
					? []
					: undefined;
		},
	}),
};
