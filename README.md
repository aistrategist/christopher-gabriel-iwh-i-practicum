# Integrating With HubSpot I: Foundations Practicum

This repository contains my submission for the Integrating With HubSpot I: Foundations practicum.

The app is a Node, Express, Axios, and Pug project that connects to a HubSpot developer test account. It retrieves custom object records from HubSpot, displays them in a table on the homepage, and includes a form route for creating new custom object records.

## HubSpot Developer Test Account Custom Object URL

Custom object list view URL:

https://app-na2.hubspot.com/contacts/246616758/objects/2-231762281/views/all/list

## Custom Object

Object name:

AI Search Experiment

Object properties:

* Name
* Status
* Experiment Summary

## App Routes

* `GET /` — retrieves custom object records from HubSpot and displays them in a table.
* `GET /update-cobj` — renders a form for creating a new custom object record.
* `POST /update-cobj` — submits the form data to HubSpot and creates a new custom object record.

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local `.env` file:

```bash
HUBSPOT_PRIVATE_APP_TOKEN=your-private-app-token
CUSTOM_OBJECT_ID=2-231762281
PROPERTY_NAME=name
PROPERTY_STATUS=status
PROPERTY_SUMMARY=experiment_summary
PORT=3000
```

Run the app:

```bash
node index.js
```

Open the app locally:

```bash
http://localhost:3000
```

## Notes

The private app access token is intentionally excluded from this repository and should only be stored locally in the `.env` file.

The app uses a HubSpot developer test account and a custom object called `AI Search Experiment` for the practicum submission.
