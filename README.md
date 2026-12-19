# Recognizing Phishing: A Firebase Awareness Project

This 2020 Spanish-language project used simulated account alerts and recovery pages to teach people how to recognize phishing. The examples borrow the appearance of familiar brands. The [educational debrief, “Protege tu información en línea”](public/awareness.html), explains the simulation and gives readers advice for recognizing fraudulent messages.

## Browse the case studies

The Spanish-language **Aula de seguridad** presents the Google, Facebook and Santander examples as annotated screenshots. Open a step to read what to look for, or select the screenshot to inspect it at full size. The original 2020 HTML templates are in `public/Templates/`.

To preview the classroom locally, run `python -m http.server 8000 --bind 127.0.0.1 --directory public` from the repository root and open [the local homepage](http://127.0.0.1:8000/).

## Screenshots

The Spanish-language debrief explains the exercise and gives readers advice on spotting phishing. Select a screenshot to see it at full size. The pages were captured locally with external requests blocked, so some third-party images and styles are absent.

[![Educational debrief with the campaign explanation and advice for recognizing fraudulent messages](docs/screenshots/awareness.png)](docs/screenshots/awareness.png)

### Facebook simulation

| Unusual sign-in alert | Sign-in review |
| --- | --- |
| [![Simulated Facebook email about an unfamiliar sign-in](docs/screenshots/facebook-alert.png)](docs/screenshots/facebook-alert.png) | [![Facebook recovery template showing the example sign-in details](docs/screenshots/facebook-recovery.png)](docs/screenshots/facebook-recovery.png) |

### Gmail simulation

| Password-change notification | Recovery email prompt |
| --- | --- |
| [![Simulated Gmail password-change email](docs/screenshots/gmail-alert.png)](docs/screenshots/gmail-alert.png) | [![Account recovery screen asking for an email address](docs/screenshots/gmail-recovery-email.png)](docs/screenshots/gmail-recovery-email.png) |
| **Previous password prompt** | **Verification message** |
| [![Recovery screen asking for the last remembered password](docs/screenshots/gmail-recovery-password.png)](docs/screenshots/gmail-recovery-password.png) | [![Final recovery screen displaying a verification message](docs/screenshots/gmail-recovery-confirmation.png)](docs/screenshots/gmail-recovery-confirmation.png) |

### Santander simulation

[![Simulated bank alert claiming that the recipient’s account is at risk](docs/screenshots/santander-alert.png)](docs/screenshots/santander-alert.png)

<details>
<summary>Campaign index and 404 page</summary>

| Campaign index | Page not found |
| --- | --- |
| [![Aula de seguridad homepage with the three case studies](docs/screenshots/campaign-index.png)](docs/screenshots/campaign-index.png) | [![The project's 404 page](docs/screenshots/not-found.png)](docs/screenshots/not-found.png) |

</details>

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

Opening a case study or expanding a screenshot in the classroom does not increment a counter. The table describes requests from the original templates and the educational debrief.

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
