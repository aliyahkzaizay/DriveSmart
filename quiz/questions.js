$(function() {
  const jsonPath = 'route.json';  // adjust path if needed
  let data = null;
  let routeIndex = 0;             // choose which route to load (0 = Delaware)
  let questions = [];
  let current = 0;
  let correctCount = 0;

  // Load JSON via AJAX
  $.getJSON(jsonPath)
    .done(function(res) {
      data = res;
      const route = data.route[routeIndex];
      questions = route.questions || [];
      current = 0;
      correctCount = 0;
      renderQuestion();
    })
    .fail(function() {
      $('#question-title').text('Failed to load quiz data.');
    });

  function renderQuestion() {
    if (current >= questions.length) {
      return showResults();
    }

    const q = questions[current];
    $('#results').addClass('hidden');
    $('#feedback').addClass('hidden').removeClass('show');

    // Title and meta (top middle)
    $('#question-title').text(q.question);
    $('#question-meta').text(`Question ${current + 1}/${questions.length}`);

    // Options (2x2 grid)
    const grid = $('#options-grid');
    grid.empty();

    q.options.forEach((opt, idx) => {
      const btn = $('<button/>', {
        class: 'option-btn',
        text: opt
      }).on('click', function() {
        handleAnswer(idx, q.answer, q.explanation, $(this));
      });
      grid.append(btn);
    });
  }

  function handleAnswer(selectedIndex, correctIndex, explanation, $clicked) {
    // Disable further clicks
    $('.option-btn').prop('disabled', true);

    // Mark selections
    if (selectedIndex === correctIndex) {
      $clicked.addClass('correct');
      correctCount++;
      $('#feedback-text').text('Correct!');
    } else {
      $clicked.addClass('wrong');
      $('.option-btn').eq(correctIndex).addClass('correct');
      $('#feedback-text').text('Wrong!');
    }

    $('#explanation-text').text(explanation);
    $('#feedback').removeClass('hidden');

    // If last question, change Next to "See Results"
    if (current === questions.length - 1) {
      $('#next-btn').text('See Results');
    } else {
      $('#next-btn').text('Next');
    }
  }

  // Next question
  $('#next-btn').on('click', function() {
    current++;
    renderQuestion();
  });

  function showResults() {
    const total = questions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    $('#question-title').text('');
    $('#question-meta').text('');
    $('#options-grid').empty();
    $('#feedback').addClass('hidden');

    $('#results-summary').text(`${correctCount}/${total} correct`);
    $('#results-percentage').text(`${pct}%`);
    $('#results').removeClass('hidden');
  }

  // Optional: restart to retake same route
  $('#restart-btn').on('click', function() {
    current = 0;
    correctCount = 0;
    renderQuestion();
  });
});
