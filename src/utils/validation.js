function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function toNumber(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : NaN;
  }

  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : NaN;
  }

  return NaN;
}

function isValidLatitude(value) {
  const latitude = toNumber(value);
  return !Number.isNaN(latitude) && latitude >= -90 && latitude <= 90;
}

function isValidLongitude(value) {
  const longitude = toNumber(value);
  return !Number.isNaN(longitude) && longitude >= -180 && longitude <= 180;
}

function validateAddSchoolPayload(payload = {}) {
  const errors = [];

  if (!isNonEmptyString(payload.name)) {
    errors.push("name is required and must be a non-empty string");
  }

  if (!isNonEmptyString(payload.address)) {
    errors.push("address is required and must be a non-empty string");
  }

  if (!isValidLatitude(payload.latitude)) {
    errors.push("latitude must be a valid number between -90 and 90");
  }

  if (!isValidLongitude(payload.longitude)) {
    errors.push("longitude must be a valid number between -180 and 180");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

function validateListSchoolQuery(query = {}) {
  const errors = [];
  const latitude = query.latitude ?? query.lat;
  const longitude = query.longitude ?? query.lon ?? query.lng;

  if (!isValidLatitude(latitude)) {
    errors.push("latitude query param is required and must be between -90 and 90");
  }

  if (!isValidLongitude(longitude)) {
    errors.push("longitude query param is required and must be between -180 and 180");
  }

  return {
    isValid: errors.length === 0,
    errors,
    latitude: toNumber(latitude),
    longitude: toNumber(longitude)
  };
}

module.exports = {
  toNumber,
  validateAddSchoolPayload,
  validateListSchoolQuery
};
