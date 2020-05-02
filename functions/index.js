// // Create and Deploy Your First Cloud Functions
// // https://firebase.google.com/docs/functions/write-firebase-functions
//
// exports.helloWorld = functions.https.onRequest((request, response) => {
//  response.send("Hello from Firebase!");
// });

const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

/**
 * Fetch the counter and update it
 */
/**
<script>
        fetch("https://us-central1-informationsecuritymalware.cloudfunctions.net/facebookAlert")
        facebookAlert
        facebookRecovery
        gmailOne
        santander
        awareness
    </script>
 */

exports.facebookAlert = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/fbAlert");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.facebookRecovery = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/fbRecovery");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.gmailOne = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/gmailOne");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.gmailTwo = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/gmailTwo");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.gmailThree = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/gmailThree");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.gmailThree = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/gmailThree");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.santander = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/santander");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

exports.awareness = functions.https.onRequest((req, context) => {
    const counterRef = admin.database().ref("/awareness");
    return counterRef
        .transaction(current => {
            return (current || 0) + 1;
        })
});

