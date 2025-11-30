# 📚 Student Attendance System

A web-based attendance management system for teachers to track student attendance across different classes and periods. The system supports Excel file import/export for attendance records.

## ✨ Features

- **Teacher & Class Selection**: Teachers can select their name and class from dropdown menus
- **Period Selection**: Choose from 6 different periods throughout the day
- **Student Attendance Tracking**: Mark students as present or absent with visual indicators
- **Quick Actions**: Bulk mark all students as present or absent
- **Real-time Statistics**: View attendance summary including total, present, absent count and attendance rate
- **Excel Integration**:
  - Export attendance data to Excel files
  - Load existing Excel files to view/update attendance
  - Separate sheets for each class
  - Historical attendance records by date and period
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **User-Friendly Interface**: Modern, intuitive design with visual feedback

## 📋 Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - runs entirely in the browser
- Internet connection (for loading SheetJS library from CDN)

## 🚀 Getting Started

### Installation

1. Extract all files to a folder on your computer
2. The project structure should look like this:

```
attendance-system/
├── index.html
├── generate-template.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── data/
```

### Running the Application

1. **Generate Sample Excel Template** (Optional):

   - Open `generate-template.html` in your web browser
   - Click "Generate Sample Excel File" button
   - A file named `Attendance_Template.xlsx` will be downloaded
   - This template contains sample data for all classes

2. **Start Taking Attendance**:

   - Open `index.html` in your web browser
   - Select your teacher name from the dropdown
   - Select the class you're teaching
   - Select the current period
   - The student list will appear automatically

3. **Mark Attendance**:

   - Click "Present" or "Absent" buttons for each student
   - Use "Mark All Present" or "Mark All Absent" for quick actions
   - Student cards will change color based on status:
     - Green = Present
     - Red = Absent

4. **Save to Excel**:

   - Click "💾 Save Attendance to Excel" button
   - A file will be downloaded with today's date and class name
   - The file contains all attendance records for that class

5. **Load Existing Excel**:
   - Click "📂 Load Excel File" button
   - Select a previously saved Excel file
   - If there's existing attendance for today and current period, it will be loaded automatically

## 📊 Excel File Structure

Each Excel file contains multiple sheets (one per class):

| Date       | Period   | Student ID | Student Name  | Status  | Teacher   |
| ---------- | -------- | ---------- | ------------- | ------- | --------- |
| 2025-11-30 | Period 1 | S001       | Alice Johnson | present | Mr. Smith |
| 2025-11-30 | Period 1 | S002       | Bob Smith     | absent  | Mr. Smith |

- **Date**: Attendance date (YYYY-MM-DD format)
- **Period**: Class period (Period 1-6)
- **Student ID**: Unique student identifier
- **Student Name**: Full name of the student
- **Status**: "present" or "absent"
- **Teacher**: Name of the teacher who marked attendance

## 🎓 Pre-configured Data

### Teachers

- Mr. Smith
- Mrs. Johnson
- Ms. Williams
- Mr. Brown
- Dr. Davis

### Classes

- Class 1A (8 students)
- Class 1B (6 students)
- Class 2A (6 students)
- Class 2B (5 students)
- Class 3A (5 students)
- Class 3B (5 students)

### Periods

- Period 1 (8:00 AM - 9:00 AM)
- Period 2 (9:00 AM - 10:00 AM)
- Period 3 (10:00 AM - 11:00 AM)
- Period 4 (11:00 AM - 12:00 PM)
- Period 5 (1:00 PM - 2:00 PM)
- Period 6 (2:00 PM - 3:00 PM)

## 🔧 Customization

### Adding More Teachers

Edit `index.html`, find the `teacherSelect` section and add more options:

```html
<option value="Your Name">Your Name</option>
```

### Adding More Classes

Edit `index.html` to add class options, and edit `js/app.js` to add student data:

```javascript
const classStudents = {
  "Class 4A": [
    { id: "S036", name: "New Student" },
    // Add more students...
  ],
};
```

### Changing Periods

Edit `index.html` to modify the period options in the `periodSelect` section.

## 💡 Tips

1. **Daily Workflow**:

   - Generate or load your Excel template at the start of the day
   - Mark attendance for each period
   - Save after each period or at the end of the day

2. **Data Management**:

   - Keep separate Excel files for each month or term
   - Name files descriptively (e.g., "Attendance_November_2025.xlsx")
   - Backup your Excel files regularly

3. **Multiple Teachers**:

   - Each teacher can use the same Excel file
   - The teacher's name is recorded with each attendance entry
   - Multiple teachers can teach the same class at different periods

4. **Offline Use**:
   - After first load, you can work offline
   - Excel files are saved locally to your computer
   - No internet required after initial page load

## 🐛 Troubleshooting

**Problem**: Students don't appear after selecting class

- **Solution**: Make sure you selected teacher, class, AND period

**Problem**: Excel file won't download

- **Solution**: Check your browser's download settings and allow downloads from this page

**Problem**: Loaded Excel file doesn't show attendance

- **Solution**: Make sure the Excel file has the correct sheet names matching your class names

**Problem**: Attendance not saving

- **Solution**: Ensure you clicked "Save Attendance to Excel" button after marking attendance

## 📱 Browser Compatibility

- ✅ Google Chrome (Recommended)
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari
- ✅ Opera

## 🔒 Privacy & Security

- All data is stored locally on your computer
- No data is sent to any server
- Excel files are only saved to your local downloads folder
- No account or login required

## 📝 License

This project is free to use and modify for educational purposes.

## 🤝 Support

For questions or issues:

1. Check this README file
2. Review the HTML comments in the code
3. Ensure your browser is up to date

## 🎯 Future Enhancements (Optional)

- Print attendance reports
- Generate monthly/term reports
- Email attendance reports
- Student photos
- Barcode/QR code scanning for quick attendance
- Mobile app version

---

**Version**: 1.0  
**Last Updated**: November 30, 2025  
**Developed for**: Educational Institutions
