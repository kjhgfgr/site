
let btn = document.querySelector('.scroll-to-top');

if (btn) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.classList.add('show');
        } else {
            btn.classList.remove('show');
        }
    });

    btn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


let counterBtn = document.querySelector('.header__counter');

if (counterBtn) {

    let sessionVisited = sessionStorage.getItem('sessionVisited'); 
    let visitCount = localStorage.getItem('visitCount');
    
    if (visitCount === null) {
        visitCount = 1;
        localStorage.setItem('visitCount', visitCount);
    }
    
    if (sessionVisited === null) {
        visitCount = Number(visitCount) + 1;
        localStorage.setItem('visitCount', visitCount);
        sessionStorage.setItem('sessionVisited', 'true');
    } else {
        visitCount = localStorage.getItem('visitCount');
    }
    
    counterBtn.textContent = `Счетчик посещений: ${visitCount}`;
}