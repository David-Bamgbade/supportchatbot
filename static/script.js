// const chatForm = document.getElementById("chat-form");
// const messageInput = document.getElementById("message-input");
// const messagesContainer = document.getElementById("chat-messages");
// const sendButton = document.getElementById("send-button");
// const resetButton = document.getElementById("reset-button");
// const errorBanner = document.getElementById("error-banner");

// let isSending = false;
// let typingRow = null;

// // Check that the required HTML elements exist.
// if (!chatForm || !messageInput || !messagesContainer || !sendButton || !resetButton) {
//     console.error("Chatbot initialization failed. Check your HTML element IDs.");
// } else {

//     // -----------------------------------------
//     // ERROR HANDLING
//     // -----------------------------------------

//     function showError(message) {
//         errorBanner.textContent = message;
//         errorBanner.hidden = false;
//     }

//     function clearError() {
//         errorBanner.textContent = "";
//         errorBanner.hidden = true;
//     }

//     // -----------------------------------------
//     // CHAT DISPLAY
//     // -----------------------------------------

//     function scrollToBottom() {
//         messagesContainer.scrollTop = messagesContainer.scrollHeight;
//     }

//     function hideWelcome() {
//         const welcome = messagesContainer.querySelector(".welcome");

//         if (welcome) {
//             welcome.remove();
//         }
//     }

//     function addMessage(role, text) {
//         hideWelcome();

//         const isUser = role === "user";

//         const row = document.createElement("div");
//         row.className = `message ${isUser ? "user" : "assistant"}`;

//         const avatar = document.createElement("div");
//         avatar.className = "message-avatar";
//         avatar.textContent = isUser ? "Y" : "S";

//         const bubble = document.createElement("div");
//         bubble.className = "message-content";
//         bubble.textContent = text;

//         row.append(avatar, bubble);
//         messagesContainer.appendChild(row);

//         scrollToBottom();
//     }

//     // -----------------------------------------
//     // TYPING INDICATOR
//     // -----------------------------------------

//     function showTyping() {
//         hideWelcome();

//         typingRow = document.createElement("div");
//         typingRow.className = "message assistant";

//         const avatar = document.createElement("div");
//         avatar.className = "message-avatar";
//         avatar.textContent = "S";

//         const indicator = document.createElement("div");
//         indicator.className = "typing-indicator";

//         for (let i = 0; i < 3; i++) {
//             const dot = document.createElement("span");
//             indicator.appendChild(dot);
//         }

//         typingRow.append(avatar, indicator);
//         messagesContainer.appendChild(typingRow);

//         scrollToBottom();
//     }

//     function hideTyping() {
//         if (typingRow) {
//             typingRow.remove();
//             typingRow = null;
//         }
//     }

//     // -----------------------------------------
//     // TEXTAREA RESIZING
//     // -----------------------------------------

//     function resizeInput() {
//         messageInput.style.height = "auto";

//         messageInput.style.height =
//             `${Math.min(messageInput.scrollHeight, 130)}px`;
//     }

//     // -----------------------------------------
//     // SEND MESSAGE TO FLASK
//     // -----------------------------------------

//     async function sendMessage(text) {
//         if (isSending) return;

//         const message = text.trim();

//         if (!message) {
//             messageInput.focus();
//             return;
//         }

//         if (message.length > 2000) {
//             showError("Your message cannot exceed 2,000 characters.");
//             return;
//         }

//         clearError();
//         addMessage("user", message);

//         messageInput.value = "";
//         resizeInput();

//         isSending = true;
//         sendButton.disabled = true;
//         resetButton.disabled = true;
//         messageInput.disabled = true;

//         showTyping();

