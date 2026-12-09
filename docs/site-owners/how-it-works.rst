============
How it works
============

The banner
==========

On their first visit your visitors see a banner at the bottom of the page:

.. image:: ../banner.png
   :width: 600
   :alt: The cookie banner

The banner contains a heading, a short description with a link to your
privacy policy, and two buttons:

**Accept all cookies**
   The visitor agrees to everything: all the scripts you added in the
   :doc:`Django admin <scripts>` are loaded, and all :doc:`embedded content
   <embedded-content>` such as videos is shown right away.

**Refuse non-essential cookies**
   The visitor only allows what is required for the website to work. No
   analytics or tracking scripts are loaded. Embedded content from third
   parties is replaced with a short explanation and a button so that the
   visitor can decide for each provider separately.

The banner doesn't block the website; visitors can keep reading and
navigating without deciding. The banner stays visible on every page until
they click one of the buttons.

The default texts are available in English, German, French, Italian, Spanish
and Romansh, and the language follows the language of the page. Your
developers can change the texts; see :doc:`../developers/configuration`.


After the decision
==================

The banner disappears and the decision is remembered for one year in the
visitor's browser. After that, or when the visitor deletes their cookies or
uses a different browser or device, the banner is shown again.

Depending on how your website is set up, a small **Modify cookie settings**
button appears in the bottom right corner of the page: either on every page
or only on the page containing your privacy policy. Some websites use a link
in the footer instead. Clicking it shows the banner again, and the visitor can
make a different decision.

.. note::
   When a visitor withdraws their consent, scripts which have already been
   loaded on the current page cannot be stopped; they won't be loaded
   anymore from the next page onwards. Cookies which third party scripts have
   already set are not deleted by the website, since the website cannot
   access them. Your privacy policy should explain how visitors can delete
   them in their browser.


What changes and what doesn't
=============================

You can change these yourself in the Django admin:

- The scripts which are loaded after consent (:doc:`scripts`).

These have to be changed by your developers:

- The texts of the banner and of the buttons.
- The colors of the banner and the buttons.
- Where the *Modify cookie settings* button is shown and which page is linked
  as the privacy policy.
- Additional providers for embedded content.
