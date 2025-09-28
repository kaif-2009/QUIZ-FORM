  // Utility: normalize text for comparison
    function normalize(text){
      return String(text || '').trim().toLowerCase().replace(/\s+/g,' ');
    }

    // Gather user answers and grade
    document.getElementById('submit').addEventListener('click', function(){
      const form = document.getElementById('quizForm');
      const questions = form.querySelectorAll('.question');
      let score = 0;
      let maxScore = questions.length;

      questions.forEach(q => {
        q.classList.remove('correct','incorrect');
        const qid = q.id;
        const correct = q.dataset.answer; // e.g. "b" or "ac"

        if(q.querySelector('input[type="radio"]')){
          // single-choice
          const sel = form.querySelector('input[name='+qid+']:checked');
          const val = sel ? sel.value : '';
          if(val === correct){ score++; q.classList.add('correct'); }
          else q.classList.add('incorrect');
        } else if(q.querySelector('input[type="checkbox"]')){
          // multiple-choice: collect checked values in alphabetical order
          const checked = Array.from(form.querySelectorAll('input[name='+qid+']:checked')).map(i=>i.value).sort().join('');
          if(checked === correct) { score++; q.classList.add('correct'); }
          else q.classList.add('incorrect');
        } else {
          // text input
          const text = form.querySelector('input[name='+qid+']').value;
          if(normalize(text) === normalize(correct)) { score++; q.classList.add('correct'); }
          else q.classList.add('incorrect');
        }
      });

      const resultArea = document.getElementById('resultArea');
      resultArea.innerHTML = '';
      const percent = Math.round((score / maxScore) * 100);
      const message = document.createElement('div');
      message.className = 'result';
      message.innerHTML = `<strong>Your score: ${score} / ${maxScore} (${percent}%)</strong>`;
      resultArea.appendChild(message);

      // Add per-question feedback (show correct answers)
      questions.forEach(q => {
        const feedback = document.createElement('div');
        feedback.className = 'feedback';
        const correct = q.dataset.answer;

        // human-readable correct answer mapping
        let human;
        switch(q.id){
          case 'q1': human = '&lt;p&gt;'; break;
          case 'q2': human = 'alt'; break;
          case 'q3': human = '&lt;h1&gt;, &lt;h3&gt; (both headings)'; break;
          case 'q4': human = 'Hypertext Markup Language'; break;
          case 'q5': human = '&lt;a&gt;'; break;
          default: human = correct;
        }
        feedback.innerHTML = `<small>Correct answer: ${human}</small>`;
        q.appendChild(feedback);
      });

      // Focus result for accessibility
      resultArea.scrollIntoView({behavior:'smooth', block:'center'});
    });

    // Reset behavior: clear selections and remove feedback/highlights
    document.getElementById('reset').addEventListener('click', function(){
      const form = document.getElementById('quizForm');
      form.reset();
      document.querySelectorAll('.question').forEach(q=>{
        q.classList.remove('correct','incorrect');
        const old = q.querySelectorAll('.feedback');
        old.forEach(n=>n.remove());
      });
      document.getElementById('resultArea').innerHTML = '';
    });

    // Improve keyboard accessibility: allow Enter to submit when focused inside form
    document.getElementById('quizForm').addEventListener('keydown', function(e){
      if(e.key === 'Enter'){
        e.preventDefault();
        document.getElementById('submit').click();
      }
    });