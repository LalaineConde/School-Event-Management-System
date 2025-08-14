let menuToggle = document.querySelector('.menuToggle');
        let header = document.querySelector('header');

        menuToggle.addEventListener('click', function() {
        header.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', function() {
    const dropdownTriggers = document.querySelectorAll('.dropdown');

    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const dropdownMenu = this.querySelector('.dropdown-menu');
            dropdownMenu.classList.toggle('show');
        });
    });

    $(document).ready(function () {
        $('#calendar').fullCalendar({
        });
    });

});