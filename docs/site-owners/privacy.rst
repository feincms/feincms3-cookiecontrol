========================================
Facts for your privacy policy
========================================

This page lists what feincms3-cookiecontrol itself stores and transmits. Use
it as a basis for your privacy policy, together with the information about
the services you added as :doc:`scripts <scripts>` or :doc:`embedded content
<embedded-content>`.

.. note::
   This is a description of the software, not legal advice.


What the banner stores
======================

The ``f3cc`` cookie
   Stores the visitor's decision: ``all`` after *Accept all cookies* and
   ``essential`` after *Refuse non-essential cookies*. It is a first party
   cookie, which means that it is only sent to your own website. It expires
   after one year. It contains no identifier and cannot be used to recognize
   a visitor. Since it only remembers the visitor's decision, it is usually
   considered essential.

   If your website shares the banner with other websites on the same domain
   (e.g. ``www.example.com`` and ``shop.example.com``), the cookie is valid
   for all of them and the decision is shared.

The ``f3cc-embed-providers`` entry in the local storage
   Stores the list of providers for which the visitor clicked *Show the
   content*, for example ``["youtube","vimeo"]``. It stays in the browser
   until the visitor deletes it and is never sent to any server.


What the banner transmits
=========================

Nothing. The banner's script and texts are served by your own website; it
loads no resources from other servers and doesn't send the visitor's decision
anywhere.

This also means that the decisions are **not recorded on the server**. If you
need to be able to prove that a specific visitor consented, feincms3-cookiecontrol
alone isn't sufficient.


What happens after consent
==========================

- After *Accept all cookies* all the scripts you added in the admin are
  loaded, on every page view, until the visitor changes their decision or the
  cookie expires. List these services, what data they collect and their
  privacy policies in your privacy policy.
- After *Show the content* the embedded content of that provider is loaded
  from the provider's servers.
- If your website uses the "advanced" mode of Google Consent Mode, Google Tag
  Manager is loaded on *every* page and Google receives technical data such
  as the IP address even when visitors refuse. Your developers know if this
  is the case; read :doc:`../developers/consent-mode` and describe it
  accurately in your privacy policy.


Changing the decision
=====================

Visitors must be able to withdraw their consent as easily as they gave it.
Make sure that the *Modify cookie settings* button (or a link with the same
function) is available at least on your privacy policy page, and mention it
in the privacy policy.
