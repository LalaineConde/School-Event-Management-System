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
    const editableHeading = document.getElementById('editableHeading');
    const editButton = document.getElementById('editButton');
    const saveButton = document.getElementById('saveButton');

    editButton.addEventListener('click', function() {
        toggleEditable(editableHeading);
    });

    saveButton.addEventListener('click', function() {
        saveChanges(editableHeading);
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

    const savedHeadingText = localStorage.getItem('editableHeading');

    if (savedHeadingText) {
        editableHeading.innerText = savedHeadingText;
    }

    //saved register link from local storage
    const registerLinkInput = document.getElementById('editableRegisterLink');
    const reglinkButton = document.getElementById('reglinkButton');
    const saveRegButton = document.getElementById('saveRegButton');
    const savedRegisterLink = localStorage.getItem('savedRegisterLink');
    
    if (savedRegisterLink) {
        registerLinkInput.href = savedRegisterLink;
        registerLinkInput.innerText = savedRegisterLink;
    }

    saveRegButton.addEventListener('click', function() {
        const registerLinkUrl = registerLinkInput.innerText;
        if (registerLinkUrl) {
            registerLinkInput.href = registerLinkUrl;
            localStorage.setItem('savedRegisterLink', registerLinkUrl);
            alert('Register Link saved successfully!');
        } else {
            alert('Please enter a valid Register Link URL.');
        }
    });

    // Open the link in a new tab
    reglinkButton.addEventListener('click', function() {
        const registerLinkUrl = registerLinkInput.href;
        if (registerLinkUrl) {
            window.open(registerLinkUrl, '_blank');
        }
    });

    const uploadedImage = document.getElementById('uploadedImage');

    function saveImageToLocalStorage() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const naturalWidth = uploadedImage.naturalWidth;
    const naturalHeight = uploadedImage.naturalHeight;

    canvas.width = naturalWidth;
    canvas.height = naturalHeight;

    context.drawImage(uploadedImage, 0, 0, naturalWidth, naturalHeight);

    const imageDataURL = canvas.toDataURL('image/png');
    localStorage.setItem('savedImage', imageDataURL);
}

document.getElementById('saveImageButton').addEventListener('click', saveImageToLocalStorage);

const imageInput = document.getElementById('image-input');
const uploadButton = document.getElementById('uploadbutton');

uploadButton.addEventListener('click', () => {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            uploadedImage.src = reader.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image before uploading.');
    }
});

const savedImageDataURL = localStorage.getItem('savedImage');
if (savedImageDataURL) {
    uploadedImage.src = savedImageDataURL;
}


    const linkInput = document.getElementById('editableLink');
    const linkButton = document.getElementById('linkbutton');
    const linksaveButton = document.getElementById('linksaveButton');

    // Retrieve saved link from local storage
    const savedLink = localStorage.getItem('savedLink');
    if (savedLink) {
        linkInput.href = savedLink;
        linkInput.innerText = savedLink;
    }

    linksaveButton.addEventListener('click', function() {
        const LinkUrl = linkInput.innerText;
        if (LinkUrl) {
            linkInput.href = LinkUrl;
            localStorage.setItem('savedLink', LinkUrl);
            alert('Link saved successfully!');
        } else {
            alert('Please enter a valid Link URL.');
        }
    });

    // Open the link in a new tab
    linkButton.addEventListener('click', function() {
        const registerLinkUrl = linkInput.href;
        if (registerLinkUrl) {
            window.open(registerLinkUrl, '_blank');
        }
    });


    $(document).ready(function () {
        $('#calendar').fullCalendar({
        });
    });

    
});



    
   


