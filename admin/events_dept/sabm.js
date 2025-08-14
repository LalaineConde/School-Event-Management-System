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
    const editableHeading3 = document.getElementById('editableHeading3');
    const editButton3 = document.getElementById('editButton3');
    const saveButton3 = document.getElementById('saveButton3');

    editButton3.addEventListener('click', function() {
        toggleEditable(editableHeading3);
    });

    saveButton3.addEventListener('click', function() {
        saveChanges(editableHeading3);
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

    const savedHeadingText3 = localStorage.getItem('editableHeading3');

    if (savedHeadingText3) {
        editableHeading3.innerText = savedHeadingText3;
    }
    
    //saved register link from local storage
    const registerLinkInput3 = document.getElementById('editableRegisterLink3');
    const reglinkButton3 = document.getElementById('reglinkButton3');
    const saveRegButton3 = document.getElementById('saveRegButton3');
    const savedRegisterLink3 = localStorage.getItem('savedRegisterLink3');
    
    if (savedRegisterLink3) {
        registerLinkInput3.href = savedRegisterLink3;
        registerLinkInput3.innerText = savedRegisterLink3;
    }

    saveRegButton3.addEventListener('click', function() {
        const registerLinkUrl3 = registerLinkInput3.innerText;
        if (registerLinkUrl3) {
            registerLinkInput3.href = registerLinkUrl3;
            localStorage.setItem('savedRegisterLink3', registerLinkUrl3);
            alert('Register Link saved successfully!');
        } else {
            alert('Please enter a valid Register Link URL.');
        }
    });

    // Open the link in a new tab
    reglinkButton3.addEventListener('click', function() {
        const registerLinkUrl3 = registerLinkInput3.href;
        if (registerLinkUrl3) {
            window.open(registerLinkUrl3, '_blank');
        }
    });

    const uploadedImage3 = document.getElementById('uploadedImage3');

    function saveImageToLocalStorageSabm() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const naturalWidth = uploadedImage3.naturalWidth;
    const naturalHeight = uploadedImage3.naturalHeight;

    canvas.width = naturalWidth;
    canvas.height = naturalHeight;

    context.drawImage(uploadedImage3, 0, 0, naturalWidth, naturalHeight);

    const imageDataURL = canvas.toDataURL('image/png');
    localStorage.setItem('savedImageSabm', imageDataURL);
}

document.getElementById('saveImageButton3').addEventListener('click', saveImageToLocalStorageSabm);

const imageInput3 = document.getElementById('image-input3');
const uploadButton3 = document.getElementById('uploadbutton3');

uploadButton3.addEventListener('click', () => {
    const file = imageInput3.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            uploadedImage3.src = reader.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image before uploading.');
    }
});

const savedImageDataURL = localStorage.getItem('savedImageSabm');
if (savedImageDataURL) {
    uploadedImage3.src = savedImageDataURL;
}


const linkInput3 = document.getElementById('editableLink3');
const linkButton3 = document.getElementById('linkbutton3');
const linksaveButton3 = document.getElementById('linksaveButton3');

// Retrieve saved link from local storage
const savedLink3 = localStorage.getItem('savedLink3');
if (savedLink3) {
    linkInput3.href = savedLink3;
    linkInput3.innerText = savedLink3;
}

linksaveButton3.addEventListener('click', function() {
    const LinkUrl = linkInput3.innerText;
    if (LinkUrl) {
        linkInput3.href = LinkUrl;
        localStorage.setItem('savedLink3', LinkUrl);
        alert('Link saved successfully!');
    } else {
        alert('Please enter a valid Link URL.');
    }
});

// Open the link in a new tab
linkButton3.addEventListener('click', function() {
    const LinkUrl3 = linkInput3.href;
    if (LinkUrl3) {
        window.open(LinkUrl3, '_blank');
    }
});

    $(document).ready(function () {
        $('#calendar').fullCalendar({
        });
    });
});

    
   