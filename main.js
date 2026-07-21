const toggle = document.getElementById('themeToggle');
const icon = document.querySelector('.theme-icon');
const root = document.documentElement;
const preferedTheme = localStorage.getItem('theme');

//selected during previous usage of the website
if(preferedTheme){
    root.setAttribute('data-theme', preferedTheme);
}
else{
    root.setAttribute('data-theme', 'light'); //default theme
}

//set icons based on the current selected theme
//for now: using emojis as icon placeholders for the themes
if(preferedTheme == 'dark'){
    icon.textContent = '🌙';
} else{
    icon.textContent = '☀️';
}

//theme change logic
toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');

    if(current === 'light'){
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        icon.textContent = '🌙';
    }else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        icon.textContent = '☀️';
    }
});