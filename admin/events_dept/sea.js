let menuToggle = document.querySelector('.menuToggle');
        let header = document.querySelector('header');

        menuToggle.addEventListener('click', function() {
        header.classList.toggle('active');
});

document.addEventListener('DOMContentLoaded', function() {
    const editableHeading2 = document.getElementById('editableHeading2');
    const editButton2 = document.getElementById('editButton2');
    const saveButton2 = document.getElementById('saveButton2');

    editButton2.addEventListener('click', function() {
        toggleEditable(editableHeading2);
    });

    saveButton2.addEventListener('click', function() {
        saveChanges(editableHeading2);
    });

    function toggleEditable(element) {
        const isEditable = element.contentEditable === 'true';
        element.contentEditable = !isEditable;
        element.focus();
    }

    function saveChanges(element) {
        localStorage.setItem(element.id, element.innerText);
    }

    const savedHeadingText2 = localStorage.getItem('editableHeading2');

    if (savedHeadingText2) {
        editableHeading2.innerText = savedHeadingText2;
    }

    const registerLinkInput2 = document.getElementById('editableRegisterLink2');
    const reglinkButton2 = document.getElementById('reglinkButton2');
    const saveRegButton2 = document.getElementById('saveRegButton2'); 
    const savedRegisterLink2 = localStorage.getItem('savedRegisterLink2');
    
    if (savedRegisterLink2) {
        registerLinkInput2.href = savedRegisterLink2;
        registerLinkInput2.innerText = savedRegisterLink2;
    }

    saveRegButton2.addEventListener('click', function() {
        const registerLinkUrl2 = registerLinkInput2.innerText;
        if (registerLinkUrl2) {
            registerLinkInput2.href = registerLinkUrl2;
            localStorage.setItem('savedRegisterLink2', registerLinkUrl2);
            alert('Register Link saved successfully!');
        } else {
            alert('Please enter a valid Register Link URL.');
        }
    });

    reglinkButton2.addEventListener('click', function() {
        const registerLinkUrl2 = registerLinkInput2.href;
        if (registerLinkUrl2) {
            window.open(registerLinkUrl2, '_blank');
        }
    });

    const uploadedImage2 = document.getElementById('uploadedImage2');

    function saveImageToLocalStorageSea() {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const naturalWidth = uploadedImage2.naturalWidth;
    const naturalHeight = uploadedImage2.naturalHeight;

    canvas.width = naturalWidth;
    canvas.height = naturalHeight;

    context.drawImage(uploadedImage2, 0, 0, naturalWidth, naturalHeight);

    const imageDataURL = canvas.toDataURL('image/png');
    localStorage.setItem('savedImageSea', imageDataURL);
}

document.getElementById('saveImageButton2').addEventListener('click', saveImageToLocalStorageSea);

const imageInput2 = document.getElementById('image-input2');
const uploadButton2 = document.getElementById('uploadbutton2');

uploadButton2.addEventListener('click', () => {
    const file = imageInput2.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            uploadedImage2.src = reader.result;
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please select an image before uploading.');
    }
});

const savedImageDataURL = localStorage.getItem('savedImageSea');
if (savedImageDataURL) {
    uploadedImage2.src = savedImageDataURL;
}

const linkInput2 = document.getElementById('editableLink2');
const linkButton2 = document.getElementById('linkbutton2');
const linksaveButton2 = document.getElementById('linksaveButton2');

// Retrieve saved link from local storage
const savedLink2 = localStorage.getItem('savedLink2');
if (savedLink2) {
    linkInput2.href = savedLink2;
    linkInput2.innerText = savedLink2;
}

linksaveButton2.addEventListener('click', function() {
    const LinkUrl = linkInput2.innerText;
    if (LinkUrl) {
        linkInput2.href = LinkUrl;
        localStorage.setItem('savedLink2', LinkUrl);
        alert('Link saved successfully!');
    } else {
        alert('Please enter a valid Link URL.');
    }
});

// Open the link in a new tab
linkButton2.addEventListener('click', function() {
    const LinkUrl2 = linkInput2.href;
    if (LinkUrl2) {
        window.open(LinkUrl2, '_blank');
    }
});

    $(document).ready(function () {
        $('#calendar').fullCalendar({
            // Your calendar options go here
        });
    });
});