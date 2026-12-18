// Route index for static controllers

const creationPage = (req, res) => {
	res.render("creation", { title: "Character Creation - Step by Step Guide" });
};

// const assetsPage = (req, res) => {
//   res.render("pages/assets/assets", { title: "Assets, Artifacts, Relics, Magical Items, Resources, and Favors" });
// };

// const heroPage = (req, res) => {
//   res.render("heroes", { title: "Player Explorers and Companions" });
// }

// const npcPage = (req, res) => {
//   res.render("npcs", { title: "Notable NPC and Faction Profiles" });
// }

const rulesPage = (req, res) => {
	res.render("pages/rules/rules", { title: "House Rules, Rulings, Explanations, and Guidelines" });
}

// Internal Status Routes
const healthCheck = (req, res) => {
	res.status(200).json({
		status: "ok"
	});
}

// Development test routes
const testErrorPage = (req, res, next) => {
	const err = new Error("This is a test error");
	err.status = 500;
	next(err);
};

const testUnexpectedError = (req, res, next) => {
	const err = new Error("This is an unexpected test error");
	err.status = 418;
	next(err);
};

const testNotLoggedInError = (req, res, next) => {
	const err = new Error("Testing not being logged in");
	err.status = 401;
	next(err);
}

const testForbiddenError = (req, res, next) => {
	const err = new Error("Testing not having permission");
	err.status = 403;
	next(err);
}

export { creationPage, rulesPage, healthCheck, testErrorPage, testUnexpectedError, testNotLoggedInError, testForbiddenError };