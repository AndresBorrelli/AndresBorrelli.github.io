//------------------------------------------------------------------------------
// OJO! Depende de las constantes RULES y MAIL_MSGS declaradas en index y/o index_en
//------------------------------------------------------------------------------

var contactForm, nameInput, eMailInput, messageInput, gotchaInput,
    statusPanel, msgDialog, msgDialogContent, submitButton, resetButton;

//------------------------------------------------------------------------------
function appendContactFormMessage(message) {

    msgDialogContent.innerHTML  += `<p class="form-status-message">${message}</p>`;

}
//------------------------------------------------------------------------------
function clearContactFormMessages() {

    msgDialogContent.innerHTML = '';
}
//------------------------------------------------------------------------------
function showDialog(closeAfterMs) {

    msgDialog.setAttribute("closedby", "any");
    msgDialog.showModal();

    if (closeAfterMs) {
        setTimeout(() => {
            msgDialog.close();
        }, 
        closeAfterMs);
    }

}
//------------------------------------------------------------------------------
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
//------------------------------------------------------------------------------
function validateContactForm() {

    clearContactFormMessages();

    var ok = true;
    var fieldToFocus = null;

    if (gotchaInput.value.length > 0) {
        appendContactFormMessage(MAIL_MSGS.eMailSent);
        return {
            result: ok,
            focusOn: nameInput
        };
    }
    else {
        if (nameInput.value.length < RULES.nameMin || nameInput.value.length > RULES.nameMax) {
            ok = false;
            fieldToFocus ||= nameInput;
            appendContactFormMessage(MAIL_MSGS.nameInvalid);
        }

        if (!eMailInput || eMailInput.value.length > RULES.emailMax || !isValidEmail(eMailInput.value)) {
            ok = false;
            fieldToFocus ||= eMailInput;
            appendContactFormMessage(MAIL_MSGS.eMailInvalid);
        }

        if (messageInput.value.length < RULES.messageMin || messageInput.value.length > RULES.messageMax) {
            ok = false;
            fieldToFocus ||= messageInput;
            appendContactFormMessage(MAIL_MSGS.msgInvalid);
        }

    }

    return {
        result: ok,
        focusOn: fieldToFocus
    };
}
//------------------------------------------------------------------------------
window.addEventListener('load', (e) => {

    contactForm = document.getElementById('contact_form');
    nameInput = document.getElementById('name');
    eMailInput = document.getElementById('eMail');
    messageInput = document.getElementById('message');
    gotchaInput = document.getElementById('_gotcha');
    msgDialog = document.getElementById('msg_dialog');
    msgDialogContent = document.getElementById('msg_dialog_content');
    submitButton = document.getElementById('submit_button');
    resetButton = document.getElementById('reset_button');

    contactForm.addEventListener('submit', async (e) => {
        event.preventDefault();
        const validation = validateContactForm();
        if (validation.result) {
            submitButton.disabled = true;
            resetButton.disabled = true;
            appendContactFormMessage(MAIL_MSGS.eMailSending);
            contactForm.submit();
            submitButton.disabled = false;
            resetButton.disabled = false;
            showDialog(1000);
        }
        else {
            showDialog();
            validation.focusOn.focus();
        }
        
        
    });

    contactForm.addEventListener('reset', (e) => {
        clearContactFormMessages();
    });

    var msgDialogCLoseButton = document.getElementById('msg_dialog_close_btn');

    msgDialogCLoseButton.addEventListener('click', (e) => {
        msgDialog.close('cancel');
    });

});
//------------------------------------------------------------------------------
async function sendMail() {

    var ok = true;

    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            body: new FormData(contactForm),
            headers: { Accept: "application/json" },
        });
        if (response.ok) {
            appendContactFormMessage(MAIL_MSGS.eMailSent);
            contactForm.reset();
            ok = true;
        } 
        else {
            appendContactFormMessage(MAIL_MSGS.eMailFail);
            ok = false;
        }
    } 
    catch {
        appendContactFormMessage(MAIL_MSGS.eMailConnError);
        ok = false;
    } 

    return ok;
}
//------------------------------------------------------------------------------
