
  const backBtn = document.querySelector('.back-button');

  backBtn.addEventListener('click', function(e) {
    e.preventDefault(); 
    
    
    if (document.referrer.indexOf(window.location.host) !== -1) {
        window.history.back(); 
    } else {
        window.location.href = 'index.html'; 
    }
  });