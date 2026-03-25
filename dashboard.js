function toggleDropdown(dropdownId) {
    var dropdown = document.getElementById(dropdownId);
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
window.onclick = function(event) {
    if (!event.target.closest('.dropdown-wrapper')) {
        var dropdowns = document.querySelectorAll('.secan-dropdown.show, .outlier-dropdown.show');
        dropdowns.forEach(function(openDropdown) {
            openDropdown.classList.remove('show');
        });
    }
}
