============
Installation
============

Install the package:

.. code-block:: shell

    pip install feincms3-cookiecontrol

Use ``pip install "feincms3-cookiecontrol[embedding]"`` instead if you want to
:doc:`embed third party content <embedding>`; this installs `feincms3
<https://feincms3.readthedocs.io/>`__ too. Everything else only needs
Django.

Add ``feincms3_cookiecontrol`` to ``INSTALLED_APPS``:

.. code-block:: python

    INSTALLED_APPS = [
        # ...
        "feincms3_cookiecontrol",
    ]

Apply the migrations:

.. code-block:: shell

    python manage.py migrate

Add the banner to your base template, at the end of the ``<body>`` element:

.. code-block:: html+django

    {% load feincms3_cookiecontrol %}
    <!doctype html>
    <html>
      ...
      <body>
        ...
        {% feincms3_cookiecontrol %}
      </body>
    </html>

The template tag outputs the configuration as a JSON blob and a single
``async`` script, ``f3cc.js``, which is served through Django's staticfiles
app. The script adds its own styles; there is no separate stylesheet.

Last, remove all analytics and tracking scripts from your templates and add
them as **Scripts** in the Django admin instead (see
:doc:`../site-owners/scripts`). The script code is injected into the page
when the visitor has accepted all cookies, either right now or on an earlier
visit.

.. note::
   The configuration including the scripts is cached for five minutes per
   language. Saving or deleting a script in the admin clears the cache.

The banner doesn't know about iframes or third party scripts which are
part of your templates or of user generated content; they are still loaded
without asking. Wrap them as described in :doc:`embedding`.

Next, :doc:`link your privacy policy <privacy-policy-page>`, which the
banner's description refers to.
