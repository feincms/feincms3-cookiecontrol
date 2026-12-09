====================================
Privacy policy and the modify button
====================================

The banner's description links to the privacy policy if you pass its URL to
the template tag. Passing the URL has a second effect: the *Modify cookie
settings* button is then only shown on the privacy policy page instead of on
every page. The URL has to be absolute, since the script compares it with
``location.protocol``, ``location.host`` and ``location.pathname``:

.. code-block:: html+django

    {% feincms3_cookiecontrol privacy_policy_url=privacy_policy_url %}

Without feincms3, e.g. with a fixed URL:

.. code-block:: python

    def privacy_policy(request):
        """Context processor"""
        return {
            "privacy_policy_url": request.build_absolute_uri("/privacy/"),
        }


With feincms3 page types
========================

When using feincms3 page types (see the `templates and regions guide
<https://feincms3.readthedocs.io/en/latest/guides/templates-and-regions.html>`__),
add an application type which is used as a marker for the privacy policy
page:

.. code-block:: python

    class Page(AbstractPage, PageTypeMixin):
        TYPES = [
            TemplateType(
                key="standard",
                title=_("standard"),
                template_name="pages/standard.html",
                regions=[
                    Region(key="main", title=_("Main")),
                ],
            ),
            ApplicationType(
                key="privacy-policy",
                title=_("privacy policy"),
                urlconf="feincms3.root.passthru",
                template_name="pages/standard.html",
                regions=[
                    Region(key="main", title=_("Main")),
                ],
            ),
        ]

.. note::
   A ``TemplateType`` isn't sufficient because the modify button should
   **only** be hidden on all other pages if a privacy policy page actually
   exists, and ``reverse_passthru`` allows finding out whether that's the
   case. See the `feincms3 apps introduction
   <https://feincms3.readthedocs.io/en/latest/guides/apps-introduction.html>`__
   and the `root passthru reference
   <https://feincms3.readthedocs.io/en/latest/ref/root.html>`__.

Extend your ``page_context`` helper (or a context processor):

.. code-block:: python

    from feincms3.root.passthru import reverse_passthru

    def page_context(request, *, page=None):
        context = {
            # ...
        }
        if url := reverse_passthru("privacy-policy", fallback=None):
            context["privacy_policy_url"] = request.build_absolute_uri(url)
        return context

and pass the variable to the template tag as shown above.


.. _custom-modify-button:

Using your own modify button
============================

If the page contains an element with the ``f3cc-modify`` class, the script
uses it instead of adding its own *Modify cookie settings* button. Clicking
the element shows the banner again. This allows placing the button in the
footer or in the privacy policy's text:

.. code-block:: html

    <button type="button" class="f3cc-modify">Change your cookie settings</button>

The element has to exist in the HTML when ``f3cc.js`` runs; the script
doesn't watch for elements added later. It has no effect while the banner is
visible.
