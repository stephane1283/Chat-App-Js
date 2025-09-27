const johnSelectorBtn = document.querySelector("#John-selector");
const janeSelectorBtn = document.querySelector("#jane-selector");
const chatHeader = document.querySelector(".chat-header");
const chatMessages = document.querySelector(".chat-messages");
const chatInputForm = document.querySelector(".chat-input-form");
const chatInput = document.querySelector(".chat-input");
const clearChatBtn = document.querySelector(".clear-chat-button");

/////////////                  V1                ///////////////////
/*
const messages = [];

// Creae a function to return a message element for each message that a person sends

const createChatMessageElement = (message) => {
  return `        <div class="message ${
    message.sender === "John" ? "blue-bg" : "gray-bg"
  }">
          <div class="message-sender">${message.sender}</div>
          <div class="message-text">${message.text}</div>
          <div class="message-timestamp">${message.timestamp}</div>
        </div>`;
};

// How do we send the message sender? by default the message sender is John. but when we click
// on Jane, we want to update the message sender to be Jane
// this is why we create the updateMessageSender function

// We need the default message sender: John

let messageSender = "John";
const updateMessageSender = (name) => {
  messageSender = name;

  // update the chat header
  chatHeader.innerText = `${messageSender} Chatting...`;

  // update the plaholder
  chatInput.placeholder = `Type Here, ${messageSender}`;

  // update the effect on the button

  if (name === "John") {
    johnSelectorBtn.classList.add("active-person");
    janeSelectorBtn.classList.remove("active-person");
  }

  if (name === "Jane") {
    janeSelectorBtn.classList.add("active-person");
    johnSelectorBtn.classList.remove("active-person");
  }

  // the chat input to be ready for typing
  chatInput.focus();
};

// Make this work: call functions

johnSelectorBtn.onclick = (e) => {
  updateMessageSender("John");
};

janeSelectorBtn.onclick = (e) => {
  updateMessageSender("Jane");
};

// Send message function

const sendMessage = (e) => {
  e.preventDefault();
  const timestamp = new Date().toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  const message = {
    sender: messageSender,
    text: chatInput.value,
    timestamp,
  };

  // When we clear the chat, we save it to the local storage
  // so that event when we reload the page, old chats are already there

  //Before we add the new message to the DOM, let's add it to the local storage
  // Note: we cannot add objects to local storage, so we use stringify to make it stream
  // localStorage.setItem("messages", JSON.stringify(message));
  // But this store only the last message to the local storage
  // To store all messages, we create an array of messages to push all messages to
  messages.push(message);
  localStorage.setItem("messages", JSON.stringify(messages));

  // add message to the DOM

  chatMessages.innerHTML += createChatMessageElement(message);

  // once the message is sent we clear the text box
  chatInputForm.reset();

  // we scroll to the last message whenever the message is sent
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

chatInputForm.addEventListener("submit", sendMessage);




*/

// now let's update the chat box with  local storage data when we reload the page

//////// ////////////////////////           V2           ////////////////////

// now let's update the chat box with  local storage data when we reload the page
// If there is nothing inside the local storage, we return an empty array

const messages = JSON.parse(localStorage.getItem("messages")) || [];

// Creae a function to return a message element for each message that a person sends

const createChatMessageElement = (message) => {
  return `        <div class="message ${
    message.sender === "John" ? "blue-bg" : "gray-bg"
  }">
          <div class="message-sender">${message.sender}</div>
          <div class="message-text">${message.text}</div>
          <div class="message-timestamp">${message.timestamp}</div>
        </div>`;
};

// we display old messages to the DOM

window.onload = () => {
  messages.forEach((message) => {
    chatMessages.innerHTML += createChatMessageElement(message);
  });
};

// How do we send the message sender? by default the message sender is John. but when we click
// on Jane, we want to update the message sender to be Jane
// this is why we create the updateMessageSender function

// We need the default message sender: John

let messageSender = "John";
const updateMessageSender = (name) => {
  messageSender = name;

  // update the chat header
  chatHeader.innerText = `${messageSender} Chatting...`;

  // update the plaholder
  chatInput.placeholder = `Type Here, ${messageSender}`;

  // update the effect on the button

  if (name === "John") {
    johnSelectorBtn.classList.add("active-person");
    janeSelectorBtn.classList.remove("active-person");
  }

  if (name === "Jane") {
    janeSelectorBtn.classList.add("active-person");
    johnSelectorBtn.classList.remove("active-person");
  }

  // the chat input to be ready for typing
  chatInput.focus();
};

// Make this work: call functions

johnSelectorBtn.onclick = (e) => {
  updateMessageSender("John");
};

janeSelectorBtn.onclick = (e) => {
  updateMessageSender("Jane");
};

// Send message function

const sendMessage = (e) => {
  e.preventDefault();
  const timestamp = new Date().toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  const message = {
    sender: messageSender,
    text: chatInput.value,
    timestamp,
  };

  // When we clear the chat, we save it to the local storage
  // so that event when we reload the page, old chats are already there

  //Before we add the new message to the DOM, let's add it to the local storage
  // Note: we cannot add objects to local storage, so we use stringify to make it stream
  // localStorage.setItem("messages", JSON.stringify(message));
  // But this store only the last message to the local storage
  // To store all messages, we create an array of messages to push all messages to
  messages.push(message);
  localStorage.setItem("messages", JSON.stringify(messages));

  // add message to the DOM

  chatMessages.innerHTML += createChatMessageElement(message);

  // once the message is sent we clear the text box
  chatInputForm.reset();

  // we scroll to the last message whenever the message is sent
  chatMessages.scrollTop = chatMessages.scrollHeight;
};

chatInputForm.addEventListener("submit", sendMessage);

// The clear chat button

clearChatBtn.addEventListener("click", () => {
  localStorage.clear();
  chatMessages.innerHTML = "";
});
