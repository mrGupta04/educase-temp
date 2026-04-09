const pool = require("../config/db");
const { haversineDistanceKm } = require("../utils/distance");
const {
  toNumber,
  validateAddSchoolPayload,
  validateListSchoolQuery
} = require("../utils/validation");

async function addSchool(req, res, next) {
  try {
    const validation = validateAddSchoolPayload(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const schoolData = {
      name: req.body.name.trim(),
      address: req.body.address.trim(),
      latitude: toNumber(req.body.latitude),
      longitude: toNumber(req.body.longitude)
    };

    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [schoolData.name, schoolData.address, schoolData.latitude, schoolData.longitude]
    );

    return res.status(201).json({
      message: "School added successfully",
      data: {
        id: result.insertId,
        ...schoolData
      }
    });
  } catch (error) {
    return next(error);
  }
}

async function listSchools(req, res, next) {
  try {
    const validation = validateListSchoolQuery(req.query);

    if (!validation.isValid) {
      return res.status(400).json({
        message: "Validation failed",
        errors: validation.errors
      });
    }

    const [schools] = await pool.execute(
      "SELECT id, name, address, latitude, longitude FROM schools"
    );

    const schoolsWithDistance = schools
      .map((school) => {
        const distanceKm = haversineDistanceKm(
          validation.latitude,
          validation.longitude,
          school.latitude,
          school.longitude
        );

        return {
          ...school,
          distance_km: Number(distanceKm.toFixed(3))
        };
      })
      .sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      message: "Schools fetched successfully",
      count: schoolsWithDistance.length,
      user_location: {
        latitude: validation.latitude,
        longitude: validation.longitude
      },
      data: schoolsWithDistance
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  addSchool,
  listSchools
};
