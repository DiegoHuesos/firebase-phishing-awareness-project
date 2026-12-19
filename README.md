# Recognizing Phishing: A Firebase Awareness Project

This 2020 Spanish-language project used simulated account alerts and recovery pages to teach people how to recognize phishing. The examples borrow the appearance of familiar brands. The [educational debrief, “Protege tu información en línea”](public/awareness.html), explains the simulation and gives readers advice for recognizing fraudulent messages.

## How Firebase fits into the project

```mermaid
flowchart LR
    hosting["Firebase Hosting"] -->|Serves HTML| exercise["Simulation pages"]
    hosting -->|Serves HTML| debrief["Educational debrief"]
    exercise -->|On counted page loads| functions["Firebase Cloud Functions"]
    debrief -->|On page load| functions
    functions -->|Increments the page counter| database["Firebase Realtime Database"]
```

[Firebase Hosting](firebase.json) serves the static HTML in `public/`, including the simulations and the debrief. Several pages make an HTTP request when they load. The corresponding [Cloud Function](functions/index.js) uses the Firebase Admin SDK to increment a counter in Firebase Realtime Database. Each increment runs as a transaction so that simultaneous requests can both be counted.

## What the counters measure

| Part of the exercise | What gets counted |
| --- | --- |
| Facebook | The simulated alert and the recovery page each have a separate counter. |
| Gmail | Each of the three recovery screens has a counter. The introductory Gmail template has no counter of its own. |
| Santander | One counter records requests from the simulated alert page. |
| Educational debrief | One counter records requests from the awareness page. |

These are aggregate request counts. Reloading a page can increment its counter again. The totals cannot tell you how many distinct people participated, whether one person visited several screens in sequence, or whether anyone submitted a form. The debrief counter likewise cannot establish that a reader finished the lesson.

The seven counters store numbers. Their handlers do not read email addresses, passwords, or other form values. Some historical templates contain credential fields; use fictional data when reviewing them. The third Gmail handler appears twice in the source under the same export name, so it represents a single counter.

## Contributors

- [Diego Hernández (@DiegoHuesos)](https://github.com/DiegoHuesos)
- [Jose Sanchez (@SanchezPepe)](https://github.com/SanchezPepe)
