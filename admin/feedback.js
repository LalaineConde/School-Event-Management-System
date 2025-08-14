let menuToggle = document.querySelector('.menuToggle');
        let header = document.querySelector('header');

        menuToggle.addEventListener('click', function() {
        header.classList.toggle('active');
});

function textEdit(id) {
    const titleElement = document.getElementById(`event-title-${id}`);
    const dateElement = document.getElementById(`event-date-${id}`);

    titleElement.contentEditable = true;
    dateElement.contentEditable = true;

    document.getElementById(`button-edit-${id}`).style.display = 'none';
    document.getElementById(`button-save-${id}`).style.display = 'block';
}

function textSave(id) {
    const titleElement = document.getElementById(`event-title-${id}`);
    const dateElement = document.getElementById(`event-date-${id}`);

    localStorage.setItem(`event-title-${id}`, titleElement.textContent);
    localStorage.setItem(`event-date-${id}`, dateElement.textContent);

    document.getElementById(`button-edit-${id}`).style.display = 'block';
    document.getElementById(`button-save-${id}`).style.display = 'none';
}

window.onload = function () {
    for (let i = 1; i <= 4; i++) {
        const savedTitle = localStorage.getItem(`event-title-${i}`);
        const savedDate = localStorage.getItem(`event-date-${i}`);
        const titleElement = document.getElementById(`event-title-${i}`);
        const dateElement = document.getElementById(`event-date-${i}`);

        if (savedTitle) {
            titleElement.textContent = savedTitle;
        }

        if (savedDate) {
            dateElement.textContent = savedDate;
        }
    }
}

