const { test: base, expect } = require('@playwright/test');
const { LandingPage } = require('../pages/LandingPage');
const { AuthModalPage } = require('../pages/AuthModalPage');
const { JobsPage } = require('../pages/JobsPage');
const { ExplorePage } = require('../pages/ExplorePage');

const test = base.extend({
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
  authModal: async ({ page }, use) => {
    await use(new AuthModalPage(page));
  },
  jobsPage: async ({ page }, use) => {
    await use(new JobsPage(page));
  },
  explorePage: async ({ page }, use) => {
    await use(new ExplorePage(page));
  },
});

module.exports = { test, expect };
