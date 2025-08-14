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
    const editableHeading4 = document.getElementById('editableHeading4');
    const editButton4 = document.getElementById('editButton4');
    const saveButton4 = document.getElementById('saveButton4');

    editButton4.addEventListener('click', function() {
        toggleEditable(editableHeading4);
    });

    saveButton4.addEventListener('click', function() {
        saveChanges(editableHeading4);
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

    const savedHeadingText4 = localStorage.getItem('editableHeading4');

    if (savedHeadingText4) {
        editableHeading4.innerText = savedHeadingText4;
    }
    
    //saved register link from local storage
    const registerLinkInput4 = document.getElementById('editableRegisterLink4');
    const reglinkButton4 = document.getElementById('reglinkButton4');
    const saveRegButton4 = document.getElementById('saveRegButton4');
    const savedRegisterLink4 = localStorage.getItem('savedRegisterLink4');
    
    if (savedRegisterLink4) {
        registerLinkInput4.href = savedRegisterLink4;
        registerLinkInput4.innerText = savedRegisterLink4;
    }

    saveRegButton4.addEventListener('click', function() {
        const registerLinkUrl4 = registerLinkInput4.innerText;
        if (registerLinkUrl4) {
            registerLinkInput4.href = registerLinkUrl4;
            localStorage.setItem('savedRegisterLink4', registerLinkUrl4);
            alert('Register Link saved successfully!');
        } else {
            alert('Please enter a valid Register Link URL.');
        }
    });

    // Open the link in a new tab
    reglinkButton4.addEventListener('click', function() {
        const registerLinkUrl4 = registerLinkInput4.href;
        if (registerLinkUrl4) {
            window.open(registerLinkUrl4, '_blank');
        }
    });

    const uploadedImage4 = document.getElementById('uploadedImage4');

    function saveImageToLocalStorageSas() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const naturalWidth = uploadedImage4.naturalWidth;
    const naturalHeight = uploadedImage4.naturalHeight;

    canvas.width = naturalWidth;
    canvas.height = naturalHeight;

    context.drawImage(uploadedImage4, 0, 0, naturalWidth, naturalHeight);

    const imageDataURL = canvas.toDataURL('image/png');
    localStorage.setItem('savedImageSas', imageDataURL);
}

document.getElementById('saveImageButton4').addEventListener('click', saveImageToLocalStorageSas);

const imageInput4 = document.getElementById('image-input4');
const uploadButton4 = document.getElementById('uploadbutton4');

uploadButton4.addEventListener('click', () => {
    const file = imageInput4.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            uploadedImage4.src = reader.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image before uploading.');
    }
});

const savedImageDataURL = localStorage.getItem('savedImageSas');
if (savedImageDataURL) {
    uploadedImage4.src = savedImageDataURL;
}


const linkInput4 = document.getElementById('editableLink4');
const linkButton4 = document.getElementById('linkbutton4');
const linksaveButton4 = document.getElementById('linksaveButton4');

// Retrieve saved link from local storage
const savedLink4 = localStorage.getItem('savedLink4');
if (savedLink4) {
    linkInput4.href = savedLink4;
    linkInput4.innerText = savedLink4;
}

linksaveButton4.addEventListener('click', function() {
    const LinkUrl = linkInput4.innerText;
    if (LinkUrl) {
        linkInput4.href = LinkUrl;
        localStorage.setItem('savedLink4', LinkUrl);
        alert('Link saved successfully!');
    } else {
        alert('Please enter a valid Link URL.');
    }
});

// Open the link in a new tab
linkButton4.addEventListener('click', function() {
    const LinkUrl4 = linkInput4.href;
    if (LinkUrl4) {
        window.open(LinkUrl4, '_blank');
    }
});


    $(document).ready(function () {
        $('#calendar').fullCalendar({
        });
    });
});

    
   