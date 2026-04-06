function navigateTo(page, sectionId) {
    localStorage.setItem('currentPage', page);
    localStorage.setItem('currentSection', sectionId);
    loadPage(page);
}

function loadPage(page) {
    fetch(page)
        .then(response => response.text())
        .then(data => {
            document.body.innerHTML = data;
            showActiveSection();
        });
}

function showActiveSection() {
    const sectionId = localStorage.getItem('currentSection') || 'section1'; // Default to section1
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showActiveSection();
           
    
    // Si no hay sección activa, forzar a la sección 1
    if (!localStorage.getItem('currentSection')) {
        localStorage.setItem('currentSection', 'section1');
    }
});

function toggleNavbar() {
    const navbar = document.getElementById('navbar');
    navbar.style.display = (navbar.style.display === 'none' || navbar.style.display === '') ? 'flex' : 'none';
}

function toggleDropdown(button) {
    const dropdowns = document.querySelectorAll('.dropdown-content');
    const dropdownContent = button.nextElementSibling;
    
    


    // Cerrar todos los dropdowns
    dropdowns.forEach(content => {
        if (content !== dropdownContent) {
            content.style.display = 'none';
        }
    });

    // Alternar el dropdown actual
    dropdownContent.style.display = (dropdownContent.style.display === 'block') ? 'none' : 'block';
}


//se aumento esto
// Muestra la Sección 1 al cargar la página
window.onload = function() {
    showSection('seccion1', 'dropdown1');
};
