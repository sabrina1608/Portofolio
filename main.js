const toggle = document.getElementById('themeToggle');
const icon = document.querySelector('.theme-icon');
const root = document.documentElement;

//set icons based on the current selected theme
//for now: using emojis as icon placeholders for the themes
const currentTheme = root.getAttribute('data-theme');

if(currentTheme == 'dark'){
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
} else{
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
}

//theme change logic
toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');

    if(current === 'light'){
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
});


//filtering projects logic
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

//do only if there are filtering buttons on the page
if(filterButtons.length > 0) {
    filterButtons.forEach((button) => {

        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => {
                btn.classList.remove('active');
            });

            button.classList.add('active');

            //save which filter (Individual/Group) was selected
            const selected = button.getAttribute('data-filter');

            //show only the projects from the selected category
            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');

                if(category === selected){
                    card.classList.add('visible');
                } else{
                    card.classList.remove('visible');
                }

                
            });
        });
    });

    //filter works on load too
    const defaultFilter = document.querySelector('.filter-btn.active');
    if(defaultFilter) {
        defaultFilter.click();   
    }
};