
google.charts.load('current', {'packages':['bar']});
      google.charts.setOnLoadCallback(drawChart);

      function drawChart() {
        var data = google.visualization.arrayToDataTable([
          ['Question No.', 'Highly Satisfied', 'Satisfied', 'Neither Satisfied nor Dissatisfied', 'Dissatisfied', 'Higly Dissatisfied'],
          ['Q1', 200, 400, 200, 300, 100],
          ['Q2', 200, 460, 250, 300, 100],
          ['Q3', 500, 190, 300, 200, 100],
          ['Q4', 130, 500, 350, 300, 100],
          ['Q5', 130, 500, 350, 300, 100]
        ]);

        var options = {
          chart: {
            title: 'Feedback Result for [Event Name]',
            subtitle: 'Satisfactory Level on the Event',
          },
          bars: 'vertical',
          vAxis: {format: 'decimal'},
          weight:'100%',
          height: 400,
          colors: ['#00008F', '#00008F', '#F7EDBC', '#FDC63F', '#FAA211']
        };

        var chart = new google.charts.Bar(document.getElementById('chart_div'));

        chart.draw(data, google.charts.Bar.convertOptions(options));

        
        chart.draw(data, google.charts.Bar.convertOptions(options));
          
        
      }

      document.addEventListener('DOMContentLoaded', function() {
        var feedbackData = [
            "Feedback from Student 1",
            "Feedback from Student 2",
            "Feedback from Student 3"
        ]; // Replace with actual feedback data
    
        var feedbackTitle = document.getElementById('feedback-title');
        var feedbackParagraph = document.getElementById('feedback-text');
        var nextBtn = document.getElementById('next_btn');
    
        var currentIndex = 0;
    
        function displayFeedback(index) {
            feedbackParagraph.textContent = feedbackData[index];
        }
    
        displayFeedback(currentIndex);
    
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % feedbackData.length;
            displayFeedback(currentIndex);
        });
    });

    let menuToggle = document.querySelector('.menuToggle');
    let header = document.querySelector('header');

    menuToggle.addEventListener('click', function() {
    header.classList.toggle('active');
});
