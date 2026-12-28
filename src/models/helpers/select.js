// Imports
import db from "../db.js";

// Get all campaigns
const getCampaigns = async () => {
	const { rows } = await db.query(`
    SELECT id, campaign_name
    FROM campaigns
    ORDER BY id ASC
  `);
	return rows;
};

// Get core data
const getActiveStatus = async () => {
	const { rows } = await db.query(`
    SELECT id, active_status_name
    FROM active_status
    ORDER BY id ASC
  `);
	return rows;
};

// Get by campaign
const getPcByCampaign = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT id, pc_name AS name
    FROM pc_main
    WHERE campaign_id = $1
    ORDER BY pc_name ASC
  `, [campaignId]);
	return rows;
};

const getCompanionByCampaign = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT id, companion_name AS name
    FROM companion_main
    WHERE campaign_id = $1
    ORDER BY companion_name ASC
  `, [campaignId]);
	return rows;
};

const getNpcByCampaign = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT id, npc_name AS name
    FROM npc_main
    WHERE campaign_id = $1
    ORDER BY npc_name ASC
  `, [campaignId]);
	return rows;
};

const getFactionByCampaign = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT id, faction_name AS name
    FROM factions
    WHERE campaign_id = $1
    ORDER BY faction_name ASC
  `, [campaignId]);
	return rows;
};

// Link pcs with companions
const getPcsForCompanion = async (userId = null) => {
	const { rows } = await db.query(`
    SELECT
      id,
      pc_name AS name,
      campaign_id,
      user_id
    FROM pc_main
    WHERE ($1::integer IS NULL OR user_id = $1)
    ORDER BY pc_name ASC
  `, [userId]);

	return rows;
};

// Get campaign traits
const getCampaignTraits = async (campaignId) => {
	const { rows } = await db.query(`
		SELECT
			id,
			trait_name,
			description
		FROM campaign_traits
		WHERE campaign_id = $1
		ORDER BY trait_name ASC
	`, [campaignId]);
	return rows;
};

// Get Alignments
const getAlignments = async () => {
	const { rows } = await db.query(`
		SELECT
			id,
			alignment_name AS name
		FROM alignments
		ORDER BY sort_order ASC
	`);
	return rows;
};

// Get character info table data
const getRaces = async () => {
	const { rows } = await db.query(`
    SELECT id, race_name AS name
    FROM race
    ORDER BY race_name ASC
  `);
	return rows;
};

const getClasses = async () => {
	const { rows } = await db.query(`
    SELECT id, class_name AS name
    FROM classes
    ORDER BY class_name ASC
  `);
	return rows;
};

const getReligions = async () => {
	const { rows } = await db.query(`
    SELECT id, religion_name AS name
    FROM religions
    ORDER BY religion_name ASC
  `);
	return rows;
};

const getLanguages = async () => {
	const { rows } = await db.query(`
    SELECT id, language_name AS name
    FROM languages
    ORDER BY language_name ASC
  `);
	return rows;
};

const getSpeeds = async () => {
	const { rows } = await db.query(`
    SELECT id, speed_name AS name
    FROM speed
    ORDER BY id ASC
  `);
	return rows;
};

const getTitles = async () => {
	const { rows } = await db.query(`
    SELECT
      t.id,
      t.title_name,
      tr.title_rank_name,
      tr.sort_order
    FROM titles t
    LEFT JOIN title_ranks tr
      ON tr.id = t.rank_id
    ORDER BY tr.sort_order ASC, t.title_name ASC
  `);
	return rows;
};

const getAchievements = async () => {
	const { rows } = await db.query(`
    SELECT id, achievement_name
    FROM achievements
    ORDER BY achievement_name ASC
  `);
	return rows;
};


// Exports
export {
	getCampaigns, getActiveStatus,
	getPcByCampaign, getCompanionByCampaign, getNpcByCampaign, getFactionByCampaign, getPcsForCompanion, getCampaignTraits,
	getRaces, getClasses, getReligions, getLanguages, getSpeeds, getTitles, getAchievements, getAlignments
}