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

    //edit text for event title
    const editableHeading5 = document.getElementById('editableHeading5');
    const editButton5 = document.getElementById('editButton5');
    const saveButton5 = document.getElementById('saveButton5');

    editButton5.addEventListener('click', function() {
        toggleEditable(editableHeading5);
    });

    saveButton5.addEventListener('click', function() {
        saveChanges(editableHeading5);
    });

    function toggleEditable(element) {
        const isEditable = element.contentEditable === 'true';
        element.contentEditable = !isEditable;
        element.focus();
    }
    
    //save the text
    function saveChanges(element) {
        localStorage.setItem(element.id, element.innerText);
    }

    const savedHeadingText5 = localStorage.getItem('editableHeading5');

    if (savedHeadingText5) {
        editableHeading5.innerText = savedHeadingText5;
    }
    
    //saved register link from local storage
    const registerLinkInput5 = document.getElementById('editableRegisterLink5');
    const reglinkButton5 = document.getElementById('reglinkButton5');
    const saveRegButton5 = document.getElementById('saveRegButton5');
    const savedRegisterLink5 = localStorage.getItem('savedRegisterLink5');
    
    if (savedRegisterLink5) {
        registerLinkInput5.href = savedRegisterLink5;
        registerLinkInput5.innerText = savedRegisterLink5;
    }

    saveRegButton5.addEventListener('click', function() {
        const registerLinkUrl5 = registerLinkInput5.innerText;
        if (registerLinkUrl5) {
            registerLinkInput5.href = registerLinkUrl5;
            localStorage.setItem('savedRegisterLink5', registerLinkUrl5);
            alert('Register Link saved successfully!');
        } else {
            alert('Please enter a valid Register Link URL.');
        }
    });

    // Open the link in a new tab
    reglinkButton5.addEventListener('click', function() {
        const registerLinkUrl5 = registerLinkInput5.href;
        if (registerLinkUrl5) {
            window.open(registerLinkUrl5, '_blank');
        }
    });

    const uploadedImage5 = document.getElementById('uploadedImage5');

    function saveImageToLocalStorageScs() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const naturalWidth = uploadedImage5.naturalWidth;
    const naturalHeight = uploadedImage5.naturalHeight;

    canvas.width = naturalWidth;
    canvas.height = naturalHeight;

    context.drawImage(uploadedImage5, 0, 0, naturalWidth, naturalHeight);

    const imageDataURL = canvas.toDataURL('image/png');
    localStorage.setItem('savedImageScs', imageDataURL);
}

document.getElementById('saveImageButton5').addEventListener('click', saveImageToLocalStorageScs);

const imageInput5 = document.getElementById('image-input5');
const uploadButton5 = document.getElementById('uploadbutton5');

uploadButton5.addEventListener('click', () => {
    const file = imageInput5.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            uploadedImage5.src = reader.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image before uploading.');
    }
});

const savedImageDataURL = localStorage.getItem('savedImageScs');
if (savedImageDataURL) {
    uploadedImage5.src = savedImageDataURL;
}
    

const linkInput5 = document.getElementById('editableLink5');
const linkButton5 = document.getElementById('linkbutton5');
const linksaveButton5 = document.getElementById('linksaveButton5');

// Retrieve saved link from local storage
const savedLink5 = localStorage.getItem('savedLink5');
if (savedLink5) {
    linkInput5.href = savedLink5;
    linkInput5.innerText = savedLink5;
}

linksaveButton5.addEventListener('click', function() {
    const LinkUrl = linkInput5.innerText;
    if (LinkUrl) {
        linkInput5.href = LinkUrl;
        localStorage.setItem('savedLink5', LinkUrl);
        alert('Link saved successfully!');
    } else {
        alert('Please enter a valid Link URL.');
    }
});

// Open the link in a new tab
linkButton5.addEventListener('click', function() {
    const LinkUrl5 = linkInput5.href;
    if (LinkUrl5) {
        window.open(LinkUrl5, '_blank');
    }
});
    $(document).ready(function () {
        $('#calendar').fullCalendar({
        });
    });
});

    
   