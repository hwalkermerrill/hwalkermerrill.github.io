// Imports (Core-Middleware-SubRouters-Routes)
import { Router } from "express";
import { requireLogin, requireRole, requirePermission } from "../middleware/auth.js";
import { registrationValidation, loginValidation, updateAccountValidation, contactValidation, resetRequestValidation, resetPasswordValidation } from "../middleware/validation/forms.js";
import { keepAwakePage } from "../middleware/keepAwake.js"
import builderSubRouter from "./builderRoutes.js";
import { creationPage, rulesPage, healthCheck, testErrorPage, testUnexpectedError, testNotLoggedInError, testForbiddenError } from "./index.js";
import { homePage } from "./pages/home.js";
import { journalPage } from "./pages/journal.js";
import { mapPage, setMainMap } from "./pages/maps.js";
import { assetsPage } from "./pages/assets.js";
import { charactersPage } from "./pages/characters.js";
import { processLogin, processLogout, showLoginForm, showDashboard } from "./forms/login.js";
import { showRegistrationForm, processRegistration, showAllUsers, showEditAccountForm, processEditAccount, processDeleteAccount } from "./forms/registration.js";
import { showNoteManager, showCreateNoteForm, showEditNoteForm, submitNewNote, submitNoteEdit, deleteNote } from "./forms/notes.js";
import { showLogSelectPage, showCreateLogForm, showEditLogForm, submitNewLog, submitLogEdit, deleteLogController, togglePin, handleLogSelect } from "./forms/logs.js";
import { showQuestListPage, showCreateQuestForm, showEditQuestForm, submitNewQuest, submitQuestEdit, toggleQuestPin, updateQuestStatus, deleteQuestController } from "./forms/quests.js";
// import { showContactForm, handleContactSubmission, showContactResponses } from "./forms/contact.js";
import { showResetForm, requestReset, handleReset } from "./forms/passwordReset.js";
import { listRequests, approveRequest, denyRequest } from "./forms/passwordResetAdmin.js";

// Constants
const router = Router();

// Mount sub-routers
router.use("/builder", keepAwakePage, builderSubRouter);

// Router-level CSS Middleware
// router.use("/login", (req, res, next) => {
// 	res.addStyle("<link rel=\"stylesheet\" href=\"/css/login.css\">");
// 	next();
// });
// router.use("/register", (req, res, next) => {
// 	res.addStyle("<link rel=\"stylesheet\" href=\"/css/registration.css\">");
// 	next();
// });
// router.use("/contact", (req, res, next) => {
// 	res.addStyle("<link rel=\"stylesheet\" href=\"/css/contact.css\">");
// 	next();
// });

// Router-level JS Middleware
router.use("/", (req, res, next) => {
	if (req.path === "/") {
		res.addScript("<script src=\"/js/actioncall/serpentsLog.js\"></script>");
	}
	next();
});
router.use("/characters", (req, res, next) => {
	res.addScript("<script src=\"/js/actioncall/wrathCast.js\"></script>");
	res.addScript("<script src=\"/js/characterTabs.js\"></script>");
	next();
});
router.use("/journal", (req, res, next) => {
	res.addScript("<script src=\"/js/journal.js\"></script>");
	next();
});
router.use("/maps", (req, res, next) => {
	res.addScript("<script src=\"/js/lightzoom.js\"></script>");
	res.addScript("<script src=\"/js/maps.js\"></script>");
	next();
});

// Keep-Awake
router.use([
	"/dashboard",
	"/maps",
	"/journal",
	"/notes",
	"/logs",
	"/quests"
], keepAwakePage);
router.get("/api/ping", healthCheck);

// Routes.get
router.get("/", homePage);
router.get("/assets", assetsPage);
router.get("/characters", charactersPage);
router.get("/maps", mapPage);
router.get("/journal", journalPage);
router.get("/rules", rulesPage);
router.get("/login", showLoginForm);
router.get("/login/reset-password", showResetForm);
router.get("/logout", processLogout);
router.get("/register", showRegistrationForm);

