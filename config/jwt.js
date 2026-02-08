/**
 * JWT config and helpers. Used by auth controller and auth middleware.
 */
var ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'access-secret-dev';
var REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh-secret-dev';
var ACCESS_EXPIRES = process.env.JWT_ACCESS_EXPIRES || '15m';
var REFRESH_EXPIRES = process.env.JWT_REFRESH_EXPIRES || '7d';

function expiresInSeconds(expires) {
  if (typeof expires === 'number' && !isNaN(expires)) return expires;
  var str = String(expires);
  var num = parseInt(str, 10);
  if (!isNaN(num)) return num;
  var match = str.match(/^(\d+)([smhd])$/);
  if (!match) return 900;
  var n = parseInt(match[1], 10);
  var unit = match[2];
  if (unit === 's') return n;
  if (unit === 'm') return n * 60;
  if (unit === 'h') return n * 3600;
  if (unit === 'd') return n * 86400;
  return 900;
}

module.exports = {
  ACCESS_SECRET,
  REFRESH_SECRET,
  ACCESS_EXPIRES,
  REFRESH_EXPIRES,
  expiresInSeconds,
};
