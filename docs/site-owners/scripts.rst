=========================================
Adding analytics and tracking scripts
=========================================

Analytics and tracking scripts (for example Google Analytics, Google Tag
Manager, Matomo, the Meta Pixel or LinkedIn Insight) are not added to the
website's templates. Instead, they are managed in the Django admin and are
only loaded for visitors who clicked **Accept all cookies**.


Adding a script
===============

1. Open the Django admin and go to **feincms3 Cookie Control Panel** →
   **Scripts**.
2. Click **Add script**.
3. Enter a **technical name**, e.g. ``matomo`` or ``google-analytics``. Only
   lowercase letters, numbers, hyphens and underscores are allowed. The name
   isn't shown to visitors, it is only used to tell the scripts apart.
4. Paste the code you received from the provider into the **script** field.
   Paste it exactly as you received it, including the ``<script>`` and
   ``</script>`` tags.
5. Save.

The change is effective immediately: visitors who accepted all cookies get
the new script on the next page they open.

Use one entry per service; this makes it easier to see what is loaded and to
remove a single service later. The scripts are loaded in the alphabetical
order of their technical names.

For example, a Matomo entry could look like this:

.. code-block:: html

    <script>
      var _paq = window._paq = window._paq || [];
      _paq.push(['trackPageView']);
      _paq.push(['enableLinkTracking']);
      (function() {
        var u="https://matomo.example.com/";
        _paq.push(['setTrackerUrl', u+'matomo.php']);
        _paq.push(['setSiteId', '1']);
        var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
        g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
      })();
    </script>


Rules for the script field
==========================

The admin refuses code which cannot work:

- The code has to start with an HTML tag such as ``<script>``. Code
  starting with plain JavaScript (``window.dataLayer = …``) has to be
  wrapped in ``<script>`` and ``</script>``.
- ``<noscript>`` parts have to be removed. Many providers include a
  ``<noscript>`` part (often an invisible image) for visitors who disabled
  JavaScript. Since the scripts are only added *by* JavaScript after the
  visitor gave their consent, the ``<noscript>`` part would never be shown
  anyway.


Google Tag Manager
==================

Google Tag Manager also wants to be told that the visitor has consented. Add
the following lines *before* the Google Tag Manager code in the same script
entry:

.. code-block:: html

    <script>
      window.dataLayer = window.dataLayer || []
      function gtag() { dataLayer.push(arguments) }
      gtag("consent", "default", {
        ad_user_data: "granted",
        ad_personalization: "granted",
        ad_storage: "granted",
        analytics_storage: "granted",
      })
    </script>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>

Your developers may have set up Google Tag Manager differently (in the
"advanced" mode, which loads Google Tag Manager on every page); in this case
Google Tag Manager must *not* be added here. See
:doc:`../developers/consent-mode`.


Removing a script
=================

Delete the entry, or empty the script field if you want to keep it for later.
The script isn't loaded anymore from the next page view onwards.


Things to keep in mind
======================

- **Visitors are not asked again.** Visitors who already accepted all cookies
  get new scripts without seeing the banner again. Update your privacy policy
  when you add a new service.
- **Scripts have full access to your website.** Code entered here runs on
  every page for everyone who accepted the cookies, and can read and change
  everything on the page. Only paste code from providers you trust, and only
  give the permission to edit scripts to people who need it.
- **Not everything belongs here.** Scripts which are required for the website
  to work (for example a chat which visitors explicitly open, or a payment
  form) usually don't need consent and are added to the templates by your
  developers. Content such as videos and maps is handled separately; see
  :doc:`embedded-content`.
