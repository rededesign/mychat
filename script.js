// TODO: Replace with your Firebase config
var firebaseConfig = {
  apiKey: "AIzaSyDhEjkKcVOW64VQz2KFPbtpuKGkgLzPNJ8",
  authDomain: "partychat-f1c60.firebaseapp.com",
  databaseURL: "https://partychat-f1c60-default-rtdb.firebaseio.com",
  projectId: "partychat-f1c60",
  storageBucket: "partychat-f1c60.firebasestorage.app",
  messagingSenderId: "1078269649224",
  appId: "1:1078269649224:web:45fe6678e9cdadc277d37d",
  measurementId: "G-FKGKYQTXPS"
};

firebase.initializeApp(firebaseConfig);
var db = firebase.database();

let username = "";
let avatar = "";

function enterChat(){
  username = document.getElementById("username").value.trim();
  avatar = document.getElementById("avatar").value.trim();

  if(username === ""){
    alert("Please enter a name.");
    return;
  }

  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("chatScreen").style.display = "block";

  db.ref("messages").on("child_added", snapshot => {
    let msg = snapshot.val();
    let div = document.createElement("div");
    div.className = "message";
    div.innerText = (msg.avatar ? msg.avatar + " " : "") + msg.user + ": " + msg.text;
    document.getElementById("messages").appendChild(div);
    div.scrollIntoView();
  });
}

function sendMessage(){
  let text = document.getElementById("messageInput").value.trim();
  if(text === "") return;

  db.ref("messages").push({
    user: username,
    avatar: avatar,
    text: text,
    time: Date.now()
  });

  document.getElementById("messageInput").value = "";
}
