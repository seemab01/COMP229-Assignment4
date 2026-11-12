// Runs once when the server connects to MongoDB:
// 1) makes sure the hardcoded Admin account exists
// 2) adds my starting projects / education if those collections are empty
import User from "./models/user.model.js";
import Project from "./models/project.model.js";
import Qualification from "./models/qualification.model.js";
import config from "./config/config.js";

const me = { firstname: "Seemab", lastname: "Qureshi", email: "seemabqureshi1991@gmail.com" };

const projects = [
  {
    title: "General Ledger and Bank Reconciliation",
    completion: "2019-06-30",
    description:
      "Senior Account Executive at Sony Electronics, Pakistan. Matched ledger entries to bank and transaction reports, authorized payments and calculated depreciation.",
  },
  {
    title: "Internal Audit and Financial Reporting",
    completion: "2019-06-30",
    description:
      "Prepared profit and loss and cash flow statements, ran internal audits and worked with the external auditors at Sony Electronics, Pakistan.",
  },
  {
    title: "Full Stack Portfolio Website",
    completion: "2026-11-30",
    description:
      "This website! A MERN (MongoDB, Express, React, Node) portfolio with JWT sign in, user roles and CRUD.",
  },
];

const qualifications = [
  {
    title: "Software Engineering Technology (in progress)",
    completion: "2028-04-30",
    description: "Centennial College, Toronto",
  },
  {
    title: "Bachelor of Commerce (B.Com Hons)",
    completion: "2013-06-30",
    description: "Hailey College of Commerce",
  },
];

export default async function seed() {
  const email = config.adminEmail.toLowerCase();
  const admin = await User.findOne({ email });
  if (!admin) {
    await new User({
      name: config.adminName,
      email,
      password: config.adminPassword,
      role: "admin",
    }).save();
    console.log(`Admin account created: ${email}`);
  } else if (admin.role !== "admin") {
    admin.role = "admin";
    await admin.save();
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(projects.map((p) => ({ ...p, ...me })));
  }
  if ((await Qualification.countDocuments()) === 0) {
    await Qualification.insertMany(qualifications.map((q) => ({ ...q, ...me })));
  }
}
