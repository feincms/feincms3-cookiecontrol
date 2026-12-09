================
Embedded content
================

Videos from YouTube or Vimeo, maps, newsletter signup forms and donation forms
are often embedded directly from the provider's servers. Loading them
transfers personal data such as the visitor's IP address to the provider, and
the provider may set its own cookies.

.. important::
   This only works for content which your developers embed using the
   functionality described here, e.g. in a video element of your pages.
   Adding the cookie banner alone doesn't change anything about iframes or
   scripts which are part of the website's templates, and HTML code pasted
   into a text field is loaded without asking. Ask your developers which
   parts of your website are covered.

Visitors who clicked **Accept all cookies** see such content right away. All
other visitors see a short notice instead, naming the provider and linking to
the provider's privacy policy:

.. image:: ../embed.png
   :width: 600
   :alt: A notice shown instead of a YouTube video

When the visitor clicks **Show the content**, the content is loaded. The
browser remembers this decision *per provider*: after allowing one YouTube
video, all other YouTube videos on the website are shown directly, while a
Vimeo video still asks first.


Which providers are supported?
==============================

Video URLs from these providers are recognized automatically, e.g. when you
paste the URL of a video into a video element of a page:

- YouTube
- Vimeo
- SRF (Schweizer Radio und Fernsehen)

For a few more providers (Google, Mailchimp, CleverReach and RaiseNow) a title
and a link to the privacy policy are available, but your developers have to
mark where their content is embedded. Depending on how your website is set
up, content from other providers may also be supported through `oEmbed
<https://oembed.com/>`__; in this case the notice names the provider but
doesn't link to its privacy policy.

Ask your developers if you want to embed content from a provider which isn't
supported yet.


Withdrawing the consent for a provider
======================================

There is no button for withdrawing the consent for a single provider.
Visitors can withdraw it by deleting the stored data ("site data" or "cookies
and site data") for your website in their browser's settings. Clicking
*Refuse non-essential cookies* in the banner doesn't affect providers the
visitor allowed individually.
