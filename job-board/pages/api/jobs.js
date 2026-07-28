// In-memory job store (resets on cold start — fine for a demo/assessment;
// swap this out for a real DB like MongoDB/Postgres in production).
let jobs = [
  {
    id: 1,
    title: "Frontend Engineer",
    company: "Nimbus Labs",
    location: "Hyderabad, IN",
    type: "Full-time",
    description: "Build delightful UI with React and Tailwind.",
    postedAt: "2026-07-20",
  },
  {
    id: 2,
    title: "Backend Engineer (Node.js)",
    company: "Orbit Systems",
    location: "Remote",
    type: "Full-time",
    description: "Design and scale REST APIs and services.",
    postedAt: "2026-07-22",
  },
  {
    id: 3,
    title: "SDE Intern",
    company: "TripFactory",
    location: "Bengaluru, IN",
    type: "Internship",
    description: "Work across full-stack features with Java and React.",
    postedAt: "2026-07-23",
  },
];
let nextId = 4;

export default function handler(req, res) {
  switch (req.method) {
    case "GET": {
      const { q, location } = req.query;
      let results = jobs;
      if (q) {
        const term = String(q).toLowerCase();
        results = results.filter(
          (j) =>
            j.title.toLowerCase().includes(term) ||
            j.company.toLowerCase().includes(term) ||
            j.description.toLowerCase().includes(term)
        );
      }
      if (location) {
        const loc = String(location).toLowerCase();
        results = results.filter((j) =>
          j.location.toLowerCase().includes(loc)
        );
      }
      return res.status(200).json({ jobs: results });
    }

    case "POST": {
      const { title, company, location, type, description } = req.body || {};
      if (!title || !company || !location || !type) {
        return res.status(400).json({
          error: "title, company, location and type are required",
        });
      }
      const job = {
        id: nextId++,
        title,
        company,
        location,
        type,
        description: description || "",
        postedAt: new Date().toISOString().slice(0, 10),
      };
      jobs = [job, ...jobs];
      return res.status(201).json({ job });
    }

    case "DELETE": {
      const { id } = req.query;
      const jobId = Number(id);
      const exists = jobs.some((j) => j.id === jobId);
      if (!exists) {
        return res.status(404).json({ error: "Job not found" });
      }
      jobs = jobs.filter((j) => j.id !== jobId);
      return res.status(200).json({ success: true });
    }

    default:
      res.setHeader("Allow", ["GET", "POST", "DELETE"]);
      return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}
