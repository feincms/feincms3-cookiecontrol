======================
feincms3-cookiecontrol
======================

feincms3-cookiecontrol asks your website's visitors for their consent before
analytics scripts, tracking pixels or third party content such as YouTube
videos are loaded, and only loads them once the visitors have agreed.

.. image:: banner.png
   :width: 600
   :alt: The cookie banner at the bottom of a website

Many cookie banners only *inform* visitors that cookies are used, or load
tracking scripts before the visitor has made a decision at all. Others make
refusing tedious, with long lists of options which nudge visitors towards
accepting everything. feincms3-cookiecontrol takes a different approach:

- **Consent first.** Third party scripts are only added to the page after the
  visitor has accepted them. Refusing them is a single click, exactly as easy
  as accepting.
- **As few options as possible.** Visitors choose between "Accept all
  cookies" and "Refuse non-essential cookies". They can change their mind at
  any time.
- **Everything is served by your own website.** The banner doesn't load any
  scripts, fonts or styles from external servers; the banner itself does not
  track anyone.
- **Consent for embedded content.** Visitors who refused non-essential
  cookies can still choose to watch a single YouTube video or to use a
  newsletter signup form, provider by provider. This only applies to content
  which is embedded using the package's :doc:`embedding helpers
  <developers/embedding>`; adding the banner alone doesn't change how
  existing iframes and scripts in your templates are loaded.
- **Small.** The whole banner is a single script of less than 4 KiB.

Despite its name feincms3-cookiecontrol works with any Django project; only
the embedding of third party content uses
`feincms3 <https://feincms3.readthedocs.io/>`__. Read the `announcement blog
post <https://406.ch/writing/reusable-cookie-consent-app-for-django/>`__ to
learn more about the motivation behind it.


How to read this documentation
==============================

The documentation is split into two parts:

:doc:`For site owners and editors <site-owners/index>`
   What visitors see, how to add tracking scripts such as Google Analytics or
   Matomo in the Django admin, how embedded videos work, and what you should
   know when writing your privacy policy. No programming knowledge is
   required.

:doc:`For developers <developers/index>`
   Installation, configuration, customizing the appearance, Google Consent
   Mode, embedding third party content and the JavaScript API.


.. toctree::
   :maxdepth: 2
   :caption: For site owners and editors
   :hidden:

   site-owners/index
   site-owners/how-it-works
   site-owners/scripts
   site-owners/embedded-content
   site-owners/privacy

.. toctree::
   :maxdepth: 2
   :caption: For developers
   :hidden:

   developers/index
   developers/installation
   developers/configuration
   developers/appearance
   developers/privacy-policy-page
   developers/consent-mode
   developers/embedding
   developers/javascript
   developers/other-sites
   developers/contributing

.. toctree::
   :caption: Project
   :hidden:

   changelog
