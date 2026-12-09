=============================
Embedding third party content
=============================

.. image:: ../embed.png
   :width: 600
   :alt: Consciously embed a YouTube video

Embedding iframes or scripts from third parties transfers personal data to
those third parties. Visitors who refused non-essential cookies should be
asked before that happens. feincms3-cookiecontrol replaces the embedded
content with a notice naming the provider and linking to its privacy policy;
the content is only loaded after the visitor clicks the button. The consent
is stored per provider in the browser's local storage. Visitors who accepted
all cookies see the content right away.

This functionality requires the ``embedding`` extra:

.. code-block:: shell

    pip install "feincms3-cookiecontrol[embedding]"


Providers
=========

The following providers are built in:

.. list-table::
   :header-rows: 1

   * - Key
     - Title
     - Handler (embeds URLs automatically)
   * - ``youtube``
     - YouTube
     - yes
   * - ``vimeo``
     - Vimeo
     - yes
   * - ``srf``
     - SRF
     - yes
   * - ``google``
     - Google
     -
   * - ``mailchimp``
     - Mailchimp
     -
   * - ``cleverreach``
     - CleverReach
     -
   * - ``raisenow``
     - RaiseNow
     -

Add your own providers or override the built-in ones using the
``EMBED_PROVIDERS`` setting. All keys are optional:

.. code-block:: python

    EMBED_PROVIDERS = {
        "some-provider": {
            "title": "Some Provider",
            "privacy_policy_url": "https://some-provider.com/privacy/",
            # Optional: Receives an URL, returns the embed HTML or None if the
            # URL doesn't belong to this provider.
            "handler": embed_some_provider,
        },
    }

The key (``some-provider``) is what the consent is stored for. The ``title``
defaults to the key.


Wrapping arbitrary HTML
=======================

Surround the HTML with the ``{% wrap %}`` template tag and specify the
provider:

.. code-block:: html+django

    {% load feincms3_cookiecontrol %}

    <div class="container">
      {% wrap "mailchimp" %}
        <script src="https://some-provider.com/example.js"></script>
      {% endwrap %}
    </div>

The tag optionally accepts ``description`` and ``button`` keyword arguments
which replace the default texts of the notice:

.. code-block:: html+django

    {% wrap "google" description=map_description button=map_button %}
      <iframe src="https://www.google.com/maps/embed?..."></iframe>
    {% endwrap %}

The same is available in Python:

.. code-block:: python

    from feincms3_cookiecontrol.embedding import wrap

    html = wrap("mailchimp", '<script src="..."></script>')

You can also wrap the output of renderers for plugins such as
``feincms3.plugins.external`` this way; the provider has to be specified
explicitly.


Embedding URLs
==============

``feincms3_cookiecontrol.embedding.embed`` receives an URL and returns the
wrapped embed code of the first provider whose handler accepts it, or an
empty string. Out of the box this supports YouTube, Vimeo and SRF URLs.

.. code-block:: python

    from feincms3_cookiecontrol.embedding import embed

    class EmbeddedVideo(plugins.external.External, PagePlugin):
        def embedded_html(self):
            return embed(self.url)

The same is available in templates:

.. code-block:: html+django

    {% load feincms3_cookiecontrol %}
    {% embed plugin.url %}


Embedding arbitrary content using oEmbed
========================================

For URLs not handled by any of the providers above you can fall back to
``feincms3_cookiecontrol.embedding.oembed``. It fetches the embed code using
`oEmbed <https://oembed.com/>`__ and wraps it in a
``<div class="responsive-embed widescreen {provider}">`` element inside the
usual notice. The provider is the slugified ``provider_name`` of the oEmbed
response (or the host name of the URL if the response doesn't contain one),
so consent is given per oEmbed provider.

By default ``oembed`` uses ``feincms3.plugins.external.oembed_json`` which asks
`Noembed <https://noembed.com/>`__ for the embed code. Asking a third party
service may not be what you want; pass your own ``oembed_json`` callable
instead. It receives the URL and has to return the oEmbed response as a
dictionary, or a falsy value if the URL cannot be embedded. Using
`micawber <https://micawber.readthedocs.io/>`__ which talks to the providers
directly:

.. code-block:: python

    # app/oembed.py
    from django.core.cache import cache
    from micawber import ProviderException, bootstrap_basic, bootstrap_oembed

    providers = bootstrap_oembed(cache, registry=bootstrap_basic(), timeout=5)


    def oembed_json(url):
        try:
            return providers.request(url)
        except ProviderException:
            return None

Try the built-in providers first and only fall back to oEmbed afterwards, e.g.
in a renderer for a plugin with an ``url`` field:

.. code-block:: python

    from feincms3_cookiecontrol.embedding import embed, oembed

    from app.oembed import oembed_json


    def render_external(plugin, context):
        return embed(plugin.url) or oembed(plugin.url, oembed_json=oembed_json)

Both functions return an empty string if they cannot embed the URL.

.. warning::
   The embed code is used as-is, so only use ``oembed`` with URLs entered by
   trusted users.


Styling embeds
==============

You probably want some CSS to size the embeds, for example:

.. code-block:: css

    .responsive-embed,
    .f3cc-embed {
      aspect-ratio: 16 / 9;
    }

    .responsive-embed {
      position: relative;
    }

    .responsive-embed iframe {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

The colors of the notice are configured using the same CSS custom properties
as the banner; see :doc:`appearance`.


Content added after the page load
=================================

Embeds are revealed when ``f3cc.js`` runs and when the consent changes. If you
add HTML containing embeds to the page later, e.g. when loading more content
using JavaScript, call ``window.f3ccRenderEmbeds()`` afterwards; see
:doc:`javascript`.
