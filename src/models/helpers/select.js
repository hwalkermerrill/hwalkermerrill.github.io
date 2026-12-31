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
const getRaces = async (campaignId) => {
	const { rows } = await db.query(`
		SELECT
      r.id,
      r.race_name AS name,
      r.source,
      r.is_other,

			COALESCE(crs.limited, r.limited) AS limited,
      COALESCE(crs.remaining, r.remaining) AS remaining,
      COALESCE(crs.prejudiced, r.prejudiced) AS prejudiced,
      COALESCE(crs.is_recommended, r.is_recommended) AS is_recommended

		FROM race AS r
    LEFT JOIN campaign_race_settings AS crs
      ON crs.race_id = r.id
      AND crs.campaign_id = $1
    ORDER BY
      r.source ASC NULLS LAST,
      r.race_name ASC
  `, [campaignId]);
	return rows;
};

const getClasses = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT
      c.id,
      c.class_name AS name,
      c.source,
      c.class_type,
      c.magic_type,
      c.caster_spontaneous,
      c.has_companion,

      COALESCE(
        ccs.is_recommended,
        c.is_recommended
      ) AS is_recommended

    FROM classes AS c
    LEFT JOIN campaign_class_settings AS ccs
      ON ccs.class_id = c.id
      AND ccs.campaign_id = $1
    ORDER BY
      MIN(c.id) OVER (PARTITION BY c.source) ASC NULLS LAST,
      c.class_name ASC
  `, [campaignId]);
	return rows;
};

const getReligions = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT
      r.id,
      r.religion_name AS name,
      r.obscurity,

      COALESCE(
        crs.is_recommended,
        r.is_recommended
      ) AS is_recommended,

      COALESCE(
        crs.is_restricted,
        r.is_restricted
      ) AS is_restricted

    FROM religions AS r

		LEFT JOIN campaign_religion_settings AS crs
      ON crs.religion_id = r.id
      AND crs.campaign_id = $1

    ORDER BY 
		COALESCE(crs.is_recommended, r.is_recommended) DESC,
		religion_name ASC
  `, [campaignId]);
	return rows;
};

const getLanguages = async (campaignId) => {
	const { rows } = await db.query(`
    SELECT
      l.id,
      l.language_name AS name,
      l.is_dialect,
      l.is_ancient,
      l.is_secret,

      COALESCE(
        cls.is_recommended,
        l.is_recommended
      ) AS is_recommended

    FROM languages AS l

    LEFT JOIN campaign_language_settings AS cls
      ON cls.language_id = l.id
      AND cls.campaign_id = $1

    ORDER BY
      COALESCE(cls.is_recommended, l.is_recommended) DESC,
      l.language_name ASC
  `, [campaignId]);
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