//         try {
//             const response = await fetch("/api/chat", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 credentials: "same-origin",
//                 body: JSON.stringify({
//                     message: message
//                 })
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(
//                     data.error || "Unable to get a response. Please try again."
//                 );
//             }

//             if (!data.reply || typeof data.reply !== "string") {
//                 throw new Error("The AI returned an empty response.");
//             }

//             hideTyping();
//             addMessage("assistant", data.reply);

//         } catch (error) {
//             hideTyping();

//             showError(
//                 error.message || "A network error occurred."
//             );

//         } finally {
//             hideTyping();

//             isSending = false;
//             sendButton.disabled = false;
//             resetButton.disabled = false;
//             messageInput.disabled = false;

//             messageInput.focus();
//         }
//     }

//     // -----------------------------------------
//     // FORM SUBMISSION
//     // -----------------------------------------

//     chatForm.addEventListener("submit", (event) => {
//         event.preventDefault();
//         sendMessage(messageInput.value);
//     });

//     messageInput.addEventListener("input", resizeInput);

//     messageInput.addEventListener("keydown", (event) => {
//         if (event.key === "Enter" && !event.shiftKey) {
//             event.preventDefault();
//             chatForm.requestSubmit();
//         }
//     });

//     // -----------------------------------------
//     // SUGGESTION BUTTONS
//     // -----------------------------------------

//     document.querySelectorAll(".suggestion").forEach((button) => {
//         button.addEventListener("click", () => {
//             const message = button.dataset.message;

//             if (message) {
//                 sendMessage(message);
//             }
//         });
//     });

//     // -----------------------------------------
//     // RESET CONVERSATION
//     // -----------------------------------------

//     resetButton.addEventListener("click", async () => {
//         if (isSending) return;

//         clearError();
//         resetButton.disabled = true;

//         try {
//             const response = await fetch("/api/reset", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 credentials: "same-origin",
//                 body: JSON.stringify({})
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(
//                     data.error || "Could not reset the conversation."
//                 );
//             }

//             hideTyping();
//             messagesContainer.replaceChildren();

//             // Recreate the original welcome screen.
//             const welcome = document.createElement("div");
//             welcome.className = "welcome";

//             const orb = document.createElement("div");
//             orb.className = "welcome-orb";

//             const orbInner = document.createElement("span");
//             orb.appendChild(orbInner);

//             const eyebrow = document.createElement("p");
//             eyebrow.className = "eyebrow";
//             eyebrow.textContent = "YOUR AI SUPPORT ASSISTANT";

//             const heading = document.createElement("h1");
//             heading.append("How can we");

//             const headingBreak = document.createElement("br");
//             heading.appendChild(headingBreak);

//             const headingSpan = document.createElement("span");
//             headingSpan.textContent = "help you today?";
//             heading.appendChild(headingSpan);

//             const description = document.createElement("p");
//             description.className = "welcome-description";
//             description.textContent =
//                 "Have a question? Need assistance? Start a conversation and we'll help you find the answer.";

//             const suggestions = document.createElement("div");
//             suggestions.className = "suggestions";

//             const suggestionData = [
//                 {
//                     title: "Product information",
//                     description: "Learn more about our products and services",
//                     message: "Tell me about your products and services."
//                 },
//                 {
//                     title: "Frequently asked questions",
//                     description: "Get answers to common questions",
//                     message: "What are some frequently asked questions?"
//                 },
//                 {
//                     title: "Account assistance",
//                     description: "Get help with your account",
//                     message: "I need help with my account."
//                 },
//                 {
//                     title: "Speak to support",
//                     description: "Find out how to reach our support team",
//                     message: "How can I speak to a support representative?"
//                 }
//             ];

//             suggestionData.forEach((item, index) => {
//                 const button = document.createElement("button");
//                 button.type = "button";
//                 button.className = "suggestion";
//                 button.dataset.message = item.message;

//                 const icon = document.createElement("span");
//                 icon.className = "suggestion-icon";
//                 icon.textContent = ["↗", "?", "◎", "✳"][index];

//                 const textContainer = document.createElement("span");

//                 const title = document.createElement("strong");
//                 title.textContent = item.title;

//                 const description = document.createElement("small");
//                 description.textContent = item.description;

//                 textContainer.append(title, description);
//                 button.append(icon, textContainer);

//                 button.addEventListener("click", () => {
//                     sendMessage(button.dataset.message);
//                 });

//                 suggestions.appendChild(button);
//             });

//             welcome.append(
//                 orb,
//                 eyebrow,
//                 heading,
//                 description,
//                 suggestions
//             );

//             messagesContainer.appendChild(welcome);

//             messageInput.value = "";
//             resizeInput();
//             messageInput.focus();

//         } catch (error) {
//             showError(error.message || "Unable to reset the conversation.");

//         } finally {
//             resetButton.disabled = false;
//         }
//     });

//     messageInput.focus();
// }



const chatForm = document.getElementById("chat-form");
const messageInput = document.getElementById("message-input");
const messagesContainer = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");
const resetButton = document.getElementById("reset-button");
const errorBanner = document.getElementById("error-banner");

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjjypkl";
const INQUIRY_MARKER = "[[SHOW_INQUIRY_FORM]]";

let isSending = false;
let typingRow = null;

// Check that the required HTML elements exist.
if (!chatForm || !messageInput || !messagesContainer || !sendButton || !resetButton) {
    console.error("Chatbot initialization failed. Check your HTML element IDs.");
} else {

    // -----------------------------------------
    // ERROR HANDLING
    // -----------------------------------------

    function showError(message) {
        if (!errorBanner) return;

        errorBanner.textContent = message;
        errorBanner.hidden = false;
    }

    function clearError() {
        if (!errorBanner) return;

        errorBanner.textContent = "";
        errorBanner.hidden = true;
    }

    // -----------------------------------------
    // CHAT DISPLAY
    // -----------------------------------------

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function hideWelcome() {
        const welcome = messagesContainer.querySelector(".welcome");

        if (welcome) {
            welcome.remove();
        }
    }

    function addMessage(role, text) {
        hideWelcome();

        const isUser = role === "user";

        const row = document.createElement("div");
        row.className = `message ${isUser ? "user" : "assistant"}`;

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = isUser ? "Y" : "S";

        const bubble = document.createElement("div");
        bubble.className = "message-content";
        bubble.textContent = text;

        row.append(avatar, bubble);
        messagesContainer.appendChild(row);

        scrollToBottom();
    }

    // -----------------------------------------
    // INQUIRY FORM
    // -----------------------------------------

    function createInquiryField(labelText, name, type = "text", required = false) {
        const wrapper = document.createElement("label");
        wrapper.className = "inquiry-field";
        wrapper.textContent = labelText;

        let input;

        if (type === "textarea") {
            input = document.createElement("textarea");
            input.rows = 3;
        } else {
            input = document.createElement("input");
            input.type = type;
        }

        input.name = name;
        input.className = "inquiry-input";
        input.required = required;

        wrapper.appendChild(input);

        return { wrapper, input };
    }

    function showInquiryForm() {
        hideWelcome();

        // Avoid displaying multiple enquiry forms.
        const existingForm = messagesContainer.querySelector(".inquiry-form-card");

        if (existingForm) {
            existingForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
            return;
        }

        const row = document.createElement("div");
        row.className = "message assistant inquiry-message";

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "S";

        const card = document.createElement("div");
        card.className = "inquiry-form-card";

        const heading = document.createElement("h3");
        heading.textContent = "Submit your enquiry";

        const description = document.createElement("p");
        description.textContent =
            "Tell us a little about your business and what you need. Our team will review your enquiry.";

        const form = document.createElement("form");
        form.className = "inquiry-form";
        form.action = FORMSPREE_ENDPOINT;
        form.method = "POST";

        // Hidden subject field.
        const subject = document.createElement("input");
        subject.type = "hidden";
        subject.name = "_subject";
        subject.value = "New Business Enquiry";

        // Honeypot field for basic spam protection.
        const honeypot = document.createElement("input");
        honeypot.type = "text";
        honeypot.name = "_gotcha";
        honeypot.tabIndex = -1;
        honeypot.autocomplete = "off";
        honeypot.className = "inquiry-honeypot";
        honeypot.setAttribute("aria-hidden", "true");

        const nameField = createInquiryField(
            "Full name",
            "name",
            "text",
            true
        );
        nameField.input.autocomplete = "name";

        const emailField = createInquiryField(
            "Email address",
            "email",
            "email",
            true
        );
        emailField.input.autocomplete = "email";

        const businessField = createInquiryField(
            "Business name",
            "business_name",
            "text",
            true
        );

        const phoneField = createInquiryField(
            "Phone number / WhatsApp (optional)",
            "phone",
            "tel",
            false
        );
        phoneField.input.autocomplete = "tel";

        const serviceField = createInquiryField(
            "Service you're interested in",
            "service",
            "text",
            true
        );

        const detailsField = createInquiryField(
            "Tell us about your project or requirements",
            "message",
            "textarea",
            true
        );

        const submitButton = document.createElement("button");
        submitButton.type = "submit";
        submitButton.className = "inquiry-submit";
        submitButton.textContent = "Submit enquiry";

        const status = document.createElement("p");
        status.className = "inquiry-status";
        status.setAttribute("aria-live", "polite");

        form.append(
            subject,
            honeypot,
            nameField.wrapper,
            emailField.wrapper,
            businessField.wrapper,
            phoneField.wrapper,
            serviceField.wrapper,
            detailsField.wrapper,
            submitButton,
            status
        );

        form.addEventListener("submit", async (event) => {
            event.preventDefault();

            if (submitButton.disabled) return;

            status.textContent = "";
            status.className = "inquiry-status";

            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            try {
                const response = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form),
                    headers: {
                        Accept: "application/json"
                    }
                });

                if (!response.ok) {
                    throw new Error(
                        "We couldn't submit your enquiry. Please try again."
                    );
                }

                form.replaceChildren();

                const success = document.createElement("p");
                success.className = "inquiry-success";
                success.textContent =
                    "Thank you! Your enquiry has been submitted successfully. Our team will review it and get back to you.";

                form.appendChild(success);

            } catch (error) {
                status.textContent =
                    error.message || "Something went wrong. Please try again.";

                status.classList.add("error");

                submitButton.disabled = false;
                submitButton.textContent = "Try again";
            }

            scrollToBottom();
        });

        card.append(heading, description, form);
        row.append(avatar, card);

        messagesContainer.appendChild(row);

        scrollToBottom();
    }

    // -----------------------------------------
    // PROCESS AI RESPONSE
    // -----------------------------------------

    function processAssistantResponse(reply) {
        const shouldShowForm = reply.includes(INQUIRY_MARKER);

        // Remove the internal marker before displaying the response.
        const cleanReply = reply
            .split(INQUIRY_MARKER)
            .join("")
            .trim();

        if (cleanReply) {
            addMessage("assistant", cleanReply);
        }

        if (shouldShowForm) {
            showInquiryForm();
        }
    }

    // -----------------------------------------
    // TYPING INDICATOR
    // -----------------------------------------

    function showTyping() {
        hideWelcome();

        typingRow = document.createElement("div");
        typingRow.className = "message assistant";

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "S";

        const indicator = document.createElement("div");
        indicator.className = "typing-indicator";

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement("span");
            indicator.appendChild(dot);
        }

        typingRow.append(avatar, indicator);
        messagesContainer.appendChild(typingRow);

        scrollToBottom();
    }

    function hideTyping() {
        if (typingRow) {
            typingRow.remove();
            typingRow = null;
        }
    }

    // -----------------------------------------
    // TEXTAREA RESIZING
    // -----------------------------------------

    function resizeInput() {
        messageInput.style.height = "auto";

        messageInput.style.height =
            `${Math.min(messageInput.scrollHeight, 130)}px`;
    }

    // -----------------------------------------
    // SEND MESSAGE TO FLASK
    // -----------------------------------------

    async function sendMessage(text) {
        if (isSending) return;

        const message = text.trim();

        if (!message) {
            messageInput.focus();
            return;
        }

        if (message.length > 2000) {
            showError("Your message cannot exceed 2,000 characters.");
            return;
        }

        clearError();
        addMessage("user", message);

        messageInput.value = "";
        resizeInput();

        isSending = true;
        sendButton.disabled = true;
        resetButton.disabled = true;
        messageInput.disabled = true;

        showTyping();

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "same-origin",
                body: JSON.stringify({
                    message: message
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Unable to get a response. Please try again."
                );
            }

            if (!data.reply || typeof data.reply !== "string") {
                throw new Error("The AI returned an empty response.");
            }

            hideTyping();

            processAssistantResponse(data.reply);

        } catch (error) {
            hideTyping();

            showError(
                error.message || "A network error occurred."
            );

        } finally {
            hideTyping();

            isSending = false;
            sendButton.disabled = false;
            resetButton.disabled = false;
            messageInput.disabled = false;

            messageInput.focus();
        }
    }

    // -----------------------------------------
    // CHAT FORM SUBMISSION
    // -----------------------------------------

    chatForm.addEventListener("submit", (event) => {
        event.preventDefault();
        sendMessage(messageInput.value);
    });

    messageInput.addEventListener("input", resizeInput);

    messageInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            chatForm.requestSubmit();
        }
    });

    // -----------------------------------------
    // SUGGESTION BUTTONS
    // -----------------------------------------

    document.querySelectorAll(".suggestion").forEach((button) => {
        button.addEventListener("click", () => {
            const message = button.dataset.message;

            if (message) {
                sendMessage(message);
            }
        });
    });

    // -----------------------------------------
    // RESET CONVERSATION
    // -----------------------------------------

    resetButton.addEventListener("click", async () => {
        if (isSending) return;

        clearError();
        resetButton.disabled = true;

        try {
            const response = await fetch("/api/reset", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "same-origin",
                body: JSON.stringify({})
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Could not reset the conversation."
                );
            }

            hideTyping();
            messagesContainer.replaceChildren();

            // Recreate the original welcome screen.
            const welcome = document.createElement("div");
            welcome.className = "welcome";

            const orb = document.createElement("div");
            orb.className = "welcome-orb";

            const orbInner = document.createElement("span");
            orb.appendChild(orbInner);

            const eyebrow = document.createElement("p");
            eyebrow.className = "eyebrow";
            eyebrow.textContent = "YOUR AI SUPPORT ASSISTANT";

            const heading = document.createElement("h1");
            heading.append("How can we");

            const headingBreak = document.createElement("br");
            heading.appendChild(headingBreak);

            const headingSpan = document.createElement("span");
            headingSpan.textContent = "help you today?";
            heading.appendChild(headingSpan);

            const description = document.createElement("p");
            description.className = "welcome-description";
            description.textContent =
                "Have a question? Need assistance? Start a conversation and we'll help you find the answer.";

            const suggestions = document.createElement("div");
            suggestions.className = "suggestions";

            const suggestionData = [
                {
                    title: "Product information",
                    description: "Learn more about our products and services",
                    message: "Tell me about your products and services."
                },
                {
                    title: "Frequently asked questions",
                    description: "Get answers to common questions",
                    message: "What are some frequently asked questions?"
                },
                {
                    title: "Account assistance",
                    description: "Get help with your account",
                    message: "I need help with my account."
                },
                {
                    title: "Speak to support",
                    description: "Find out how to reach our support team",
                    message: "How can I speak to a support representative?"
                }
            ];

            suggestionData.forEach((item, index) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "suggestion";
                button.dataset.message = item.message;

                const icon = document.createElement("span");
                icon.className = "suggestion-icon";
                icon.textContent = ["↗", "?", "◎", "✳"][index];

                const textContainer = document.createElement("span");

                const title = document.createElement("strong");
                title.textContent = item.title;

                const description = document.createElement("small");
                description.textContent = item.description;

                textContainer.append(title, description);
                button.append(icon, textContainer);

                button.addEventListener("click", () => {
                    sendMessage(button.dataset.message);
                });

                suggestions.appendChild(button);
            });

            welcome.append(
                orb,
                eyebrow,
                heading,
                description,
                suggestions
            );

            messagesContainer.appendChild(welcome);

            messageInput.value = "";
            resizeInput();
            messageInput.focus();

        } catch (error) {
            showError(error.message || "Unable to reset the conversation.");

        } finally {
            resetButton.disabled = false;
        }
    });

    messageInput.focus();
}
