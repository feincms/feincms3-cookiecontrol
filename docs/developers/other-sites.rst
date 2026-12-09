======================================
Using the banner from a different site
======================================

The banner can be integrated into another site which isn't served by your
Django project, e.g. a shop on a subdomain, so that the scripts and texts
are maintained in one place.

Set the domain for the cookie so that the visitor's decision is shared with
subdomains (be sure to check the relevant guides to understand what the
problems may be when doing this and what restrictions you have to honor):

.. code-block:: python

    COOKIECONTROL = {"domain": "example.com"}

Add the ``inject`` view and optionally provide the privacy policy URL:

.. code-block:: python

    from feincms3.root.passthru import reverse_passthru_lazy
    from feincms3_cookiecontrol.views import inject

    urlpatterns = [
        # Base case
        path("f3cc-inject.js", inject),

        # Using reverse_passthru_lazy.
        # NOTE! The inject view uses `request.build_absolute_uri` to
        # complete the URL, you do not have to add the domain and
        # protocol yourself here.
        path(
            "f3cc-inject.js",
            inject,
            {"privacy_policy_url": reverse_passthru_lazy("privacy-policy", fallback="/")},
        ),
    ]

Embed the script on the other site:

.. code-block:: html

    <script async src="https://example.com/f3cc-inject.js"></script>

The view's response is cached for five minutes; changes to the scripts in
the admin may take that long to show up on the other site.

.. note::
   Prefer the template tag where possible. The template tag only requires an
   additional request for a static asset while this method requires an
   additional request to a view.
