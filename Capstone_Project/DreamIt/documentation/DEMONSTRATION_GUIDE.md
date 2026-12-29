# DreamIT — Capstone Demonstration Guide

## Demo Login Credentials
Use the quick-fill buttons on the `/login` page or enter these public demonstration accounts manually:

- **Student (Eligible):** `student@dreamit.com` / `Student@123` (CGPA `9.02`, CSE, Verified)
- **Student (Ineligible Demo):** `ineligible@dreamit.com` / `Student@123` (CGPA `6.50`, IT, below 7.0 cutoff)
- **Placement Officer / Admin:** `admin@dreamit.com` / `Admin@123`
- **Recruiter:** `recruiter@dreamit.com` / `Recruiter@123` (Microsoft)

## Recommended End-to-End Walkthrough
1. **Admin Login (`admin@dreamit.com`):**
   - Inspect **Dashboard** KPIs, department-wise chart, and pending recruiter queue.
   - Open **Students**, filter by *Pending* verification, and click **Verify** on a student record.
   - Open **Recruiter Approvals** and **Approve** a pending recruiter registration.
   - Open **Eligibility Criteria**, select a drive, adjust minimum CGPA to `7.0`, and review the live Eligible vs Ineligible cohort preview.
2. **Recruiter Login (`recruiter@dreamit.com`):**
   - Review company dashboard funnel and active Microsoft drives.
   - Open **Placement Drives → Create Drive** to publish a new opportunity with `Min CGPA = 7.0`.
3. **Eligible Student Login (`student@dreamit.com`):**
   - Open **Placement Drives** and verify eligibility badges update automatically.
   - Open the drive details page, inspect the criterion-by-criterion comparison table, and click **Apply Now**.
   - Confirm duplicate applications are now blocked (`Applied` status badge).
4. **Ineligible Student Login (`ineligible@dreamit.com`):**
   - Open the `7.0` CGPA drive and confirm the **Apply** button is disabled with clear explanation (`CGPA 6.50 is below the required minimum of 7.00`).
5. **Recruiter Assessment → Interview → Selection:**
   - Log back in as `recruiter@dreamit.com`.
   - In **Test Results**, publish an Aptitude or Technical Test score (automatic `Qualified` / `Not Qualified` evaluation).
   - In **Interviews**, schedule an interview for the applicant and later mark it **Completed**.
   - In **Selection Results**, publish the outcome as **Selected** with offered CTC (LPA).
6. **Verify Cross-Portal Sync:**
   - Student portal (`student@dreamit.com`) shows updated `Selected` application timeline, test score, interview record, and notifications.
   - Admin portal (`admin@dreamit.com`) **Analytics** automatically updates unique placed student counts, placement percentage, and package metrics.

## Resetting Demo Data
From any portal, navigate to **Settings → Reset Demo Data** and confirm the dialog to restore the original seeded dataset in `localStorage`.
