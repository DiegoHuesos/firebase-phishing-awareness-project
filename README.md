# Recognizing Phishing: A Firebase Awareness Project

This 2020 Spanish-language project used simulated account alerts and recovery pages to teach people how to recognize phishing. The examples borrow the appearance of familiar brands. The [educational debrief, “Protege tu información en línea”](public/awareness.html), explains the simulation and gives readers advice for recognizing fraudulent messages.

## Browse the case studies

The Spanish-language **Aula de seguridad** walks through three cases. Each Google and Facebook step displays its original campaign screenshot across the width of the case. The educational note sits below the image. Select the image to open the original PNG at full resolution. The Santander case annotates the original bank alert. The historical HTML templates are in `public/Templates/`.

To preview the classroom locally, run `python -m http.server 8000 --bind 127.0.0.1 --directory public` from the repository root and open [the local homepage](http://127.0.0.1:8000/).

## Screenshots

The classroom opens with three case studies. Each step includes a **Qué observar** note explaining a warning sign. Select a preview to read the full screen.

[![Aula de seguridad homepage with the three case studies](docs/screenshots/campaign-index.png)](docs/screenshots/campaign-index.png)

### Google · Gmail

| Password-change notification | Recovery email prompt |
| --- | --- |
| [![Google classroom showing the notification and guidance on checking account activity](docs/screenshots/classroom/google-1.png)](docs/screenshots/classroom/google-1.png) | [![Google classroom explaining why a logo cannot verify the email prompt](docs/screenshots/classroom/google-2.png)](docs/screenshots/classroom/google-2.png) |
| **Previous password prompt** | **Verification message** |
| [![Google classroom discussing the risk of sharing a previous password](docs/screenshots/classroom/google-3.png)](docs/screenshots/classroom/google-3.png) | [![Google classroom examining the final verification claim](docs/screenshots/classroom/google-4.png)](docs/screenshots/classroom/google-4.png) |

### Facebook

| Unusual sign-in alert | Sign-in review |
| --- | --- |
| [![Facebook classroom explaining how the alert creates urgency](docs/screenshots/classroom/facebook-1.png)](docs/screenshots/classroom/facebook-1.png) | [![Facebook classroom examining the location and browser details in the alert](docs/screenshots/classroom/facebook-2.png)](docs/screenshots/classroom/facebook-2.png) |

### Santander

[![Santander classroom discussing the urgent request to update account details](docs/screenshots/classroom/santander-1.png)](docs/screenshots/classroom/santander-1.png)

<details>
<summary>Original campaign material</summary>

The classroom uses [these seven original screenshots](public/capturas/) as examples. The project also includes an [educational debrief](docs/screenshots/awareness.png) and a [404 page](docs/screenshots/not-found.png).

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
