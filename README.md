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

- Name
- Status
- Experiment Summary

## App Routes

- `GET /` — retrieves custom object records from HubSpot and displays them in a table.
- `GET /update-cobj` — renders a form for creating a new custom object record.
- `POST /update-cobj` — submits the form data to HubSpot and creates a new custom object record.

## Local Setup

Install dependencies:

```bash
npm install