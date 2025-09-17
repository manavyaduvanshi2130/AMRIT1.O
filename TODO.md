# TODO: Fix Admin Dashboard Report Table Columns

## Description:
The admin dashboard report table should correctly display the following columns with accurate data:
- Report ID
- Mobile Number
- Affected People
- Name
- Area
- Problem Type
- Status
- Admin Comment
- Update Status
- Add Comment

## Tasks:
- Verify and fix data mapping in `AMRIT/adminDashboard.html` renderReports() function to ensure correct values appear in each column.
- Ensure `Report ID` shows the complaintId from stored reports.
- Ensure `Mobile Number` shows the mobile number only.
- Ensure `Name` shows the reporter's name only.
- Ensure `Affected People` shows the correct count (currently placeholder or incorrect).
- Confirm data structure in `AMRIT/js/reportForm.js` matches the keys used in admin dashboard.
- Test the updated admin dashboard table for correct display of all columns.
- Fix any UI issues related to the table display.

## Priority:
High - This is critical for admin usability and data accuracy.
