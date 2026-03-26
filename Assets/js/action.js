
  const backBtn = document.querySelector('.back-button');

  backBtn.addEventListener('click', function(e) {
    e.preventDefault(); // Page refresh/reload rokne ke liye
    
    // Agar aap chahte hain ke user usi position par jaye jahan se aaya tha
    if (document.referrer.indexOf(window.location.host) !== -1) {
        window.history.back(); 
    } else {
        window.location.href = 'index.html'; // Default page agar history na ho
    }
  });