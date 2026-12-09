======================
feincms3-cookiecontrol
======================

Cookie consent banner for Django: analytics scripts, tracking pixels and
third party content such as YouTube videos are only loaded after the visitors
have given their consent.

.. image:: docs/banner.png
   :width: 400
   :alt: The cookie banner

- Third party scripts are only added to the page after consent. Refusing is a
  single click, exactly as easy as accepting.
- As few options as possible: accept all cookies, or refuse the non-essential
  ones.
- Everything is served by your own website; the banner loads nothing from
  external servers.
- Visitors can consent to embedded content (videos, maps, forms) provider by
  provider, if the content is embedded using the package's embedding helpers;
  adding the banner alone doesn't affect iframes and scripts in your
  templates.
- Editors manage the tracking scripts in the Django admin.
- Support for both implementations of Google Consent Mode.

Despite its name feincms3-cookiecontrol works with any Django project; only
the embedding of third party content uses `feincms3
<https://feincms3.readthedocs.io/>`__.

**Documentation:** https://feincms3-cookiecontrol.readthedocs.io/, with
separate parts for site owners and editors and for developers.


Quick start
===========

.. code-block:: shell

    pip install feincms3-cookiecontrol

Add ``"feincms3_cookiecontrol"`` to ``INSTALLED_APPS``, run ``python manage.py
migrate`` and add the banner at the end of the ``<body>`` element of your
base template:

.. code-block:: html+django

    {% load feincms3_cookiecontrol %}{% feincms3_cookiecontrol %}

Then move your analytics and tracking scripts from the templates into the
Django admin (**feincms3 Cookie Control Panel** → **Scripts**). They will
only be injected once the visitor accepts all cookies.

Read the `documentation <https://feincms3-cookiecontrol.readthedocs.io/>`__
for the configuration, customizing the appearance, Google Consent Mode and
embedding third party content.