// Routes.get that requireLogin
// router.get("/contact/responses", requireLogin, showContactResponses);
router.get("/creation", requireLogin, creationPage);
router.get("/dashboard", requireLogin, showDashboard);
router.get("/notes/new", requireLogin, showCreateNoteForm);
router.get("/notes/manage", requireLogin, showNoteManager);
router.get("/notes/:id/edit", requireLogin, showEditNoteForm);
router.get("/register/account", requireLogin, showAllUsers);
router.get("/register/:id/edit", requireLogin, showEditAccountForm);
router.get("/register/password-resets", requireLogin, listRequests);

// Routes.get that requireRole (moderator)
router.get("/logs/new", requireLogin, requireRole("moderator"), showCreateLogForm);
router.get("/logs/select", requireLogin, requireRole("moderator"), showLogSelectPage);
router.get("/logs/:id/edit", requireLogin, requireRole("moderator"), showEditLogForm);

// Routes.get that requireRole (gm_admin)
router.get("/quests/new", requireLogin, requireRole("gm_admin"), showCreateQuestForm);
router.get("/quests/manage", requireLogin, requireRole("gm_admin"), showQuestListPage);
router.get("/quests/:id/edit", requireLogin, requireRole("gm_admin"), showEditQuestForm);

// Development Only Get Routes
if (process.env.NODE_ENV === "development") {
	router.get("/test-error", requirePermission("manage_dev"), testErrorPage);
	router.get("/test-unexpected", requirePermission("manage_dev"), testUnexpectedError);
	router.get("/test-logged", requirePermission("manage_dev"), testNotLoggedInError);
	router.get("/test-forbidden", requirePermission("manage_dev"), testForbiddenError);
}

// Routes.post
// router.post("/contact", contactValidation, handleContactSubmission);
router.post("/login", loginValidation, processLogin);
router.post("/register", registrationValidation, processRegistration);
router.post("/register/reset-password/request", resetRequestValidation, requestReset);
router.post("/register/reset-password", resetPasswordValidation, handleReset);

// Routes.post that requireLogin
router.post("/register/:id/edit", requireLogin, updateAccountValidation, processEditAccount);
router.post("/logout", requireLogin, processLogout);
router.post("/notes/new", requireLogin, submitNewNote);
router.post("/notes/:id/edit", requireLogin, submitNoteEdit);
router.post("/notes/:id/delete", requireLogin, deleteNote);

// Routes.post that requirePermissions
router.post("/register/:id/delete", requireLogin, requirePermission("delete_users"), processDeleteAccount);
router.post("/register/password-resets/:id/approve", requireLogin, requirePermission("approve_password_resets"), approveRequest);
router.post("/register/password-resets/:id/deny", requireLogin, requirePermission("approve_password_resets"), denyRequest);
router.post("/maps/:id/set-main", requireLogin, requirePermission("manage_maps"), setMainMap);

// Routes.post that requireRole (moderator)
router.post("/logs/new", requireLogin, requireRole("moderator"), submitNewLog);
router.post("/logs/select", requireLogin, requireRole("moderator"), handleLogSelect);
router.post("/logs/:id/edit", requireLogin, requireRole("moderator"), submitLogEdit);
router.post("/logs/:id/pin", requireLogin, requireRole("moderator"), togglePin);
router.post("/logs/:id/delete", requireLogin, requireRole("moderator"), deleteLogController);

// Routes.post that requireRole (gm_admin)
router.post("/quests/new", requireLogin, requireRole("gm_admin"), submitNewQuest);
router.post("/quests/:id/edit", requireLogin, requireRole("gm_admin"), submitQuestEdit);
router.post("/quests/:id/pin", requireLogin, requireRole("gm_admin"), toggleQuestPin);
router.post("/quests/:id/status", requireLogin, requireRole("gm_admin"), updateQuestStatus);
router.post("/quests/:id/delete", requireLogin, requireRole("gm_admin"), deleteQuestController);

export default router;