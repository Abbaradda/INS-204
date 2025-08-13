// Basic interactivity for forms
document.addEventListener("DOMContentLoaded", function() {
  // Contact Form
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for contacting us!');
      contactForm.reset();
    });
  }

  // Signup Form
  const signupForm = document.querySelector('.signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Registration successful!');
      signupForm.reset();
    });
  }

  // Login Form
  const loginForm = document.querySelector('.login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Logged in successfully!');
      loginForm.reset();
    });
  }

  // Profile Form
  const profileForm = document.querySelector('.profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Profile updated!');
      profileForm.reset();
    });
  }

  // Newsletter Management
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Newsletter deleted!');
    });
  });
  document.querySelectorAll('.update-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Newsletter updated!');
    });
  });

  // Timetable Management
  const timetableForm = document.querySelector('.timetable-form');
  if (timetableForm) {
    timetableForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Timetable updated!');
      timetableForm.reset();
    });
  }

  // Course Management
  const courseForm = document.querySelector('.course-form');
  if (courseForm) {
    courseForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Course added/updated!');
      courseForm.reset();
    });
  }

  // Lecture Notes Upload
  const notesForm = document.querySelector('.notes-form');
  if (notesForm) {
    notesForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Lecture notes uploaded!');
      notesForm.reset();
    });
  }

  // Assignment Upload
  const assignmentForm = document.querySelector('.assignment-form');
  if (assignmentForm) {
    assignmentForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Assignment uploaded!');
      assignmentForm.reset();
    });
  }

  // Attendance
  const attendanceForm = document.querySelector('.attendance-form');
  if (attendanceForm) {
    attendanceForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Attendance recorded!');
      attendanceForm.reset();
    });
  }
  document.querySelectorAll('.print-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      alert('Attendance record printed!');
    });
  });

  // Search
  const searchForm = document.querySelector('.search-form');
  const searchResults = document.querySelector('.search-results');
  if (searchForm && searchResults) {
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const query = searchForm.search.value;
      searchResults.innerHTML = `<p>Searching for: <strong>${query}</strong></p>`;
      // Optionally, add more search logic here
    });
  }
});