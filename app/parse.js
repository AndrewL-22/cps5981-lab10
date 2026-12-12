'use strict';
// Parses the JSON body of a course-registration request.
// Expected shape: { "course": "CPS5981", "credits": 3 }
function parseRegistration(raw) {
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!body || typeof body.course !== 'string') return null;
  return {
    course: body.course.toUpperCase(),
    credits: Number(body.credits)
  };
}

module.exports = { parseRegistration };
