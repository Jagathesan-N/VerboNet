document.addEventListener('DOMContentLoaded', function () {
    const courseSelect = document.getElementById('courseSelect');
    const contentContainer = document.getElementById('contentContainer');
  
    // Check if elements are found
    console.log('courseSelect:', courseSelect);
    console.log('contentContainer:', contentContainer);
  
    // Populate course dropdown
    for (const course of courses) {
      const option = document.createElement('option');
      option.value = course.id;
      option.textContent = course.course_name;
      courseSelect.appendChild(option);
    }
  
    // Event listener for course selection
    courseSelect.addEventListener('change', function () {
      const selectedCourseId = courseSelect.value;
      console.log('Selected Course ID:', selectedCourseId);
      displayCourseContent(selectedCourseId);
    });
  
    // Function to display course content
    function displayCourseContent(courseId) {
      const course = courses.find(course => course.id === courseId);
  
      // Clear previous content
      contentContainer.innerHTML = '';
  
      // Display videos and documents
      if (course) {
        for (const contentItem of course.content) {
          const contentDiv = document.createElement('div');
          contentDiv.innerHTML = `
            <h3>${contentItem.title}</h3>
            <p>Video: <a href="${contentItem.videoUrl}" target="_blank">Watch Video</a></p>
            <p>Document: <a href="${contentItem.documentUrl}" target="_blank">${contentItem.documentType.toUpperCase()}</a></p>
          `;
          contentContainer.appendChild(contentDiv);
        }
      }
    }
  
    // Initial display
    displayCourseContent(courseSelect.value);
  });
  