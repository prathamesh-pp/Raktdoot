# Raktdoot

Raktdoot is a blood donation project. **This downloaded repository contains the Blood Admin React application** and Firebase-related configuration and rules. It does not include a separate donor-facing frontend or a backend application.

Repository: [github.com/prathamesh-pp/Raktdoot](https://github.com/prathamesh-pp/Raktdoot)

## Project overview

The Blood Admin application provides an authenticated interface for viewing and managing blood donation related records. It is a Create React App single-page application that uses Firebase Authentication, Cloud Firestore, and Firebase Storage through the Firebase JavaScript SDK.

The checked-in Firebase rules and client configuration are part of the downloaded source. They require review and safe configuration before connecting this application to real data; see [Security considerations](#security-considerations).

## Problem statement

Blood donation programs need a way for administrators to review donor and drive information and keep blood availability records visible and current. This repository supplies an admin interface for those workflows, backed by Firebase services.

## Project objectives

- Provide an authenticated admin interface for blood donation related records.
- Present donor registrations, drives, blogs, and blood availability in one React application.
- Read and update application data through Firebase services.

## Features implemented

The following features are present in the downloaded source:

- Email and password sign-up and login through Firebase Authentication.
- Auth-gated routes for the admin home, drives, donor registrations, availability, and blogs.
- Admin home view with a user count component.
- Drive listing and drive detail pages.
- Donor registration listing and donor detail pages.
- Blood availability listing with quantity and last-updated fields, plus quantity updates.
- Admin blog listings and details, and community blog listings and details.
- Firestore collection hooks for live collection snapshots and add, update, and delete operations.

Feature availability depends on compatible Firebase services, data, and security rules. The repository does not provide a separate backend service.

## Technology stack

- React 18
- Create React App (`react-scripts` 5)
- React Router 5
- Firebase JavaScript SDK 8.5 (Authentication, Cloud Firestore, and Storage)
- `date-fns` for date formatting
- `react-hot-toast` for notifications

## Project folder structure

```text
Raktdoot/
├── .gitignore
├── Raktdooth/
│   └── firestore.rules              # Additional downloaded Firestore rules file
└── RaktDuth Admin/
    └── blood-admin/
        ├── .firebaserc
        ├── firebase.json
        ├── firestore.indexes.json
        ├── firestore.rules
        ├── storage.rules
        ├── package.json
        ├── package-lock.json
        ├── public/                   # CRA HTML, manifest, icons
        └── src/
            ├── App.js                # Routes and route access checks
            ├── components/           # Shared UI components
            ├── context/              # Authentication context
            ├── firebase/             # Firebase client initialization
            ├── hooks/                # Authentication and Firestore hooks
            └── pages/                # Admin pages and styles
```

The `Raktdooth` directory contains only a Firestore rules file in this download; it is not a donor frontend or backend application.

## Prerequisites

- Node.js and npm installed.
- Access to a Firebase project configured for the services the app uses.
- Firebase Authentication with the Email/Password provider enabled for login and sign-up.

## Installation

From the repository root, install the admin app dependencies:

```bash
cd "RaktDuth Admin/blood-admin"
npm ci
```

`npm ci` installs the versions recorded in the app's `package-lock.json`.

## How to run locally

After installation, start the development server from `RaktDuth Admin/blood-admin`:

```bash
npm start
```

Create React App serves the development build at [http://localhost:3000](http://localhost:3000) by default and reloads the page when source files change.

## Firebase configuration and setup

The app initializes Firebase in `src/firebase/config.js`. That file currently contains a Firebase **web app client configuration** directly in source; it is not a service-account credential. No private service-account key is needed by this browser application.

To connect a local copy to your own Firebase project:

1. Create or select a Firebase project.
2. Register a web app in that project and enable Email/Password under Firebase Authentication sign-in providers.
3. Set up Cloud Firestore and Firebase Storage if the corresponding app workflows are needed.
4. Replace the existing client configuration in `src/firebase/config.js` with the web app configuration for your project. Do not put service-account keys, passwords, tokens, or other private credentials in this file or in Git.
5. Review and deploy only appropriately secured Firestore and Storage rules for your project. The checked-in Firestore rule is unsafe for real data; see [Security considerations](#security-considerations).
6. Ensure your project contains the collections and fields expected by the pages. The app refers to collections including `Admin`, `drives`, `AllBlogs`, and `bloodAvailability`; other page components also read community blog and donor data.

The admin app currently reads its Firebase settings from JavaScript constants. **It does not currently read Firebase settings from environment variables.** Adding a `.env.local` file alone will not configure Firebase without changing the app code. Do not commit local environment files or private credentials.

## Available npm scripts

Run these commands from `RaktDuth Admin/blood-admin`:

| Command | Description |
| --- | --- |
| `npm start` | Start the development server. |
| `npm run build` | Create an optimized production build in `build/`. |
| `npm test` | Start the Create React App test runner in watch mode. |
| `npm run eject` | Eject the Create React App configuration. This is a one-way operation. |

## Screenshots

Screenshots were not included in the downloaded repository. Add verified screenshots here when available.

<!-- Screenshot placeholder: replace this comment with links to actual screenshots. -->

## Security considerations

**Do not connect this download to real user or donor data as-is.** The checked-in `firestore.rules` under `RaktDuth Admin/blood-admin` grants read and write access to every document without authentication or authorization. The file itself warns against production use. Review and replace it with rules that enforce the intended access model before deploying rules or using a real database. The separate `Raktdooth/firestore.rules` file should also be reviewed before use.

The current sign-up implementation in `src/hooks/useSignup.js` writes the submitted password into an `Admin` Firestore document after creating the Firebase Authentication account. Storing passwords in Firestore is unsafe. Do not use this implementation with real credentials until that behavior has been corrected and any previously stored passwords have been handled securely. This README documents the downloaded code; it does not change that code.

The Firebase web app config is client-side configuration and is not a substitute for security rules. Never add Firebase service-account JSON, private keys, access tokens, or passwords to the repository. The repository `.gitignore` excludes common environment and credential files, but always review `git status` before committing.

## Future enhancements

These are potential future work and are **not represented as implemented features** in this download:

- Replace the open Firestore rules with authenticated, role-based access rules and validate them before deployment.
- Stop writing passwords to Firestore and review the existing user-data handling.
- Move project-specific Firebase configuration to a documented local configuration mechanism.
- Add automated tests for authentication and admin workflows.
- Add verified screenshots and setup documentation for the data schema.

## Contribution guidelines

1. Create a branch for your change.
2. Keep changes focused and avoid committing generated output, environment files, or credentials.
3. Describe the change and any Firebase configuration or rules implications in your pull request.
4. Run the relevant checks for the change and include the results in the pull request.
5. Do not deploy changes to Firebase or use real personal data without the appropriate project authorization and security review.

## License

No `LICENSE` file or license declaration was present in the downloaded repository. The project license is therefore unspecified; contact the repository owner for permission and licensing terms before redistribution or reuse.
