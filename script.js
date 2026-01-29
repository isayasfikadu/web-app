// Your Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Elements
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const signupBtn = document.getElementById('signup-btn');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const authSection = document.getElementById('auth-section');
const userSection = document.getElementById('user-section');
const userEmail = document.getElementById('user-email');

// Sign up
signupBtn.addEventListener('click', () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
        alert('User created!');
    })
    .catch((error) => {
        alert(error.message);
    });
});

// Log in
loginBtn.addEventListener('click', () => {
    const email = emailInput.value;
    const password = passwordInput.value;

    auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
        // Logged in
    })
    .catch((error) => {
        alert(error.message);
    });
});

// Log out
logoutBtn.addEventListener('click', () => {
    auth.signOut();
});

// Auth state listener
auth.onAuthStateChanged(user => {
    if(user) {
        authSection.style.display = "none";
        userSection.style.display = "block";
        userEmail.textContent = user.email;
    } else {
        authSection.style.display = "block";
        userSection.style.display = "none";
    }
});
