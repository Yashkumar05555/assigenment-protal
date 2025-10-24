// Mock API backed by localStorage.
// Replace these functions with real API calls later.

const KEY = "cap_full_v1";
const delay = (ms = 300) => new Promise((res) => setTimeout(res, ms));

function seed() {
  const raw = localStorage.getItem(KEY);
  if (raw) return JSON.parse(raw);

  const users = [
    { id: "u_admin", name: "Admin", email: "admin@site", role: "admin", password: "admin" },
    { id: "u_teacher", name: "Mr. Teacher", email: "teacher@site", role: "teacher", password: "teacher" },
    { id: "u_student", name: "Jane Student", email: "student@site", role: "student", password: "student" },
  ];

  const classes = [
    { id: "c1", title: "Math 101", code: "M101", description: "Basic Math course", teacherId: "u_teacher", members: ["u_student"], createdAt: Date.now() },
  ];

  const assignments = [
    { id: "a1", classId: "c1", title: "Algebra HW", description: "Solve 10 problems", dueAt: Date.now() + 5*24*60*60*1000, createdBy: "u_teacher", createdAt: Date.now() },
  ];

  const submissions = [
    // sample: { id, assignmentId, studentId, link, submittedAt, status, grade }
  ];

  const data = { users, classes, assignments, submissions };
  localStorage.setItem(KEY, JSON.stringify(data));
  return data;
}

function readData() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : seed();
}
function writeData(d) {
  localStorage.setItem(KEY, JSON.stringify(d));
}

// simple token: token:<userId>
function makeToken(user) {
  return `token:${user.id}`;
}

export async function apiRegister({ name, email, password, role = "student" }) {
  await delay();
  const d = readData();
  if (d.users.find(u => u.email === email)) throw new Error("Email already used");
  const id = "u_" + Math.random().toString(36).slice(2,9);
  const user = { id, name, email, password, role };
  d.users.push(user);
  writeData(d);
  return { user: { id, name, email, role }, token: makeToken(user) };
}

export async function apiLogin({ email, password }) {
  await delay();
  const d = readData();
  const user = d.users.find(u => u.email === email && u.password === password);
  if (!user) throw new Error("Invalid credentials");
  return { user: { id: user.id, name: user.name, email: user.email, role: user.role }, token: makeToken(user) };
}

export async function apiGetClasses() {
  await delay();
  return readData().classes;
}

export async function apiAddClass({ title, code, description, teacherId }) {
  await delay();
  const d = readData();
  const id = "c_" + Math.random().toString(36).slice(2,9);
  const cls = { id, title, code, description, teacherId, members: [], createdAt: Date.now() };
  d.classes.push(cls);
  writeData(d);
  return cls;
}

export async function apiGetAssignments(classId = null) {
  await delay();
  const arr = readData().assignments;
  return classId ? arr.filter(a => a.classId === classId) : arr;
}

export async function apiAddAssignment({ classId, title, description, dueAt, createdBy }) {
  await delay();
  const d = readData();
  const id = "a_" + Math.random().toString(36).slice(2,9);
  const asg = { id, classId, title, description, dueAt, createdBy, createdAt: Date.now() };
  d.assignments.push(asg);
  writeData(d);
  return asg;
}

export async function apiGetSubmissions(assignmentId = null) {
  await delay();
  const arr = readData().submissions;
  return assignmentId ? arr.filter(s => s.assignmentId === assignmentId) : arr;
}

export async function apiAddSubmission({ assignmentId, studentId, link }) {
  await delay();
  const d = readData();
  const id = "s_" + Math.random().toString(36).slice(2,9);
  const submission = { id, assignmentId, studentId, link, submittedAt: Date.now(), status: "submitted", grade: null };
  d.submissions.push(submission);
  writeData(d);
  return submission;
}

export async function apiGradeSubmission(submissionId, grade) {
  await delay();
  const d = readData();
  const s = d.submissions.find(x => x.id === submissionId);
  if (!s) throw new Error("Submission not found");
  s.grade = grade;
  s.status = "graded";
  writeData(d);
  return s;
}
