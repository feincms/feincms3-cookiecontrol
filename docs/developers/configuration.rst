=============
Configuration
=============

The ``COOKIECONTROL`` setting
=============================

The optional ``COOKIECONTROL`` setting is a dictionary. All keys are
optional:

``heading``
   The banner's heading. Default: *Cookies on Our Website*.

``description``
   The banner's description. May contain HTML. ``{link_start}`` and
   ``{link_end}`` are replaced with a link to the privacy policy if one has
   been :doc:`provided <privacy-policy-page>`, and removed otherwise. Since
   the text is formatted using :py:meth:`str.format`, literal curly braces
   have to be doubled (``{{`` and ``}}``). Default: *We use cookies to
   enhance the user experience on our website. Read our {link_start}privacy
   policy{link_end} to find out more about how we use cookies and protect
   your data.*

``buttonAccept``
   Default: *Accept all cookies*.

``buttonReject``
   Default: *Refuse non-essential cookies*.

``buttonModify``
   The label of the button which shows the banner again after the visitor
   decided. Default: *Modify cookie settings*.

``domain``
   The ``domain`` attribute of the ``f3cc`` cookie. Set it to e.g.
   ``"example.com"`` to share the visitor's decision with all subdomains.
   Default: ``None``, the cookie is only valid for the current host.

The default texts are translated into German, English, French, Italian,
Spanish and Romansh using the ``f3cc`` gettext context. Use lazy translations
if you override them on a multilingual site:

.. code-block:: python

    from django.utils.translation import gettext_lazy as _

    COOKIECONTROL = {
        "heading": _("Cookies"),
        "description": _(
            "We use Matomo to understand how our website is used."
            " Read our {link_start}privacy policy{link_end} to find out more."
        ),
    }

You may also provide your own translations of the default texts in your
project's locale files using the ``f3cc`` message context.


The template tag
================

``{% feincms3_cookiecontrol %}`` accepts the following keyword arguments:

``privacy_policy_url``
   The absolute URL of the privacy policy. It is linked in the description,
   and the *Modify cookie settings* button is only shown on this page. See
   :doc:`privacy-policy-page`.

``hide_modify_button``
   Set to ``True`` to never show the *Modify cookie settings* button. Make
   sure that visitors can still change their decision, e.g. using
   :ref:`your own button <custom-modify-button>`.

.. code-block:: html+django

    {% feincms3_cookiecontrol privacy_policy_url=privacy_policy_url hide_modify_button=True %}


The ``f3cc`` cookie
===================

The visitor's decision is stored in the ``f3cc`` cookie: ``all`` after
accepting all cookies and ``essential`` after refusing. The cookie expires
after one year and uses ``SameSite=Strict``. Any other value (or no cookie at
all) shows the banner.

The cookie can also be checked on the server, e.g. to render something
only for visitors who accepted all cookies:

.. code-block:: python

    def has_consented(request):
        return request.COOKIES.get("f3cc") == "all"

Keep in mind that this doesn't work with full page caching.
