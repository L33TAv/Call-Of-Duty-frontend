const setValIntoNumber = (value) =>
	value === "" || value === null ? undefined : Number(value);

export const dutyValidation = {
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
	description: {
		required: "Description is required",
		maxLength: {
			value: 100,
			message: "Must be shorter than 100 characters",
		},
	},
	locationCoordinates: {
		required: "Coordinates are required",
		setValueAs: (value) => {
			if (!value || value.trim() === "") {
				return undefined;
			}

			const parsedCoordinates = value
				.split(",")
				.map((item) => item.trim())
				.filter((item) => item !== "")
				.map(Number);

			return parsedCoordinates.length > 0 ? parsedCoordinates : undefined;
		},
		validate: (value) => {
			if (!Array.isArray(value) || value.some(Number.isNaN)) {
				return "Coordinates must be valid numbers.";
			}

			if (value.length !== 3 && value.length !== 2) {
				return "The coordinates must contains 2-3 points.";
			}

			const [lon, lat] = value;

			if (lon < -180 || lon > 180 || lat < -90 || lat > 90) {
				return "Invalid coordinates: Longitude (-180 to 180), Latitude (-90 to 90).";
			}

			return true;
		},
	},
	value: {
		required: "value is required",
		setValueAs: (value) => setValIntoNumber(value),
		validate: (value) => {
			if (value < 1) {
				return "value must be positive.";
			}

			return true;
		},
	},
	constraints: {
		required: "Constraints are required.",
		setValueAs: (value) => {
			if (!value || value.trim() === "") {
				return undefined;
			}

			const parsedConstraints = value
				.split(",")
				.map((item) => item.trim())
				.filter((item) => item !== "");

			const uniqueItems = [...new Set(parsedConstraints)];
			return uniqueItems.length > 0 ? uniqueItems : undefined;
		},
	},
	soldiersRequired: {
		required: "soldiers required is a required property",
		setValueAs: (value) => setValIntoNumber(value),
		validate: (value) => {
			if (value < 1) {
				return "soldiers required must be positive.";
			}

			return true;
		},
	},
	startTime: {
		required: "Start time is a required property",
		validate: (value) => {
			const selectedTime = new Date(value);
			const now = new Date();
			if (selectedTime <= now) {
				return "Start time must be in the future";
			}

			return true;
		},
	},
	endTime: {
		required: "End time is a required property",
		validate: (value, formValues) => {
			const selectedTime = new Date(value);
			const now = new Date();
			if (selectedTime <= now) {
				return "End time must be in the future";
			}

			if (
				formValues.startTime &&
				selectedTime <= new Date(formValues.startTime)
			) {
				return "End time must be after start time";
			}
			return true;
		},
	},
	minRank: {
		setValueAs: (value) => setValIntoNumber(value),
		validate: (value) => {
			if (value < 0 || value > 6) {
				return "value must be between 0 to 6.";
			}

			return true;
		},
	},
	maxRank: {
		setValueAs: (value) => setValIntoNumber(value),
		validate: (value, formValues) => {
			if (value < 0 || value > 6) {
				return "value must be between 0 to 6.";
			}

			if (value < formValues.minRank) {
				return "maximum rank must be bigger than minimum rank.";
			}

			return true;
		},
	},
};
