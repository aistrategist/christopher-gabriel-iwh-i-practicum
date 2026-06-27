const express = require('express');
const axios = require('axios');
require('dotenv').config();

const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Do not hardcode your private app access token.
// Store it locally in a .env file instead.
const PRIVATE_APP_ACCESS = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
const CUSTOM_OBJECT_ID = process.env.CUSTOM_OBJECT_ID;
const PORT = process.env.PORT || 3000;

// These should match the internal property names from your HubSpot custom object.
const customObjectProperties = {
  name: process.env.PROPERTY_NAME || 'name',
  status: process.env.PROPERTY_STATUS || 'status',
  summary: process.env.PROPERTY_SUMMARY || 'experiment_summary',
};

const headers = {
  Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
  'Content-Type': 'application/json',
};

function getConfigErrors() {
  const errors = [];

  if (!PRIVATE_APP_ACCESS) {
    errors.push('Missing HUBSPOT_PRIVATE_APP_TOKEN in the .env file.');
  }

  if (!CUSTOM_OBJECT_ID) {
    errors.push('Missing CUSTOM_OBJECT_ID in the .env file.');
  }

  return errors;
}

function getHubSpotErrorMessage(error) {
  if (error.response && error.response.data) {
    return JSON.stringify(error.response.data, null, 2);
  }

  return error.message || 'Unknown HubSpot API error.';
}

// ROUTE 1
// Homepage route: retrieves custom object records from HubSpot and displays them in a table.
app.get('/', async (req, res) => {
  const configErrors = getConfigErrors();

  if (configErrors.length) {
    return res.status(500).render('homepage', {
      title: 'Configuration Error | Integrating With HubSpot I Practicum',
      pageTitle: 'Configuration Error | Integrating With HubSpot I Practicum',
      data: [],
      properties: customObjectProperties,
      error: configErrors.join(' '),
    });
  }

  const propertyList = Object.values(customObjectProperties).join(',');
  const customObjectsEndpoint = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_ID}`;

  try {
    const response = await axios.get(customObjectsEndpoint, {
      headers,
      params: {
        limit: 100,
        properties: propertyList,
        archived: false,
      },
    });

    const data = response.data.results;

    res.render('homepage', {
      title: 'AI Search Experiments | Integrating With HubSpot I Practicum',
      pageTitle: 'AI Search Experiments | Integrating With HubSpot I Practicum',
      data,
      properties: customObjectProperties,
      error: null,
    });
  } catch (error) {
    console.error(getHubSpotErrorMessage(error));

    res.status(500).render('homepage', {
      title: 'HubSpot API Error | Integrating With HubSpot I Practicum',
      pageTitle: 'HubSpot API Error | Integrating With HubSpot I Practicum',
      data: [],
      properties: customObjectProperties,
      error: getHubSpotErrorMessage(error),
    });
  }
});

// ROUTE 2
// Form route: renders a form for creating a new custom object record.
app.get('/update-cobj', (req, res) => {
  res.render('updates', {
    title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
    pageTitle: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
    properties: customObjectProperties,
    error: null,
  });
});

// ROUTE 3
// Form submission route: creates a new custom object record in HubSpot.
app.post('/update-cobj', async (req, res) => {
  const configErrors = getConfigErrors();

  if (configErrors.length) {
    return res.status(500).render('updates', {
      title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
      pageTitle: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
      properties: customObjectProperties,
      error: configErrors.join(' '),
    });
  }

  const customObjectRecord = {
    properties: {
      [customObjectProperties.name]: req.body[customObjectProperties.name],
      [customObjectProperties.status]: req.body[customObjectProperties.status],
      [customObjectProperties.summary]: req.body[customObjectProperties.summary],
    },
  };

  const createCustomObjectEndpoint = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT_ID}`;

  try {
    await axios.post(createCustomObjectEndpoint, customObjectRecord, { headers });
    res.redirect('/');
  } catch (error) {
    console.error(getHubSpotErrorMessage(error));

    res.status(500).render('updates', {
      title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
      pageTitle: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
      properties: customObjectProperties,
      error: getHubSpotErrorMessage(error),
    });
  }
});

// Localhost
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));