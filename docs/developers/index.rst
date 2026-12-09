==============
For developers
==============

This part of the documentation covers integrating feincms3-cookiecontrol into
a Django project.

- :doc:`installation` adds the banner to your site.
- :doc:`configuration` lists the settings and the template tag's arguments.
- :doc:`appearance` explains how to change the colors.
- :doc:`privacy-policy-page` links the privacy policy and only shows the
  modify button on the privacy policy page.
- :doc:`consent-mode` integrates Google Tag Manager using Google Consent
  Mode.
- :doc:`embedding` asks for consent before showing iframes or other third
  party content.
- :doc:`javascript` documents the events and functions available in the
  browser.
- :doc:`other-sites` shares the banner with sites which aren't Django
  projects.
- :doc:`contributing` explains how to build the frontend and run the tests.

The basic idea: tracking scripts don't go into your templates. Editors add
them in the Django admin, and the banner's script injects them only after
the visitor has accepted all cookies.
