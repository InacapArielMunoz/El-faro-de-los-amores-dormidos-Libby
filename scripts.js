document.querySelectorAll('.book-option').forEach(option => {
    option.addEventListener('touchstart', () => {
        option.style.transform = 'translateY(-3px) scale(1.01)';
        option.style.borderColor = '#5dade2';
    });
    
    option.addEventListener('touchend', () => {
        setTimeout(() => {
            option.style.transform = 'translateY(0) scale(1)';
            option.style.borderColor = '#3498db';
        }, 150);
    });
    
    option.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) {
            option.style.transform = 'translateY(-5px) scale(1.02)';
            option.style.borderColor = '#5dade2';
        }
    });
    
    option.addEventListener('mouseleave', () => {
        if (window.matchMedia('(hover: hover)').matches) {
            option.style.transform = 'translateY(0) scale(1)';
            option.style.borderColor = '#3498db';
        }
    });
});

function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function selectAudiobook() {
    showLoading();
    
    setTimeout(() => {
        window.open('https://libbyapp.com/search/bibliotecasinacap/search/query-el%20faro%20de%20los%20amores%20dormidos/page-1/9317131', '_blank');
        hideLoading();
    }, 1500);
}

function selectEbook() {
    showLoading();
    
    setTimeout(() => {
        window.open('https://libbyapp.com/search/bibliotecasinacap/search/query-el%20faro%20de%20los%20amores%20dormidos/page-1/9101613', '_blank');
        hideLoading();
    }, 1500);
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.title').addEventListener('click', () => {
        const title = document.querySelector('.title');
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'fadeIn 1.5s ease-in-out';
        }, 100);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === '1') selectAudiobook();
        if (e.key === '2') selectEbook();
    });
});